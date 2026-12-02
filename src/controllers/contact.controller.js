import { transporter } from '../config/mailer.js';

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

export async function submitContact(req, res) {
  const { name, company, email, message = '', division = '', source, customerType = '' } = req.body;
  const fields = [
    ['Website', source],
    ['Name', name.trim()],
    ['Company', company.trim()],
    ['Email', email.trim()],
    ['Division', division.trim() || 'Not specified'],
    ['Client type', customerType || 'Not specified'],
    ['Requirements', message.trim() || 'Not provided'],
  ];
  const text = fields.map(([label, value]) => `${label}: ${value}`).join('\n\n');
  const html = fields
    .map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong><br>${escapeHtml(value).replace(/\n/g, '<br>')}</p>`)
    .join('');

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email.trim(),
      subject: `New ${source} contact enquiry`,
      text,
      html,
    });
    return res.status(200).json({ message: 'Enquiry sent successfully.' });
  } catch (error) {
    console.error('Failed to send contact enquiry:', error instanceof Error ? error.message : error);
    return res.status(502).json({ error: 'We could not send your enquiry right now. Please try again later.' });
  }
}
