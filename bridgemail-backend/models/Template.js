import mongoose from 'mongoose';

const templateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['Drag & Drop', 'HTML'], default: 'Drag & Drop' },
  content: { type: String, default: '' }, // <-- NEW: Stores the HTML string
}, { timestamps: true });

export default mongoose.model('Template', templateSchema);