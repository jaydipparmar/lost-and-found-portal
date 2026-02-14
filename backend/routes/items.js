import express from 'express';
import { body, validationResult, query } from 'express-validator';
import Item from '../models/Item.js';
import { authenticate } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// @route   GET /api/items
// @desc    Get all items with filters
// @access  Public
router.get('/', [
  query('type').optional().isIn(['lost', 'found']),
  query('category').optional().isString(),
  query('status').optional().isIn(['available', 'claimed', 'returned']),
  query('search').optional().isString()
], async (req, res) => {
  try {
    const { type, category, status, search } = req.query;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    // Build MongoDB query
    const mongoQuery = {};
    if (type) mongoQuery.type = type;
    if (category) mongoQuery.category = category;
    if (status) mongoQuery.status = status;
    if (search) {
      mongoQuery.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }

    const items = await Item.find(mongoQuery)
      .populate('postedBy', 'name email collegeName')
      .populate('claimedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Item.countDocuments(mongoQuery);

    res.json({
      items,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({ message: 'Server error fetching items' });
  }
});

// @route   GET /api/items/:id
// @desc    Get single item
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate('postedBy', 'name email collegeName')
      .populate('claimedBy', 'name email');

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json(item);
  } catch (error) {
    console.error('Get item error:', error);
    res.status(500).json({ message: 'Server error fetching item' });
  }
});

// @route   POST /api/items
// @desc    Create new item
// @access  Private
router.post('/', authenticate, upload.single('image'), [
  body('title').trim().isLength({ min: 3, max: 100 }).withMessage('Title must be between 3 and 100 characters'),
  body('description').trim().isLength({ min: 10, max: 1000 }).withMessage('Description must be between 10 and 1000 characters'),
  body('category').isIn(['Electronics', 'Clothing', 'Books', 'Accessories', 'Documents', 'Keys', 'Other']),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('type').isIn(['lost', 'found']).withMessage('Type must be lost or found')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, category, location, date, type } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : '';

    const item = new Item({
      title,
      description,
      category,
      location,
      date,
      type,
      image,
      postedBy: req.user._id
    });

    await item.save();
    await item.populate('postedBy', 'name email collegeName');

    res.status(201).json({
      message: 'Item created successfully',
      item
    });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ message: 'Server error creating item' });
  }
});

// @route   PUT /api/items/:id
// @desc    Update item
// @access  Private (owner or admin)
router.put('/:id', authenticate, upload.single('image'), [
  body('title').optional().trim().isLength({ min: 3, max: 100 }),
  body('description').optional().trim().isLength({ min: 10, max: 1000 }),
  body('category').optional().isIn(['Electronics', 'Clothing', 'Books', 'Accessories', 'Documents', 'Keys', 'Other']),
  body('location').optional().trim().notEmpty(),
  body('date').optional().isISO8601(),
  body('status').optional().isIn(['available', 'claimed', 'returned'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if user is owner or admin
    if (item.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this item' });
    }

    const { title, description, category, location, date, status } = req.body;
    if (title) item.title = title;
    if (description) item.description = description;
    if (category) item.category = category;
    if (location) item.location = location;
    if (date) item.date = date;
    if (status && req.user.role === 'admin') item.status = status;
    if (req.file) item.image = `/uploads/${req.file.filename}`;

    await item.save();
    await item.populate('postedBy', 'name email collegeName');

    res.json({
      message: 'Item updated successfully',
      item
    });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ message: 'Server error updating item' });
  }
});

// @route   DELETE /api/items/:id
// @desc    Delete item
// @access  Private (owner or admin)
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if user is owner or admin
    if (item.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this item' });
    }

    await Item.findByIdAndDelete(req.params.id);

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ message: 'Server error deleting item' });
  }
});

// @route   GET /api/items/user/my-items
// @desc    Get current user's items
// @access  Private
router.get('/user/my-items', authenticate, async (req, res) => {
  try {
    const items = await Item.find({ postedBy: req.user._id })
      .populate('claimedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json({ items });
  } catch (error) {
    console.error('Get user items error:', error);
    res.status(500).json({ message: 'Server error fetching user items' });
  }
});

export default router;
