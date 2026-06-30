import dotenv from 'dotenv';
dotenv.config(); // Must be at the very top

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import queryRoutes from './routes/queryRoutes.js';
import campaignRoutes from './routes/campaignRoutes.js';
import templateRoutes from './routes/templateRoutes.js';

const app = express();
const PORT = process.env.PORT || 9909;

// 1. DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('📦 MongoDB Connected Successfully'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// 2. MIDDLEWARE
app.use(cors({
  origin: 'http://localhost:5173', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // <-- Added PUT and DELETE here!
  credentials: true
}));
app.use(express.json());

// 3. ROUTES
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is alive on 9909!' });
});

app.use('/api/queries', queryRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/templates', templateRoutes);

// 4. CATCH-ALL ROUTE (For debugging 404s)
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
});

app.listen(PORT, () => {
  console.log(`🚀 BridgeMail Backend running on http://localhost:${PORT}`);
});