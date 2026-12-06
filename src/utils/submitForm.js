/**
 * Single form submission handler for Contact and Careers forms.
 *
 * To connect Formspree later:
 * 1. Create a form at https://formspree.io and copy your endpoint URL.
 * 2. Replace the return block below with:
 *
 *    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
 *    const response = await fetch(FORMSPREE_ENDPOINT, {
 *      method: 'POST',
 *      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 *      body: JSON.stringify({ formType, ...payload }),
 *    });
 *    if (!response.ok) throw new Error('Submission failed');
 *    return { connected: true, notice: 'Thank you. Your message has been sent.' };
 */
export async function submitForm(formType, payload) {
  void formType;
  void payload;

  return {
    connected: false,
    notice: 'This form is not connected to an email service yet, so nothing is sent.',
  };
}
