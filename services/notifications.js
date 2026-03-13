// SafeHer — Notifications Service (Firebase Cloud Messaging)
const { admin, db } = require('../config/firebase');

const ALERT_MESSAGES = {
    danger: {
        title: '🚨 DANGER ALERT',
        body: '{name} is in danger and needs help immediately!',
    },
    unsafe: {
        title: '⚠️ Unsafe Alert',
        body: '{name} feels unsafe nearby. Stay alert.',
    },
    safe: {
        title: '✅ Safe Update',
        body: '{name} has marked themselves as safe.',
    },
    police: {
        title: '🚔 Emergency Alert',
        body: '{name} has contacted the police. Emergency in your area.',
    },
};

/**
 * Send push notifications to nearby users when an alert is triggered
 * @param {Array} nearbyUsers - Users to notify
 * @param {Object} alert - The alert data
 */
async function sendAlertNotification(nearbyUsers, alert) {
    if (!nearbyUsers || nearbyUsers.length === 0) return;

    const template = ALERT_MESSAGES[alert.type] || ALERT_MESSAGES.danger;
    const displayName = alert.displayName || 'A user';

    const title = template.title;
    const body = template.body.replace('{name}', displayName);

    // Get FCM tokens for nearby users
    const tokens = [];
    for (const user of nearbyUsers) {
        try {
            const userDoc = await db.collection('users').doc(user.id).get();
            const userData = userDoc.data();
            if (userData?.fcmToken) {
                tokens.push(userData.fcmToken);
            }
        } catch {
            // Skip users without tokens
        }
    }

    if (tokens.length === 0) {
        console.log(`No FCM tokens found for ${nearbyUsers.length} nearby users`);
        return;
    }

    try {
        // Send multicast notification
        const message = {
            notification: { title, body },
            data: {
                alertId: alert.id,
                type: alert.type,
                lat: String(alert.lat),
                lng: String(alert.lng),
                senderName: displayName,
            },
            tokens,
        };

        const response = await admin.messaging().sendEachForMulticast(message);
        console.log(`Notifications sent: ${response.successCount} success, ${response.failureCount} failed`);

        // Update people helped count for the alerting user
        if (response.successCount > 0) {
            try {
                await db.collection('users').doc(alert.userId).update({
                    peopleHelped: admin.firestore.FieldValue.increment(response.successCount),
                });
            } catch {
                // Non-critical
            }
        }
    } catch (error) {
        console.error('FCM send error:', error.message);
    }
}

module.exports = { sendAlertNotification };
