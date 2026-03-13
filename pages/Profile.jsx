// SafeHer — Profile Page
import { useAuth } from '../contexts/AuthContext';
import StatusBadge from '../components/StatusBadge';

function Profile() {
    const { user, profile, logout, isVerified } = useAuth();

    const displayName = profile?.displayName || user?.email?.split('@')[0] || 'User';
    const initial = displayName[0].toUpperCase();

    return (
        <div className="profile-page">
            <div className="profile-container">
                <div className="profile-header animate-fade-in">
                    <div className="profile-avatar-large">{initial}</div>
                    <h1 className="profile-name">{displayName}</h1>
                    <p className="profile-email">{user?.email}</p>
                    <div style={{ marginTop: 'var(--space-3)' }}>
                        <StatusBadge
                            status={isVerified ? 'verified' : 'unverified'}
                            label={isVerified ? '✅ Verified' : '⏳ Unverified'}
                        />
                    </div>
                </div>

                <div className="profile-stats animate-slide-up">
                    <div className="profile-stat">
                        <div className="profile-stat-value">{profile?.alertsSent || 0}</div>
                        <div className="profile-stat-label">Alerts Sent</div>
                    </div>
                    <div className="profile-stat">
                        <div className="profile-stat-value">{profile?.peopleHelped || 0}</div>
                        <div className="profile-stat-label">People Helped</div>
                    </div>
                    <div className="profile-stat">
                        <div className="profile-stat-value">{profile?.daysActive || 1}</div>
                        <div className="profile-stat-label">Days Active</div>
                    </div>
                </div>

                {!isVerified && (
                    <div className="card animate-fade-in" style={{ marginBottom: 'var(--space-4)', background: 'linear-gradient(145deg, var(--pink-50), var(--pink-100))', borderColor: 'var(--pink-200)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                            <span style={{ fontSize: '2rem' }}>🛡️</span>
                            <div>
                                <h3 style={{ fontSize: 'var(--font-base)', fontWeight: 700, color: 'var(--gray-900)' }}>
                                    Complete Your Verification
                                </h3>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--gray-500)' }}>
                                    Verify your identity to unlock all safety features
                                </p>
                            </div>
                            <a href="/verify" className="btn btn-primary" style={{ marginLeft: 'auto', whiteSpace: 'nowrap', padding: '8px 20px', fontSize: '0.875rem' }}>
                                Verify Now
                            </a>
                        </div>
                    </div>
                )}

                <div className="card animate-fade-in" style={{ marginBottom: 'var(--space-4)' }}>
                    <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, marginBottom: 'var(--space-4)', color: 'var(--gray-900)' }}>
                        Account Settings
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--gray-100)' }}>
                            <div>
                                <div style={{ fontWeight: 500, fontSize: 'var(--font-sm)' }}>Location Sharing</div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--gray-400)' }}>Share location when alert is active</div>
                            </div>
                            <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                                <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                                <span style={{
                                    position: 'absolute', inset: 0, background: 'var(--pink-500)', borderRadius: 'var(--radius-full)', cursor: 'pointer', transition: 'background 0.3s',
                                }}>
                                    <span style={{
                                        position: 'absolute', left: '22px', top: '2px', width: '20px', height: '20px', background: 'white', borderRadius: '50%', transition: 'left 0.3s',
                                    }} />
                                </span>
                            </label>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--gray-100)' }}>
                            <div>
                                <div style={{ fontWeight: 500, fontSize: 'var(--font-sm)' }}>Push Notifications</div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--gray-400)' }}>Receive alerts from nearby users</div>
                            </div>
                            <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                                <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                                <span style={{
                                    position: 'absolute', inset: 0, background: 'var(--pink-500)', borderRadius: 'var(--radius-full)', cursor: 'pointer',
                                }}>
                                    <span style={{
                                        position: 'absolute', left: '22px', top: '2px', width: '20px', height: '20px', background: 'white', borderRadius: '50%',
                                    }} />
                                </span>
                            </label>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-3) 0' }}>
                            <div>
                                <div style={{ fontWeight: 500, fontSize: 'var(--font-sm)' }}>Alert Radius</div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--gray-400)' }}>How far your alerts reach</div>
                            </div>
                            <select className="form-input" style={{ width: 'auto', padding: '6px 12px', fontSize: 'var(--font-sm)' }}>
                                <option>2 km</option>
                                <option selected>5 km</option>
                                <option>10 km</option>
                            </select>
                        </div>
                    </div>
                </div>

                <button
                    className="btn btn-secondary btn-block"
                    onClick={logout}
                    style={{ color: 'var(--danger-red)', borderColor: 'var(--danger-red)' }}
                    id="logout-btn"
                >
                    Sign Out
                </button>
            </div>
        </div>
    );
}

export default Profile;
