import express from 'express';
import User from '../models/User.js';
import Item from '../models/Item.js';
import Claim from '../models/Claim.js';
import { authenticate, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(isAdmin);

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private (Admin)
router.get('/users', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments();

    res.json({
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error fetching users' });
  }
});

// @route   GET /api/admin/items
// @desc    Get all items
// @access  Private (Admin)
router.get('/items', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const items = await Item.find()
      .populate('postedBy', 'name email collegeName')
      .populate('claimedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Item.countDocuments();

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

// @route   GET /api/admin/claims
// @desc    Get all claims
// @access  Private (Admin)
router.get('/claims', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const claims = await Claim.find()
      .populate('item', 'title type status image')
      .populate('claimant', 'name email collegeName')
      .populate('reviewedBy', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Claim.countDocuments();

    res.json({
      claims,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get claims error:', error);
    res.status(500).json({ message: 'Server error fetching claims' });
  }
});

// @route   PUT /api/admin/claims/:id/approve
// @desc    Approve claim request
// @access  Private (Admin)
router.put('/claims/:id/approve', async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id)
      .populate('item');

    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    if (claim.status !== 'pending') {
      return res.status(400).json({ message: 'Claim is not pending' });
    }

    // Update claim status
    claim.status = 'approved';
    claim.reviewedBy = req.user._id;
    await claim.save();

    // Update item status
    const item = claim.item;
    item.status = 'claimed';
    item.claimedBy = claim.claimant;
    await item.save();

    res.json({
      message: 'Claim approved successfully',
      claim
    });
  } catch (error) {
    console.error('Approve claim error:', error);
    res.status(500).json({ message: 'Server error approving claim' });
  }
});

// @route   PUT /api/admin/claims/:id/reject
// @desc    Reject claim request
// @access  Private (Admin)
router.put('/claims/:id/reject', async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id);

    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    if (claim.status !== 'pending') {
      return res.status(400).json({ message: 'Claim is not pending' });
    }

    claim.status = 'rejected';
    claim.reviewedBy = req.user._id;
    await claim.save();

    res.json({
      message: 'Claim rejected successfully',
      claim
    });
  } catch (error) {
    console.error('Reject claim error:', error);
    res.status(500).json({ message: 'Server error rejecting claim' });
  }
});

// @route   PUT /api/admin/items/:id/returned
// @desc    Mark item as returned
// @access  Private (Admin)
router.put('/items/:id/returned', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    item.status = 'returned';
    await item.save();

    res.json({
      message: 'Item marked as returned',
      item
    });
  } catch (error) {
    console.error('Mark returned error:', error);
    res.status(500).json({ message: 'Server error marking item as returned' });
  }
});

// @route   DELETE /api/admin/items/:id
// @desc    Delete item (admin)
// @access  Private (Admin)
router.delete('/items/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    await Item.findByIdAndDelete(req.params.id);

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ message: 'Server error deleting item' });
  }
});

// @route   GET /api/admin/stats
// @desc    Get admin dashboard stats
// @access  Private (Admin)
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalItems = await Item.countDocuments();
    const totalClaims = await Claim.countDocuments();
    const pendingClaims = await Claim.countDocuments({ status: 'pending' });
    const availableItems = await Item.countDocuments({ status: 'available' });
    const claimedItems = await Item.countDocuments({ status: 'claimed' });
    const returnedItems = await Item.countDocuments({ status: 'returned' });

    res.json({
      stats: {
        totalUsers,
        totalItems,
        totalClaims,
        pendingClaims,
        availableItems,
        claimedItems,
        returnedItems
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error fetching stats' });
  }
});

export default router;
