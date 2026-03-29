import mongoose from 'mongoose';

const PropertySchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['sale', 'rent', 'hotel', 'apartment', 'shortlet'], required: true },
  propertyType: String,
  location: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  image: String,
  beds: { type: Number, default: 0 },
  baths: { type: Number, default: 0 },
  sqft: { type: Number, default: 0 },
  amenities: [String],
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  available: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Property || mongoose.model('Property', PropertySchema);
