// SafeHer — Auth Routes
const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { db } = require('../config/firebase');

// POST /api/auth/register — Save user profile metadata after Firebase Auth signup
router.post('/register', verifyToken, async (req, res) => {
    try {
        const { uid, email } = req.user;
        const { displayName } = req.body;

        if (!displayName) {
            return res.status(400).json({ message: 'displayName is required' });
        }

        const userData = {
            uid,
            email,
            displayName,
            verified: false,
            faceVerified: false,
            documentVerified: false,
            location: { lat: 0, lng: 0, updatedAt: null },
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            alertsSent: 0,
            peopleHelped: 0,
            daysActive: 1,
        };

        await db.collection('users').doc(uid).set(userData, { merge: true });

        res.status(201).json({ message: 'User registered', user: userData });
    } catch (error) {
        console.error('Auth register error:', error);
        res.status(500).json({ message: 'Failed to register user' });
    }
});

// GET /api/auth/profile — Fetch the current user profile from Firestore
router.get('/profile', verifyToken, async (req, res) => {
    try {
        const { uid } = req.user;
        const doc = await db.collection('users').doc(uid).get();
        if (!doc.exists) {
            return res.status(404).json({ message: 'Profile not found' });
        }
        res.json(doc.data());
    } catch (error) {
        console.error('Auth profile error:', error);
        res.status(500).json({ message: 'Failed to fetch profile' });
    }
});

module.exports = router;
