// SafeHer — Location Context
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import locationService from '../services/locationService';

const LocationContext = createContext(null);

export function useLocation() {
    const context = useContext(LocationContext);
    if (!context) throw new Error('useLocation must be used within LocationProvider');
    return context;
}

export function LocationProvider({ children }) {
    const [position, setPosition] = useState(null);
    const [error, setError] = useState(null);
    const [watching, setWatching] = useState(false);

    const startWatching = useCallback(() => {
        if (watching) return;
        setWatching(true);
        locationService.watchPosition(
            (pos) => {
                setPosition(pos);
                setError(null);
            },
            (err) => {
                setError(err.message);
            }
        );
    }, [watching]);

    const stopWatching = useCallback(() => {
        locationService.stopWatching();
        setWatching(false);
    }, []);

    const getPosition = useCallback(async () => {
        try {
            const pos = await locationService.getCurrentPosition();
            setPosition(pos);
            setError(null);
            return pos;
        } catch (err) {
            setError(err.message);
            throw err;
        }
    }, []);

    useEffect(() => {
        return () => {
            locationService.stopWatching();
        };
    }, []);

    const value = {
        position,
        error,
        watching,
        startWatching,
        stopWatching,
        getPosition,
    };

    return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export default LocationContext;
