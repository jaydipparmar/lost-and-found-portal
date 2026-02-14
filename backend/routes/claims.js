import express from 'express';
import { body, validationResult } from 'express-validator';
import Claim from '../models/Claim.js';
import Item from '../models/Item.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// @route   POST /api/claims
// @desc    Create claim request
// @access  Private
router.post('/', authenticate, [
  body('itemId').notEmpty().withMessage('Item ID is required'),
  body('message').trim().isLength({ min: 10, max: 500 }).withMessage('Message must be between 10 and 500 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { itemId, message } = req.body;

    // Check if item exists
    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if item is available
    if (item.status !== 'available') {
      return res.status(400).json({ message: 'Item is not available for claiming' });
    }

    // Check if user is trying to claim their own item
    if (item.postedBy.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot claim your own item' });
    }

    // Check if claim already exists
    const existingClaim = await Claim.findOne({
      item: itemId,
      claimant: req.user._id,
      status: 'pending'
    });

    if (existingClaim) {
      return res.status(400).json({ message: 'You already have a pending claim for this item' });
    }

    // Create claim
    const claim = new Claim({
      item: itemId,
      claimant: req.user._id,
      message
    });

    await claim.save();
    await claim.populate('item', 'title type status');
    await claim.populate('claimant', 'name email collegeName');

    res.status(201).json({
      message: 'Claim request submitted successfully',
      claim
    });
  } catch (error) {
    console.error('Create claim error:', error);
    res.status(500).json({ message: 'Server error creating claim' });
  }
});

// @route   GET /api/claims/item/:itemId
// @desc    Get claims for an item
// @access  Private (item owner or admin)
router.get('/item/:itemId', authenticate, async (req, res) => {
  try {
    const item = await Item.findById(req.params.itemId);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Check if user is owner or admin
    if (item.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view claims for this item' });
    }

    const claims = await Claim.find({ item: req.params.itemId })
      .populate('claimant', 'name email collegeName')
      .populate('reviewedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({ claims });
  } catch (error) {
    console.error('Get claims error:', error);
    res.status(500).json({ message: 'Server error fetching claims' });
  }
});

// @route   GET /api/claims/my-claims
// @desc    Get current user's claims
// @access  Private
router.get('/my-claims', authenticate, async (req, res) => {
  try {
    const claims = await Claim.find({ claimant: req.user._id })
      .populate('item', 'title type status image location')
      .populate('reviewedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({ claims });
  } catch (error) {
    console.error('Get user claims error:', error);
    res.status(500).json({ message: 'Server error fetching user claims' });
  }
});

export default router;
