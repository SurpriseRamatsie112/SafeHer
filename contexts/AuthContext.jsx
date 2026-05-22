// SafeHer — Auth Context
import { createContext, useContext, useState, useEffect } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
} from 'firebase/auth';
import { auth } from '../services/firebase';
import api from '../services/api';

const AuthContext = createContext(null);

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // If Firebase auth is not configured, just stop loading
        if (!auth) {
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                const token = await firebaseUser.getIdToken();
                api.setToken(token);
                setUser(firebaseUser);
                // Try to fetch profile
                try {
                    const profileData = await api.getProfile();
                    setProfile(profileData);
                } catch {
                    setProfile(null);
                }
            } else {
                setUser(null);
                setProfile(null);
                api.setToken(null);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const register = async (email, password, displayName) => {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        const token = await credential.user.getIdToken();
        api.setToken(token);
        // Register in backend
        await api.registerUser({ email, displayName });
        return credential.user;
    };

    const login = async (email, password) => {
        const credential = await signInWithEmailAndPassword(auth, email, password);
        const token = await credential.user.getIdToken();
        api.setToken(token);
        return credential.user;
    };

    const logout = async () => {
        await signOut(auth);
        api.setToken(null);
        setUser(null);
        setProfile(null);
    };

    const refreshProfile = async () => {
        try {
            const profileData = await api.getProfile();
            setProfile(profileData);
        } catch {
            // fail silently
        }
    };

    const value = {
        user,
        profile,
        loading,
        register,
        login,
        logout,
        refreshProfile,
        isVerified: profile?.verified === true,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
