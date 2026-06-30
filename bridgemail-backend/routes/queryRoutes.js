import express from 'express';
import Query from '../models/Query.js';

const router = express.Router();

// POST: Save a new query from the frontend form
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Create a new database entry using our Model
    const newQuery = new Query({
      name,
      email,
      message
    });

    // Save it to MongoDB
    const savedQuery = await newQuery.save();

    res.status(201).json({
      success: true,
      message: 'Query submitted successfully',
      data: savedQuery
    });
  } catch (error) {
    console.error('Error saving query:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// GET: Fetch all queries (for an admin panel later)
router.get('/', async (req, res) => {
  try {
    // .sort({ createdAt: -1 }) puts the newest queries at the top
    const queries = await Query.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: queries.length, data: queries });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

export default router;