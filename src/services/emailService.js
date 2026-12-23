import emailjs from '@emailjs/browser';

/**
 * Sends a retro CRT welcome email to brand-new players via EmailJS.
 * Never throws so signup/login is never blocked by email config or quota.
 */
export async function sendWelcomeEmail({ email, displayName }) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.warn(
      'EmailJS skipped: VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, or VITE_EMAILJS_PUBLIC_KEY is missing.'
    );
    return false;
  }

  if (!email) {
    console.warn('EmailJS skipped: user email is missing.');
    return false;
  }

  await emailjs.send(
    serviceId,
    templateId,
    {
      to_email: email,
      player_name: displayName || 'Player',
      app_url: window.location.origin,
    },
    { publicKey }
  );

  return true;
}
