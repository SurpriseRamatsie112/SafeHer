// SafeHer — Navbar Component (with actual logo)
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navbar() {
    const { user, profile, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar" id="main-navbar">
            <Link to="/" className="navbar-brand" id="navbar-brand-link">
                <img
                    src="/images/safeher-logo.png"
                    alt="SafeHer Logo"
                    className="navbar-logo-img"
                />
                <span className="brand-text">
                    <span className="brand-safe">Safe</span>
                    <span className="brand-her">Her</span>
                </span>
            </Link>

            {user ? (
                <div className="navbar-links">
                    <Link to="/dashboard" className={`navbar-link ${isActive('/dashboard') ? 'active' : ''}`}>
                        Map
                    </Link>
                    {!profile?.verified && (
                        <Link
                            to="/verify"
                            className={`navbar-link ${isActive('/verify') ? 'active' : ''}`}
                        >
                            Verify
                        </Link>
                    )}
                    <Link
                        to="/profile"
                        className={`navbar-link ${isActive('/profile') ? 'active' : ''}`}
                    >
                        Profile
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
                    <Link to="/register" className="btn btn-primary" id="navbar-get-started" style={{ padding: '8px 20px', fontSize: '0.875rem' }}>
                        Get Started
                    </Link>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
