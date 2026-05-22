// SafeHer — Navbar Component
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navbar() {
    const { user, profile, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="14" fill="url(#grad)" />
                    <path
                        d="M16 8C13.5 8 10 10.5 10 14.5C10 20 16 25 16 25C16 25 22 20 22 14.5C22 10.5 18.5 8 16 8Z"
                        fill="white"
                        fillOpacity="0.9"
                    />
                    <circle cx="16" cy="14" r="2.5" fill="#D91A6E" />
                    <defs>
                        <linearGradient id="grad" x1="2" y1="2" x2="30" y2="30">
                            <stop stopColor="#FF5FA0" />
                            <stop offset="1" stopColor="#D91A6E" />
                        </linearGradient>
                    </defs>
                </svg>
                SafeHer
            </Link>

            {user ? (
                <div className="navbar-links">
                    <Link to="/dashboard" className={`navbar-link ${isActive('/dashboard') ? 'active' : ''}`}>
                        🗺️ Map
                    </Link>
                    {!profile?.verified && (
                        <Link
                            to="/verify"
                            className={`navbar-link ${isActive('/verify') ? 'active' : ''}`}
                        >
                            ✅ Verify
                        </Link>
                    )}
                    <Link
                        to="/profile"
                        className={`navbar-link ${isActive('/profile') ? 'active' : ''}`}
                    >
                        👤 Profile
                    </Link>
                    <button onClick={logout} className="navbar-link" style={{ cursor: 'pointer' }}>
                        Logout
                    </button>
                    <div className="navbar-avatar" title={profile?.displayName || user.email}>
                        {(profile?.displayName || user.email || '?')[0].toUpperCase()}
                    </div>
                </div>
            ) : (
                <div className="navbar-links">
                    <Link to="/login" className={`navbar-link ${isActive('/login') ? 'active' : ''}`}>
                        Sign In
                    </Link>
                    <Link to="/register" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.875rem' }}>
                        Get Started
                    </Link>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
