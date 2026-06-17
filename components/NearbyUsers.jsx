// SafeHer — Nearby Users Component
import StatusBadge from './StatusBadge';

function NearbyUsers({ users = [], isOpen, onToggle }) {
    return (
        <>
            <button
                className="nearby-panel-toggle"
                onClick={onToggle}
                title="Nearby verified users"
                id="nearby-toggle"
            >
                N
            </button>

            <div className={`nearby-panel ${isOpen ? 'open' : ''}`}>
                <div style={{ marginBottom: 'var(--space-4)' }}>
                    <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, color: 'var(--gray-900)' }}>
                        Nearby Users
                    </h3>
                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--gray-500)', marginTop: '4px' }}>
                        {users.length} verified {users.length === 1 ? 'user' : 'users'} nearby
                    </p>
                </div>

                {users.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: 'var(--space-8) 0', color: 'var(--gray-400)' }}>
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>--</div>
                        <p style={{ fontSize: 'var(--font-sm)' }}>No verified users nearby</p>
                    </div>
                ) : (
                    <div>
                        {users.map((user) => (
                            <div key={user.id} className="nearby-user">
                                <div className="nearby-user-avatar">
                                    {(user.displayName || '?')[0].toUpperCase()}
                                </div>
                                <div className="nearby-user-info">
                                    <div className="nearby-user-name">{user.displayName}</div>
                                    <div className="nearby-user-distance">{user.distance} away</div>
                                </div>
                                <StatusBadge status="verified" label="Verified" />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

export default NearbyUsers;
