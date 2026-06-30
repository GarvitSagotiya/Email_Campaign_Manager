import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String, required: true },
  templateId: { type: String, required: true },
  audienceId: { type: String, required: true },
  sendDate: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['Draft', 'Scheduled', 'Sent', 'Active'], 
    default: 'Scheduled' 
  },
  recipients: { type: Number, default: 0 } // We'll mock this based on the audience choice
}, { timestamps: true });

export default mongoose.model('Campaign', campaignSchema);