import express from 'express';
import Campaign from '../models/Campaign.js';

const router = express.Router();

// POST: Create a new campaign
router.post('/', async (req, res) => {
  try {
    const { campaignName, subjectLine, templateId, audienceId, sendDate } = req.body;
    
    // Simple logic to mock recipient count based on the audience ID for now
    const recipientMap = { 'aud_1': 8940, 'aud_2': 3200, 'aud_3': 850 };

    const newCampaign = new Campaign({
      name: campaignName,
      subject: subjectLine,
      templateId,
      audienceId,
      sendDate,
      recipients: recipientMap[audienceId] || 0
    });

    console.log('Creating Campaign:', newCampaign); // Debug log
    await newCampaign.save();
    res.status(201).json({ success: true, data: newCampaign });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET: Fetch all campaigns
router.get('/', async (req, res) => {
  try {
    const campaigns = await Campaign.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: campaigns });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});


// GET: Dashboard Aggregated Stats
router.get('/stats', async (req, res) => {
  try {
    const stats = await Campaign.aggregate([
      {
        $group: {
          _id: null,
          totalCampaigns: { $sum: 1 },
          totalRecipients: { $sum: "$recipients" }
        }
      }
    ]);

    const result = stats[0] || { totalCampaigns: 0, totalRecipients: 0 };

    res.status(200).json({
      success: true,
      data: {
        totalSent: result.totalCampaigns, 
        activeSubscribers: result.totalRecipients,
        avgOpenRate: "24.8%", // We keep these two static since we aren't tracking real emails yet
        avgClickRate: "4.2%"
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE: Remove a campaign by ID
router.delete('/:id', async (req, res) => {
  try {
    const campaignId = req.params.id;
    const deletedCampaign = await Campaign.findByIdAndDelete(campaignId);
    
    if (!deletedCampaign) {
      return res.status(404).json({ success: false, message: 'Campaign not found' });
    }
    
    res.status(200).json({ success: true, message: 'Campaign deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;