const MODEL_FALLBACK_CHAIN = [
  'gemini-3.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.5-flash-lite',
];

const RETRY_DELAYS_MS = [1500, 3000];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGeminiModel(model, apiKey, prompt) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  return fetch(`${endpoint}?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            passed: { type: 'BOOLEAN' },
            feedback: { type: 'STRING' },
            hint: { type: 'STRING' },
          },
          required: ['passed', 'feedback', 'hint'],
        },
      },
    }),
  });
}

/**
 * Evaluates a student's code/config fix against the hidden bug description
 * using Gemini API with strict JSON output, exponential backoff on 503/429,
 * and automatic model fallback.
 *
 * @param {Object} params
 * @param {Object} params.level - The level object
 * @param {string} params.submittedCode - The student's current editor code
 * @returns {Promise<{ passed: boolean, feedback: string, hint: string }>}
 */
export async function evaluateFix({ level, submittedCode }) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return {
      passed: false,
      feedback:
        'AI Mentor offline: VITE_GEMINI_API_KEY is missing. Add your Gemini API key to a .env file in the project root and restart Vite.',
      hint: level.hint,
    };
  }

  const worldName = level.worldLabel || level.categoryId || '404 Club';
  const expectedLogic = level.expectedFix || level.expectedFixLogic || '';

  const prompt = `You are the AI Mentor in "404 Club", a retro arcade Production Rescue Simulator for college students.
Evaluate whether the student's submitted code/config fixes the production incident.

INCIDENT CONTEXT:
- World: ${worldName}${level.subtitle ? ` (${level.subtitle})` : ''}
- Title: ${level.title}
- Ticket: ${level.ticketId || level.id}
- Brief: ${level.brief}

HIDDEN EXPECTED FIX LOGIC (DO NOT REVEAL VERBATIM):
${expectedLogic}

STUDENT'S SUBMITTED CODE/CONFIG:
\`\`\`${level.language}
${submittedCode}
\`\`\`

STRICT EVALUATION RULES:
1. Return ONLY a JSON object matching the schema: { "passed": boolean, "feedback": string, "hint": string }.
2. Set "passed" to true ONLY if the student actually fixed the root cause cleanly without breaking the program/config.
3. If "passed" is false, explain what is still wrong in 1-3 concise sentences in "feedback", and give a gentle nudge in "hint".
4. NEVER reveal the full solution or write the exact fixed code/config on a failed attempt.
5. Keep tone encouraging, crisp, and arcade-terminal friendly.`;

  let lastStatus = null;
  let lastErrorText = '';

  for (let mIdx = 0; mIdx < MODEL_FALLBACK_CHAIN.length; mIdx++) {
    const model = MODEL_FALLBACK_CHAIN[mIdx];
    const maxRetries = mIdx === 0 ? RETRY_DELAYS_MS.length : 1;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      const response = await callGeminiModel(model, apiKey, prompt);

      if (response.ok) {
        const data = await response.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!rawText) {
          throw new Error('Gemini returned an empty response.');
        }

        const parsed = JSON.parse(rawText);
        return {
          passed: Boolean(parsed.passed),
          feedback: String(parsed.feedback || 'Evaluation complete.'),
          hint: String(parsed.hint || level.hint),
        };
      }

      lastStatus = response.status;
      lastErrorText = await response.text().catch(() => response.statusText);

      // Retry with exponential backoff on 503 (high demand) or 429 (rate limit)
      if ((response.status === 503 || response.status === 429) && attempt < maxRetries) {
        await sleep(RETRY_DELAYS_MS[attempt] || 1500);
        continue;
      }

      // Move to next fallback model on 503, 429, or 404 (model unavailable)
      if (response.status === 503 || response.status === 429 || response.status === 404) {
        break;
      }

      // Non-retryable error (e.g., 400/401/403)
      throw new Error(`Gemini API error (${response.status}): ${lastErrorText || response.statusText}`);
    }
  }

  if (lastStatus === 503 || lastStatus === 429) {
    throw new Error(
      '> EVALUATOR BUSY // High traffic spike on the AI judge. Wait a few seconds and hit SUBMIT again.'
    );
  }

  throw new Error(`Gemini API error (${lastStatus || 'unknown'}): ${lastErrorText || 'Request failed.'}`);
}
