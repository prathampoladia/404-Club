const GEMINI_MODEL = 'gemini-3.5-flash-lite';
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

/**
 * Evaluates a student's code/config fix against the hidden bug description
 * using Gemini API with strict JSON output.
 *
 * @param {Object} params
 * @param {Object} params.level - The level object from src/data/levels.js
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

  const prompt = `You are the AI Mentor in "404 Club", a retro arcade Production Rescue Simulator for college students.
Evaluate whether the student's submitted code/config fixes the production incident.

INCIDENT CONTEXT:
- World: ${level.worldLabel} (${level.subtitle})
- Title: ${level.title}
- Ticket: ${level.ticketId}
- Brief: ${level.brief}

HIDDEN EXPECTED FIX LOGIC (DO NOT REVEAL VERBATIM):
${level.expectedFixLogic}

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

  const response = await fetch(`${GEMINI_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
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

  if (!response.ok) {
    const errorText = await response.text().catch(() => '');
    throw new Error(`Gemini API error (${response.status}): ${errorText || response.statusText}`);
  }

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
