import connectDB from '../../lib/db.js';
import Property from '../../lib/models/Property.js';
import { setCorsHeaders, verifyToken } from '../../lib/auth.js';

export default async function handler(req, res) {
  setCorsHeaders(req, res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  await connectDB();

  if (req.method === 'GET') {
    try {
      const { id, type, search, page = 1, limit = 12 } = req.query;
      if (id) {
        const property = await Property.findById(id);
        if (!property) return res.status(404).json({ success: false, message: 'Not found' });
        return res.status(200).json({ success: true, property });
      }
      const filter = { available: true };
      if (type && type !== 'all') filter.type = type;
      if (search) filter.$text = { $search: search };
      const properties = await Property.find(filter).sort({ featured: -1, createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
      const total = await Property.countDocuments(filter);
      return res.status(200).json({ success: true, properties, pagination: { total, page: Number(page), pages: Math.ceil(total / limit) } });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Server error' });
    }
  }

  // Admin only below
  try {
    const user = verifyToken(req);
    if (user.role !== 'admin') throw new Error();
  } catch {
    return res.status(403).json({ success: false, message: 'Admin access required' });
  }

  if (req.method === 'POST') {
    try {
      const property = await Property.create(req.body);
      return res.status(201).json({ success: true, property });
    } catch (err) {
      return res.status(500).json({ success: false, message: 'Server error' });
    }
  }

  if (req.method === 'PUT') {
    const { id } = req.query;
    if (!id) return res.status(400).json({ success: false, message: 'ID required' });
    const property = await Property.findByIdAndUpdate(id, req.body, { new: true });
    if (!property) return res.status(404).json({ success: false, message: 'Not found' });
    return res.status(200).json({ success: true, property });
  }

  if (req.method === 'DELETE') {
    const { id } = req.query;
    if (!id) return res.status(400).json({ success: false, message: 'ID required' });
    await Property.findByIdAndDelete(id);
    return res.status(200).json({ success: true, message: 'Deleted' });
  }

  return res.status(405).json({ success: false, message: 'Method not allowed' });
}
