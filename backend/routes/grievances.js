const express = require('express');
const router = express.Router();
const Grievance = require('../models/Grievance');
const protect = require('../middleware/auth');

// All routes below are protected
router.use(protect);

// GET /api/grievances/search?title=xyz  (must be before /:id)
router.get('/search', async (req, res) => {
  const { title } = req.query;
  if (!title) {
    return res.status(400).json({ message: 'Query param "title" is required' });
  }

  try {
    const grievances = await Grievance.find({
      student: req.student.id,
      title: { $regex: title, $options: 'i' },
    });
    res.json(grievances);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/grievances → Submit grievance
router.post('/', async (req, res) => {
  const { title, description, category } = req.body;

  if (!title || !description || !category) {
    return res.status(400).json({ message: 'Title, description, and category are required' });
  }

  try {
    const grievance = await Grievance.create({
      title,
      description,
      category,
      student: req.student.id,
    });
    res.status(201).json(grievance);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/grievances → View all grievances of logged-in student
router.get('/', async (req, res) => {
  try {
    const grievances = await Grievance.find({ student: req.student.id }).sort({ createdAt: -1 });
    res.json(grievances);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/grievances/:id → View grievance by ID
router.get('/:id', async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);
    if (!grievance) return res.status(404).json({ message: 'Grievance not found' });

    if (grievance.student.toString() !== req.student.id) {
      return res.status(403).json({ message: 'Unauthorized access' });
    }

    res.json(grievance);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT /api/grievances/:id → Update grievance
router.put('/:id', async (req, res) => {
  const { title, description, category, status } = req.body;

  try {
    const grievance = await Grievance.findById(req.params.id);
    if (!grievance) return res.status(404).json({ message: 'Grievance not found' });

    if (grievance.student.toString() !== req.student.id) {
      return res.status(403).json({ message: 'Unauthorized access' });
    }

    if (title) grievance.title = title;
    if (description) grievance.description = description;
    if (category) grievance.category = category;
    if (status) grievance.status = status;

    const updated = await grievance.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/grievances/:id → Delete grievance
router.delete('/:id', async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id);
    if (!grievance) return res.status(404).json({ message: 'Grievance not found' });

    if (grievance.student.toString() !== req.student.id) {
      return res.status(403).json({ message: 'Unauthorized access' });
    }

    await grievance.deleteOne();
    res.json({ message: 'Grievance deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
