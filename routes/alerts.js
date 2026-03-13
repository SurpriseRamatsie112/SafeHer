// SafeHer — Alerts Routes
const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { db } = require('../config/firebase');
const { findNearbyUsers } = require('../services/geolocation');
const { sendAlertNotification } = require('../services/notifications');

// POST /api/alerts — Create a new alert
router.post('/', async (req, res) => {
    try {
        const { type, lat, lng } = req.body;
        const { uid } = req.user;

        // Validate alert type
        const validTypes = ['danger', 'unsafe', 'safe', 'police'];
        if (!validTypes.includes(type)) {
            return res.status(400).json({ message: 'Invalid alert type' });
        }

        // Get user info
        const userDoc = await db.collection('users').doc(uid).get();
        const userData = userDoc.exists ? userDoc.data() : {};

        const alertId = uuidv4();
        const alert = {
            id: alertId,
            userId: uid,
            displayName: userData.displayName || 'Anonymous',
            type,
            lat,
            lng,
            active: type !== 'safe',
            createdAt: new Date().toISOString(),
            resolvedAt: type === 'safe' ? new Date().toISOString() : null,
        };

        // If 'safe', resolve all active alerts for this user
        if (type === 'safe') {
            const activeAlerts = await db.collection('alerts')
                .where('userId', '==', uid)
                .where('active', '==', true)
                .get();

            const batch = db.batch();
            activeAlerts.forEach((doc) => {
                batch.update(doc.ref, { active: false, resolvedAt: new Date().toISOString() });
            });
            await batch.commit();
        }

        // Save alert
        await db.collection('alerts').doc(alertId).set(alert);

        // Update user's alert count
        await db.collection('users').doc(uid).update({
            alertsSent: (userData.alertsSent || 0) + 1,
            'location.lat': lat,
            'location.lng': lng,
            'location.updatedAt': new Date().toISOString(),
        });

        // Find nearby users and send notifications
        if (type !== 'safe') {
            try {
                const nearbyUsers = await findNearbyUsers(lat, lng, 5, uid);
                await sendAlertNotification(nearbyUsers, alert);
            } catch (notifyError) {
                console.warn('Notification error (non-critical):', notifyError.message);
            }
        }

        res.status(201).json(alert);
    } catch (error) {
        console.error('Create alert error:', error);
        res.status(500).json({ message: 'Failed to create alert' });
    }
});

// GET /api/alerts/nearby — Get nearby active alerts
router.get('/nearby', async (req, res) => {
    try {
        const { lat, lng, radius = 5 } = req.query;

        if (!lat || !lng) {
            return res.status(400).json({ message: 'lat and lng are required' });
        }

        const alerts = await db.collection('alerts')
            .where('active', '==', true)
            .orderBy('createdAt', 'desc')
            .limit(50)
            .get();

        const nearbyAlerts = [];
        alerts.forEach((doc) => {
            const alert = doc.data();
            const distance = calculateDistance(
                parseFloat(lat), parseFloat(lng),
                alert.lat, alert.lng
            );
            if (distance <= parseFloat(radius)) {
                nearbyAlerts.push({ ...alert, distance: distance.toFixed(2) });
            }
        });

        res.json(nearbyAlerts);
    } catch (error) {
        console.error('Fetch nearby alerts error:', error);
        res.status(500).json({ message: 'Failed to fetch alerts' });
    }
});

// PUT /api/alerts/:id/resolve — Resolve an alert
router.put('/:id/resolve', async (req, res) => {
    try {
        const { id } = req.params;
        const { uid } = req.user;

        const alertRef = db.collection('alerts').doc(id);
        const alertDoc = await alertRef.get();

        if (!alertDoc.exists) {
            return res.status(404).json({ message: 'Alert not found' });
        }

        if (alertDoc.data().userId !== uid) {
            return res.status(403).json({ message: 'Not authorized to resolve this alert' });
        }

        await alertRef.update({
            active: false,
            resolvedAt: new Date().toISOString(),
        });

        res.json({ message: 'Alert resolved' });
    } catch (error) {
        console.error('Resolve alert error:', error);
        res.status(500).json({ message: 'Failed to resolve alert' });
    }
});

// Haversine distance
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

module.exports = router;
