import express from 'express';
import Template from '../models/Template.js';

const router = express.Router();

// GET all templates
router.get('/', async (req, res) => {
  try {
    const templates = await Template.find().sort({ updatedAt: -1 });
    res.status(200).json({ success: true, data: templates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST a new template
router.post('/', async (req, res) => {
  try {
    const newTemplate = new Template({
      name: req.body.name,
      type: req.body.type
    });
    const savedTemplate = await newTemplate.save();
    res.status(201).json({ success: true, data: savedTemplate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT: Update a template's content
router.put('/:id', async (req, res) => {
  try {
    const updatedTemplate = await Template.findByIdAndUpdate(
      req.params.id,
      { content: req.body.content },
      { new: true } // Returns the updated document
    );
    res.status(200).json({ success: true, data: updatedTemplate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE a template
router.delete('/:id', async (req, res) => {
  try {
    await Template.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Template deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;