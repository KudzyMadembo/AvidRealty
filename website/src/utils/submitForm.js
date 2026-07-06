export const formRecipients = {
  primary: 'investors@avidrealtypartners.com',
  cc: [
    'craig@avidrealtypartners.com',
    'luis@avidrealtypartners.com',
    'eddy@avidrealtypartners.com',
  ],
};

export async function submitForm(data, { subject = 'Avid Realty Partners Website Inquiry' } = {}) {
  const response = await fetch(`https://formsubmit.co/ajax/${formRecipients.primary}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...data,
      _subject: subject,
      _cc: formRecipients.cc.join(','),
      _template: 'table',
      _captcha: 'false',
    }),
  });

  if (!response.ok) {
    throw new Error('Form submission failed');
  }

  return response.json();
}
