// SafeHer — Landing Page
import { Link } from 'react-router-dom';
import '../styles/landing.css';

function Landing() {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-background"></div>
                <div className="container hero-content">
                    <div className="hero-text animate-slide-up">
                        <h1 className="hero-title">
                            Empowering Women With <span className="gradient-text">Safety & Confidence</span>
                        </h1>
                        <p className="hero-subtitle">
                            SafeHer is a community-driven location sharing and emergency alert platform designed specifically for women. Move with confidence, knowing help is just a tap away.
                        </p>
                        <div className="hero-actions">
                            <Link to="/register" className="btn btn-primary btn-lg">Join SafeHer Now</Link>
                            <Link to="/login" className="btn btn-secondary btn-lg">Login</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section container">
                <h2 className="section-title text-center">Safety At Your Fingertips</h2>
                <div className="features-grid">
                    <div className="feature-card glass">
                        <div className="feature-icon bg-pink">📍</div>
                        <h3>Real-Time Location</h3>
                        <p>Share your live location securely with verified friends and trusted contacts.</p>
                    </div>
                    <div className="feature-card glass">
                        <div className="feature-icon bg-orange">🚨</div>
                        <h3>Instant Alerts</h3>
                        <p>Trigger discreet emergency alerts that notify nearby users within seconds.</p>
                    </div>
                    <div className="feature-card glass">
                        <div className="feature-icon bg-purple">🛡️</div>
                        <h3>Verified Community</h3>
                        <p>Every user requires ID and facial verification to keep our network absolutely safe.</p>
                    </div>
                </div>
            </section>

            {/* App Preview Section (Mockup placeholder) */}
            <section className="preview-section">
                <div className="container preview-container">
                    <div className="preview-content">
                        <h2>Always Protected. Everywhere.</h2>
                        <ul className="preview-list">
                            <li><strong>Panic Button:</strong> Sends an SOS to all users within 5km.</li>
                            <li><strong>Safe Zones:</strong> Get notified when friends reach their destination safe.</li>
                            <li><strong>Community Watch:</strong> Build a network of trusted angels.</li>
                        </ul>
                        <div className="preview-cta">
                            <Link to="/register" className="btn btn-primary">Create Your Account</Link>
                        </div>
                    </div>
                    <div className="preview-image-wrapper">
                        {/* A decorative element representing the app / map */}
                        <div className="app-mockup glass pulse-animation">
                            <div className="mockup-header">SafeHer Network</div>
                            <div className="mockup-map"></div>
                            <div className="mockup-alert">🆘 Panic</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="container footer-content">
                    <div className="footer-brand">
                        <h3>SafeHer</h3>
                        <p>Safety is a right, not a luxury.</p>
                    </div>
                    <div className="footer-links">
                        <Link to="#">Privacy Policy</Link>
                        <Link to="#">Terms of Service</Link>
                        <Link to="#">Contact Support</Link>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} SafeHer Initiative. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default Landing;
