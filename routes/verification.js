// SafeHer — Verification Routes
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { db } = require('../config/firebase');
const { verifyFace } = require('../services/azureFace');
const { analyzeDocument } = require('../services/azureDocument');

// Configure multer for file uploads
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// POST /api/verify/face — Verify user's face
router.post('/face', upload.single('face'), async (req, res) => {
    try {
        const { uid } = req.user;

        if (!req.file) {
            return res.status(400).json({ message: 'Face image is required' });
        }

        // Call Azure Face API
        const faceResult = await verifyFace(req.file.buffer, uid);

        // Update verification status in Firestore
        await db.collection('verifications').doc(uid).set({
            uid,
            faceVerified: faceResult.verified,
            faceConfidence: faceResult.confidence,
            faceVerifiedAt: new Date().toISOString(),
        }, { merge: true });

        // Update user's face verification status
        if (faceResult.verified) {
            await db.collection('users').doc(uid).update({
                faceVerified: true,
                updatedAt: new Date().toISOString(),
            });
        }

        res.json({
            verified: faceResult.verified,
            confidence: faceResult.confidence,
            message: faceResult.verified
                ? 'Face verified successfully'
                : 'Face verification failed. Please try again.',
        });
    } catch (error) {
        console.error('Face verification error:', error);
        res.status(500).json({ message: 'Face verification service error' });
    }
});

// POST /api/verify/document — Verify ID document
router.post('/document', upload.single('document'), async (req, res) => {
    try {
        const { uid } = req.user;

        if (!req.file) {
            return res.status(400).json({ message: 'Document image is required' });
        }

        // Call Azure Document Intelligence
        const docResult = await analyzeDocument(req.file.buffer);

        // Update verification status
        await db.collection('verifications').doc(uid).set({
            uid,
            documentVerified: docResult.verified,
            documentType: docResult.documentType,
            documentData: docResult.extractedData,
            documentVerifiedAt: new Date().toISOString(),
        }, { merge: true });

        // Check if both verifications are complete
        const verificationDoc = await db.collection('verifications').doc(uid).get();
        const verificationData = verificationDoc.data();
        const fullyVerified = verificationData.faceVerified && docResult.verified;

        // Update user document
        await db.collection('users').doc(uid).update({
            documentVerified: docResult.verified,
            verified: fullyVerified,
            updatedAt: new Date().toISOString(),
        });

        res.json({
            verified: docResult.verified,
            documentType: docResult.documentType,
            fullyVerified,
            message: docResult.verified
                ? fullyVerified
                    ? 'Identity fully verified! Welcome to SafeHer.'
                    : 'Document verified. Complete face verification to finish.'
                : 'Document verification failed. Please upload a clearer image.',
        });
    } catch (error) {
        console.error('Document verification error:', error);
        res.status(500).json({ message: 'Document verification service error' });
    }
});

// GET /api/verify/status — Get verification status
router.get('/status', async (req, res) => {
    try {
        const { uid } = req.user;
        const doc = await db.collection('verifications').doc(uid).get();

        if (!doc.exists) {
            return res.json({
                faceVerified: false,
                documentVerified: false,
                fullyVerified: false,
            });
        }

        const data = doc.data();
        res.json({
            faceVerified: data.faceVerified || false,
            documentVerified: data.documentVerified || false,
            fullyVerified: (data.faceVerified && data.documentVerified) || false,
            faceVerifiedAt: data.faceVerifiedAt,
            documentVerifiedAt: data.documentVerifiedAt,
        });
    } catch (error) {
        console.error('Verification status error:', error);
        res.status(500).json({ message: 'Failed to fetch verification status' });
    }
});

module.exports = router;
