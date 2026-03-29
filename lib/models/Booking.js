import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
  type: { type: String, enum: ['room', 'property'], required: true },
  propertyId: { type: Number, required: true },
  propertyName: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, lowercase: true },
  phone: { type: String, required: true },
  checkin: String, checkout: String, guests: String,
  date: String, time: String,
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
}, { timestamps: true });

export default mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
