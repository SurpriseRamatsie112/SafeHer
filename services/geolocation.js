// SafeHer — Geolocation Service
const { db } = require('../config/firebase');

/**
 * Calculate distance between two coordinates using Haversine formula
 * @returns Distance in kilometers
 */
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Earth's radius in km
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

/**
 * Format distance for display
 */
function formatDistance(km) {
    if (km < 1) return `${Math.round(km * 1000)}m`;
    return `${km.toFixed(1)}km`;
}

/**
 * Find verified users within a given radius of a position
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @param {number} radiusKm - Search radius in kilometers
 * @param {string} excludeUid - UID to exclude from results
 * @returns {Array} Nearby verified users with distance
 */
async function findNearbyUsers(lat, lng, radiusKm = 5, excludeUid = '') {
    try {
        // Query verified users with location data
        // Note: Firestore doesn't support geospatial queries natively,
        // so we fetch users with location and filter by distance
        const usersSnapshot = await db.collection('users')
            .where('verified', '==', true)
            .limit(200)
            .get();

        const nearbyUsers = [];

        usersSnapshot.forEach((doc) => {
            const user = doc.data();

            // Skip the requesting user
            if (user.uid === excludeUid) return;

            // Skip users without location
            if (!user.location?.lat || !user.location?.lng) return;

            // Calculate distance
            const distance = calculateDistance(lat, lng, user.location.lat, user.location.lng);

            if (distance <= radiusKm) {
                nearbyUsers.push({
                    id: user.uid,
                    displayName: user.displayName || 'Anonymous',
                    lat: user.location.lat,
                    lng: user.location.lng,
                    distance: formatDistance(distance),
                    distanceKm: parseFloat(distance.toFixed(2)),
                    lastSeen: user.location.updatedAt,
                });
            }
        });

        // Sort by distance (closest first)
        nearbyUsers.sort((a, b) => a.distanceKm - b.distanceKm);

        return nearbyUsers;
    } catch (error) {
        console.error('Find nearby users error:', error);
        return [];
    }
}

module.exports = { calculateDistance, formatDistance, findNearbyUsers };
