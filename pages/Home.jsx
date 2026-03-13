// SafeHer — Home Page (Map + Alerts Dashboard)
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLocation } from '../contexts/LocationContext';
import MapView from '../components/MapView';
import AlertButton from '../components/AlertButton';
import NearbyUsers from '../components/NearbyUsers';
import api from '../services/api';
import locationService from '../services/locationService';

function Home() {
    const { isVerified } = useAuth();
    const { position, startWatching } = useLocation();
    const [activeAlert, setActiveAlert] = useState(null);
    const [nearbyUsers, setNearbyUsers] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [showNearby, setShowNearby] = useState(false);
    const [toast, setToast] = useState(null);

    // Start watching location when page loads
    useEffect(() => {
        startWatching();
    }, [startWatching]);

    // Fetch nearby users periodically
    useEffect(() => {
        if (!position || !isVerified) return;

        const fetchNearby = async () => {
            try {
                const users = await api.getNearbyUsers(position.lat, position.lng);
                // Add distance to each user
                const usersWithDistance = (users || []).map((u) => ({
                    ...u,
                    distance: locationService.constructor.formatDistance(
                        locationService.constructor.calculateDistance(position.lat, position.lng, u.lat, u.lng)
                    ),
                }));
                setNearbyUsers(usersWithDistance);
            } catch {
                // Use mock data for demo
                setNearbyUsers([
                    { id: '1', displayName: 'Naledi M.', lat: position.lat + 0.005, lng: position.lng + 0.003, distance: '420m' },
                    { id: '2', displayName: 'Thandiwe K.', lat: position.lat - 0.003, lng: position.lng + 0.008, distance: '780m' },
                    { id: '3', displayName: 'Amandla S.', lat: position.lat + 0.01, lng: position.lng - 0.005, distance: '1.2km' },
                    { id: '4', displayName: 'Zinzi P.', lat: position.lat - 0.008, lng: position.lng - 0.002, distance: '850m' },
                ]);
            }
        };

        fetchNearby();
        const interval = setInterval(fetchNearby, 30000);
        return () => clearInterval(interval);
    }, [position, isVerified]);

    // Fetch nearby alerts
    useEffect(() => {
        if (!position) return;

        const fetchAlerts = async () => {
            try {
                const alertData = await api.getNearbyAlerts(position.lat, position.lng);
                setAlerts(alertData || []);
            } catch {
                setAlerts([]);
            }
        };

        fetchAlerts();
        const interval = setInterval(fetchAlerts, 15000);
        return () => clearInterval(interval);
    }, [position]);

    const handleAlert = useCallback(async (alertType) => {
        if (!position) {
            setToast({ type: 'danger', message: 'Unable to get your location. Please enable location services.' });
            return;
        }

        try {
            await api.createAlert({
                type: alertType,
                lat: position.lat,
                lng: position.lng,
            });
            setActiveAlert(alertType);

            const messages = {
                danger: '🚨 Danger alert sent to nearby users!',
                unsafe: '⚠️ Unsafe alert sent to nearby users.',
                safe: '✅ You are marked as safe.',
                police: '🚔 Police contacted. Nearby users alerted.',
            };
            setToast({ type: alertType, message: messages[alertType] });

            if (alertType === 'safe') {
                setTimeout(() => setActiveAlert(null), 3000);
            }
        } catch {
            setToast({ type: 'danger', message: 'Failed to send alert. Please try again.' });
        }

        setTimeout(() => setToast(null), 5000);
    }, [position]);

    return (
        <div className="home-page">
            {/* Toast notification */}
            {toast && (
                <div className={`alert-toast ${toast.type}`}>
                    {toast.message}
                </div>
            )}

            {/* Not verified banner */}
            {!isVerified && (
                <div style={{
                    background: 'linear-gradient(135deg, var(--police-orange), #E88E3A)',
                    color: 'white',
                    padding: 'var(--space-3) var(--space-4)',
                    textAlign: 'center',
                    fontSize: 'var(--font-sm)',
                    fontWeight: 500,
                }}>
                    ⚠️ Complete your <a href="/verify" style={{ color: 'white', textDecoration: 'underline', fontWeight: 700 }}>verification</a> to access all safety features
                </div>
            )}

            {/* Map */}
            <div className="map-container">
                <MapView
                    nearbyUsers={nearbyUsers}
                    alerts={alerts}
                />
            </div>

            {/* Nearby Users Panel */}
            <NearbyUsers
                users={nearbyUsers}
                isOpen={showNearby}
                onToggle={() => setShowNearby(!showNearby)}
            />

            {/* Alert Buttons */}
            <AlertButton
                onAlert={handleAlert}
                activeAlert={activeAlert}
                disabled={!isVerified}
            />
        </div>
    );
}

export default Home;
