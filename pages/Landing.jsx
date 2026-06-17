// SafeHer — Landing Page (Redesigned)
import { Link } from 'react-router-dom';
import '../styles/landing.css';

function Landing() {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-background"></div>
                <div className="hero-content">
                    <div className="hero-text animate-slide-up">
                        <h1 className="hero-title">
                            Empowering Women With <span className="gradient-text">Safety &amp; Confidence</span>
                        </h1>
                        <p className="hero-subtitle">
                            SafeHer is a community-driven location sharing and emergency alert platform designed specifically for women. Move with confidence, knowing help is just a tap away.
                        </p>
                        <div className="hero-actions">
                            <Link to="/register" className="btn btn-primary btn-lg" id="hero-join-btn">Join SafeHer Now</Link>
                            <Link to="/login" className="btn btn-secondary btn-lg" id="hero-login-btn">Login</Link>
                        </div>
                    </div>
                    <div className="hero-image-wrapper">
                        <img
                            src="/images/safeher-logo.png"
                            alt="SafeHer — location pin logo"
                            className="hero-logo-img"
                        />
                    </div>
                </div>
            </section>

            {/* Features Section — Heart-shaped icons */}
            <section className="features-section container" id="features">
                <h2 className="section-title">Why Choose SafeHer?</h2>
                <p className="section-subtitle">Built by women, for women — every feature designed with your safety in mind.</p>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-heart green"></div>
                        <h3>Real-Time Location</h3>
                        <p>Share your live location securely with verified friends and trusted contacts in real-time.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-heart orange"></div>
                        <h3>Instant Alerts</h3>
                        <p>Trigger discreet emergency alerts that notify nearby users and your trusted circle within seconds.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-heart purple"></div>
                        <h3>Verified Community</h3>
                        <p>Every user requires ID and facial verification to keep our network absolutely safe and trusted.</p>
                    </div>
                </div>
            </section>

            {/* Heart Definitions — What SafeHer Does */}
            <section className="definitions-section container" id="what-we-do">
                <h2 className="section-title">What SafeHer Does</h2>
                <div className="definitions-grid">
                    <div className="definition-item">
                        <div className="heart-shape green">
                            <span className="heart-icon"></span>
                        </div>
                        <span className="definition-label">Track</span>
                        <span className="definition-desc">Share live GPS with your trusted circle</span>
                    </div>
                    <div className="definition-item">
                        <div className="heart-shape purple">
                            <span className="heart-icon"></span>
                        </div>
                        <span className="definition-label">Alert</span>
                        <span className="definition-desc">SOS to all users within a 5km radius</span>
                    </div>
                    <div className="definition-item">
                        <div className="heart-shape orange">
                            <span className="heart-icon"></span>
                        </div>
                        <span className="definition-label">Connect</span>
                        <span className="definition-desc">Build a network of trusted guardian angels</span>
                    </div>
                    <div className="definition-item">
                        <div className="heart-shape green">
                            <span className="heart-icon"></span>
                        </div>
                        <span className="definition-label">Verify</span>
                        <span className="definition-desc">ID & facial recognition for every user</span>
                    </div>
                    <div className="definition-item">
                        <div className="heart-shape mixed">
                            <span className="heart-icon"></span>
                        </div>
                        <span className="definition-label">Safe Zones</span>
                        <span className="definition-desc">Get notified when friends arrive safely</span>
                    </div>
                </div>
            </section>

            {/* App Preview Section */}
            <section className="preview-section" id="preview">
                <div className="preview-container">
                    <div className="preview-content">
                        <h2>Always Protected. Everywhere.</h2>
                        <ul className="preview-list">
                            <li><strong>Panic Button:</strong> Sends an SOS to all users within 5km.</li>
                            <li><strong>Safe Zones:</strong> Get notified when friends reach their destination safe.</li>
                            <li><strong>Community Watch:</strong> Build a network of trusted angels.</li>
                        </ul>
                        <div className="preview-cta">
                            <Link to="/register" className="btn btn-primary" id="preview-cta-btn">Create Your Account</Link>
                        </div>
                    </div>
                    <div className="preview-image-wrapper">
                        <div className="app-mockup pulse-animation">
                            <div className="mockup-header">SafeHer Network</div>
                            <div className="mockup-map"></div>
                            <div className="mockup-alert"> Panic</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer" id="footer">
                <div className="footer-content">
                    <div className="footer-brand">
                        <p className="footer-tagline">
                            <span style={{ color: '#34D399' }}>Safe</span>
                            <span style={{ color: '#C4B5FD' }}>Her</span>
                            {' — At Your Fingertips'}
                        </p>
                        <p>Safety is a right, not a luxury. Every woman deserves to move freely and fearlessly.</p>

                    </div>
                    <div className="footer-links">
                        <Link to="#">Privacy Policy</Link>
                        <Link to="#">Terms of Service</Link>
                        <Link to="#">Contact Support</Link>
                        <Link to="#">About Us</Link>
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
