// SafeHer — Firestore Data Schemas (reference shapes)

/**
 * User document — `/users/{uid}`
 */
const UserSchema = {
    uid: '',           // Firebase Auth UID
    email: '',         // User email
    displayName: '',   // Full name
    phone: '',         // Phone number
    verified: false,   // Both face + document verified
    faceVerified: false,
    documentVerified: false,
    location: {        // Last known location
        lat: 0,
        lng: 0,
        updatedAt: null,
    },
    createdAt: null,
    updatedAt: null,
    alertsSent: 0,
    peopleHelped: 0,
    daysActive: 1,
};

/**
 * Alert document — `/alerts/{alertId}`
 */
const AlertSchema = {
    id: '',
    userId: '',
    displayName: '',
    type: '',          // 'danger' | 'unsafe' | 'safe' | 'police'
    lat: 0,
    lng: 0,
    active: true,
    createdAt: null,
    resolvedAt: null,
};

/**
 * Verification document — `/verifications/{uid}`
 */
const VerificationSchema = {
    uid: '',
    faceVerified: false,
    faceConfidence: 0,
    faceVerifiedAt: null,
    documentVerified: false,
    documentType: '',   // 'sa_id' | 'passport' | 'drivers_license'
    documentData: {},   // Extracted fields from document
    documentVerifiedAt: null,
};

module.exports = { UserSchema, AlertSchema, VerificationSchema };
