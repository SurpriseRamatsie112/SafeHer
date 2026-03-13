// SafeHer — Map View Component
import { useState, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow, Circle } from '@react-google-maps/api';
import { useLocation } from '../contexts/LocationContext';

const mapContainerStyle = {
    width: '100%',
    height: '100%',
};

const defaultCenter = {
    lat: -26.2041, // Johannesburg default
    lng: 28.0473,
};

const mapOptions = {
    disableDefaultUI: false,
    zoomControl: true,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
    styles: [
        {
            featureType: 'all',
            stylers: [{ saturation: -10 }],
        },
        {
            featureType: 'water',
            stylers: [{ color: '#FFE4EF' }],
        },
        {
            featureType: 'poi.park',
            stylers: [{ color: '#E8F5E9' }],
        },
    ],
};

const ALERT_COLORS = {
    danger: '#FF3B5C',
    unsafe: '#5B7FFF',
    safe: '#34D399',
    police: '#FF9F43',
};

function MapView({ nearbyUsers = [], alerts = [], onMarkerClick }) {
    const { position } = useLocation();
    const [selectedMarker, setSelectedMarker] = useState(null);

    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY || '',
    });

    const center = position
        ? { lat: position.lat, lng: position.lng }
        : defaultCenter;

    const handleMapClick = useCallback(() => {
        setSelectedMarker(null);
    }, []);

    if (loadError) {
        return (
            <div className="map-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--pink-50), var(--pink-100))' }}>
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗺️</div>
                    <h3 style={{ color: 'var(--gray-700)', marginBottom: '0.5rem' }}>Map Loading</h3>
                    <p style={{ color: 'var(--gray-500)', fontSize: '0.875rem' }}>
                        Configure your Google Maps API key to enable the map.<br />
                        Set <code>VITE_GOOGLE_MAPS_KEY</code> in your <code>.env</code> file.
                    </p>
                </div>
            </div>
        );
    }

    if (!isLoaded) {
        return (
            <div className="map-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--pink-50)' }}>
                <div className="spinner" />
            </div>
        );
    }

    return (
        <div className="map-wrapper">
            <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={14}
                options={mapOptions}
                onClick={handleMapClick}
            >
                {/* Current user marker */}
                {position && (
                    <>
                        <Marker
                            position={{ lat: position.lat, lng: position.lng }}
                            icon={{
                                path: window.google.maps.SymbolPath.CIRCLE,
                                scale: 10,
                                fillColor: '#D91A6E',
                                fillOpacity: 1,
                                strokeColor: '#FFFFFF',
                                strokeWeight: 3,
                            }}
                            title="You are here"
                        />
                        <Circle
                            center={{ lat: position.lat, lng: position.lng }}
                            radius={position.accuracy || 50}
                            options={{
                                fillColor: '#FF5FA0',
                                fillOpacity: 0.1,
                                strokeColor: '#FF5FA0',
                                strokeOpacity: 0.3,
                                strokeWeight: 1,
                            }}
                        />
                    </>
                )}

                {/* Nearby verified users */}
                {nearbyUsers.map((user) => (
                    <Marker
                        key={user.id}
                        position={{ lat: user.lat, lng: user.lng }}
                        icon={{
                            path: window.google.maps.SymbolPath.CIRCLE,
                            scale: 7,
                            fillColor: '#FF8ABB',
                            fillOpacity: 0.8,
                            strokeColor: '#FFFFFF',
                            strokeWeight: 2,
                        }}
                        onClick={() => {
                            setSelectedMarker(user);
                            onMarkerClick?.(user);
                        }}
                        title={user.displayName}
                    />
                ))}

                {/* Active alerts */}
                {alerts.map((alert) => (
                    <Marker
                        key={alert.id}
                        position={{ lat: alert.lat, lng: alert.lng }}
                        icon={{
                            path: window.google.maps.SymbolPath.CIRCLE,
                            scale: 12,
                            fillColor: ALERT_COLORS[alert.type] || '#FF3B5C',
                            fillOpacity: 0.9,
                            strokeColor: '#FFFFFF',
                            strokeWeight: 3,
                        }}
                        onClick={() => setSelectedMarker(alert)}
                    />
                ))}

                {/* Info window for selected marker */}
                {selectedMarker && (
                    <InfoWindow
                        position={{ lat: selectedMarker.lat, lng: selectedMarker.lng }}
                        onCloseClick={() => setSelectedMarker(null)}
                    >
                        <div style={{ padding: '4px', fontFamily: 'Poppins, sans-serif' }}>
                            <strong>{selectedMarker.displayName || 'User'}</strong>
                            {selectedMarker.type && (
                                <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: ALERT_COLORS[selectedMarker.type] }}>
                                    ● {selectedMarker.type.charAt(0).toUpperCase() + selectedMarker.type.slice(1)} Alert
                                </p>
                            )}
                            {selectedMarker.distance && (
                                <p style={{ margin: '4px 0 0', fontSize: '0.75rem', color: '#757575' }}>
                                    {selectedMarker.distance} away
                                </p>
                            )}
                        </div>
                    </InfoWindow>
                )}
            </GoogleMap>
        </div>
    );
}

export default MapView;
