// SafeHer — Firebase Admin SDK Configuration
const admin = require('firebase-admin');

// Initialize Firebase Admin
// In production, set GOOGLE_APPLICATION_CREDENTIALS env var
// pointing to your service account JSON file
if (!admin.apps.length) {
    try {
        const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
            ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
            : null;

        if (serviceAccount) {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount),
                projectId: process.env.FIREBASE_PROJECT_ID,
            });
        } else {
            // Fallback for development — uses GOOGLE_APPLICATION_CREDENTIALS
            admin.initializeApp({
                projectId: process.env.FIREBASE_PROJECT_ID || 'safeher-app',
            });
        }
    } catch (error) {
        console.warn('Firebase Admin initialization warning:', error.message);
        admin.initializeApp({
            projectId: process.env.FIREBASE_PROJECT_ID || 'safeher-app',
        });
    }
}

const db = admin.firestore();
const authAdmin = admin.auth();

module.exports = { admin, db, authAdmin };
