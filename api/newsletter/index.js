import connectDB from '../../lib/db.js';
import Newsletter from '../../lib/models/Newsletter.js';
import { setCorsHeaders } from '../../lib/auth.js';
import { sendEmail } from '../../lib/mailer.js';

export default async function handler(req, res) {
  setCorsHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false, message: 'Method not allowed' });

  try {
    await connectDB();
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required' });

    const existing = await Newsletter.findOne({ email });
    if (existing?.active) return res.status(409).json({ success: false, message: 'Already subscribed!' });
    if (existing) { existing.active = true; await existing.save(); }
    else await Newsletter.create({ email });

    sendEmail({ to: email, subject: 'Welcome to Divine Properties Newsletter 🏡', html: `<div style="font-family:Arial;text-align:center;padding:32px;"><h1 style="color:#0A3D62;">You're subscribed! 🎉</h1><p>You'll be first to know about new listings and exclusive offers.</p></div>` }).catch(console.error);

    return res.status(201).json({ success: true, message: 'Subscribed successfully!' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
}
