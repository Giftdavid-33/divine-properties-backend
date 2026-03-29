import connectDB from '../../lib/db.js';
import Booking from '../../lib/models/Booking.js';
import { setCorsHeaders } from '../../lib/auth.js';
import { sendEmail, bookingConfirmationEmail } from '../../lib/mailer.js';

export default async function handler(req, res) {
  setCorsHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  await connectDB();

  if (req.method === 'POST') {
    try {
      const { type, propertyId, propertyName, name, email, phone, checkin, checkout, guests, date, time } = req.body;
      if (!type || !propertyId || !propertyName || !name || !email || !phone) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
      }

      const booking = await Booking.create({ type, propertyId, propertyName, name, email, phone, checkin, checkout, guests, date, time });

      sendEmail({ to: email, subject: `Booking Confirmed – ${propertyName}`, html: bookingConfirmationEmail({ name, propertyName, checkin, checkout, date, time, phone }) }).catch(console.error);
      sendEmail({ to: process.env.ADMIN_EMAIL, subject: `New Booking: ${propertyName}`, html: bookingConfirmationEmail({ name, propertyName, checkin, checkout, date, time, phone }) }).catch(console.error);

      return res.status(201).json({ success: true, message: type === 'room' ? 'Booking submitted! We will confirm shortly.' : 'Inspection scheduled! Our agent will contact you.', booking: { id: booking._id, status: booking.status } });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ success: false, message: 'Server error' });
    }
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
