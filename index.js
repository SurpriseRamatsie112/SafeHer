// SafeHer — Express Server Entry Point
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const alertRoutes = require('./routes/alerts');
const verificationRoutes = require('./routes/verification');
const userRoutes = require('./routes/users');
const { verifyToken } = require('./middleware/auth');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || 'http://localhost:5173',
        methods: ['GET', 'POST'],
    },
});

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'SafeHer API', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/alerts', verifyToken, alertRoutes);
app.use('/api/verify', verifyToken, verificationRoutes);
app.use('/api/users', verifyToken, userRoutes);

// Serve frontend in production
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    
    // For any other routes, serve index.html (client-side routing)
    app.get('*', (req, res) => {
        // Prevent API routes from returning HTML if not caught by earlier handlers
        if (req.path.startsWith('/api/')) {
            return res.status(404).json({ error: 'API route not found' });
        }
        res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
}

// Socket.IO — Real-time location & alert broadcasting
const connectedUsers = new Map();

io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // User registers their location
    socket.on('register-location', (data) => {
        const { userId, lat, lng, displayName } = data;
        connectedUsers.set(userId, {
            socketId: socket.id,
            userId,
            lat,
            lng,
            displayName,
            lastUpdate: Date.now(),
        });
        socket.userId = userId;
    });

    // User updates location
    socket.on('update-location', (data) => {
        const { userId, lat, lng } = data;
        if (connectedUsers.has(userId)) {
            const user = connectedUsers.get(userId);
            user.lat = lat;
            user.lng = lng;
            user.lastUpdate = Date.now();
        }
    });

    // Broadcast alert to nearby users
    socket.on('send-alert', (data) => {
        const { userId, type, lat, lng, displayName } = data;

        // Find users within 5km radius
        const nearbyUsers = [];
        for (const [id, user] of connectedUsers) {
            if (id === userId) continue;
            const distance = calculateDistance(lat, lng, user.lat, user.lng);
            if (distance <= 5) {
                nearbyUsers.push(user);
            }
        }

        // Send alert to nearby users
        nearbyUsers.forEach((user) => {
            io.to(user.socketId).emit('alert-received', {
                from: displayName || 'A user',
                type,
                lat,
                lng,
                timestamp: Date.now(),
            });
        });

        console.log(`Alert [${type}] from ${displayName} sent to ${nearbyUsers.length} nearby users`);
    });

    socket.on('disconnect', () => {
        if (socket.userId) {
            connectedUsers.delete(socket.userId);
        }
        console.log(`User disconnected: ${socket.id}`);
    });
});

// Haversine distance formula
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

// Start server
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`🛡️  SafeHer API running on port ${PORT}`);
    console.log(`📡 Socket.IO ready for real-time connections`);
});

module.exports = { app, server, io };
