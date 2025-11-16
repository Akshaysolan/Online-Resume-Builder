const express = require('express');
const Resume = require('../models/Resume');
const auth = require('../middleware/auth');
const router = express.Router();

// Generate shareable link
router.post('/:id/share', auth, async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id });
    
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    // Generate unique share ID
    const crypto = require('crypto');
    const shareId = crypto.randomBytes(8).toString('hex');
    
    // Update resume with share settings
    resume.shareable = {
      isPublic: true,
      shareId: shareId,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      createdAt: new Date()
    };

    await resume.save();

    res.json({
      shareUrl: `${process.env.CLIENT_URL || 'http://localhost:3000'}/share/${shareId}`,
      shareId: shareId,
      expiresAt: resume.shareable.expiresAt
    });
  } catch (error) {
    console.error('Share resume error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Revoke shareable link
router.delete('/:id/share', auth, async (req, res) => {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id });
    
    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    resume.shareable = {
      isPublic: false,
      shareId: null,
      expiresAt: null
    };

    await resume.save();

    res.json({ message: 'Shareable link revoked' });
  } catch (error) {
    console.error('Revoke share error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get resume by share ID (public access)
router.get('/:shareId', async (req, res) => {
  try {
    const resume = await Resume.findOne({
      'shareable.shareId': req.params.shareId,
      'shareable.isPublic': true,
      'shareable.expiresAt': { $gt: new Date() }
    }).populate('user', 'name');

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found or link expired' });
    }

    // Return public version (exclude sensitive data)
    const publicResume = {
      ...resume.toObject(),
      _id: undefined,
      user: { name: resume.user.name },
      settings: undefined,
      shareable: undefined
    };

    res.json(publicResume);
  } catch (error) {
    console.error('Get shared resume error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;