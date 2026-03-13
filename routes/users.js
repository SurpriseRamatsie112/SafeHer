// SafeHer — Users Routes
const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { findNearbyUsers } = require('../services/geolocation');

// GET /api/users/nearby — Get nearby verified users
router.get('/nearby', async (req, res) => {
    try {
        const { lat, lng, radius = 5 } = req.query;
        const { uid } = req.user;

        if (!lat || !lng) {
            return res.status(400).json({ message: 'lat and lng are required' });
        }

        const nearbyUsers = await findNearbyUsers(
            parseFloat(lat),
            parseFloat(lng),
            parseFloat(radius),
            uid
        );

        res.json(nearbyUsers);
    } catch (error) {
        console.error('Fetch nearby users error:', error);
        res.status(500).json({ message: 'Failed to fetch nearby users' });
    }
});

// PUT /api/users/location — Update user location
router.put('/location', async (req, res) => {
    try {
        const { lat, lng } = req.body;
        const { uid } = req.user;

        await db.collection('users').doc(uid).update({
            'location.lat': lat,
            'location.lng': lng,
            'location.updatedAt': new Date().toISOString(),
        });

        res.json({ message: 'Location updated' });
    } catch (error) {
        console.error('Update location error:', error);
        res.status(500).json({ message: 'Failed to update location' });
    }
});

module.exports = router;
