import connectDB from '../../lib/db.js';
import Contact from '../../lib/models/Contact.js';
import { setCorsHeaders } from '../../lib/auth.js';
import { sendEmail, contactNotificationEmail } from '../../lib/mailer.js';

export default async function handler(req, res) {
  setCorsHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false, message: 'Method not allowed' });

  try {
    await connectDB();
    const { firstName, lastName, email, subject, message } = req.body;
    if (!firstName || !lastName || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    await Contact.create({ firstName, lastName, email, subject, message });

    sendEmail({ to: process.env.ADMIN_EMAIL, subject: `New Contact: ${subject}`, html: contactNotificationEmail({ firstName, lastName, email, subject, message }) }).catch(console.error);
    sendEmail({ to: email, subject: 'We received your message – Divine Properties', html: `<div style="font-family:Arial;padding:32px;"><h2 style="color:#0A3D62;">Hi ${firstName}!</h2><p>Thanks for reaching out about "<strong>${subject}</strong>". We'll respond within 24 hours.</p><p>Call us: <strong>+234 803 123 4567</strong></p></div>` }).catch(console.error);

    return res.status(201).json({ success: true, message: 'Message sent! We will respond within 24 hours.' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
}
