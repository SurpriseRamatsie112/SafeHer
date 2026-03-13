// SafeHer — Alert Button Component
import { useState } from 'react';

const ALERT_TYPES = [
    {
        id: 'danger',
        label: 'Danger',
        icon: '🚨',
        className: 'danger',
        description: 'I am in immediate danger. Alert all nearby verified users now.',
        confirmText: 'Send Danger Alert',
    },
    {
        id: 'unsafe',
        label: 'Unsafe',
        icon: '⚠️',
        className: 'unsafe',
        description: 'I feel unsafe in my current situation. Notify nearby users.',
        confirmText: 'Send Unsafe Alert',
    },
    {
        id: 'safe',
        label: "I'm Safe",
        icon: '✅',
        className: 'safe',
        description: 'Let others know you are safe. This will clear any active alerts.',
        confirmText: 'Confirm Safe',
    },
    {
        id: 'police',
        label: 'Police',
        icon: '🚔',
        className: 'police',
        description: 'Contact the police and alert nearby users of an emergency.',
        confirmText: 'Contact Police',
    },
];

function AlertButton({ onAlert, activeAlert, disabled }) {
    const [showModal, setShowModal] = useState(null);

    const handleClick = (alertType) => {
        if (disabled) return;
        setShowModal(alertType);
    };

    const handleConfirm = () => {
        if (showModal) {
            onAlert(showModal.id);
            setShowModal(null);
        }
    };

    return (
        <>
            <div className="alert-panel">
                <div className="alert-panel-header">
                    <h3>How are you feeling?</h3>
                </div>
                <div className="alert-buttons">
                    {ALERT_TYPES.map((type) => (
                        <button
                            key={type.id}
                            className={`alert-btn ${type.className} ${activeAlert === type.id ? 'active' : ''}`}
                            onClick={() => handleClick(type)}
                            disabled={disabled}
                            id={`alert-btn-${type.id}`}
                        >
                            <span className="alert-btn-icon">{type.icon}</span>
                            {type.label}
                        </button>
                    ))}
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(null)}>
                    <div className="modal-card" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-icon">{showModal.icon}</div>
                        <h3 className="modal-title">{showModal.label}</h3>
                        <p className="modal-description">{showModal.description}</p>
                        <div className="modal-actions">
                            <button
                                className="btn btn-secondary"
                                onClick={() => setShowModal(null)}
                            >
                                Cancel
                            </button>
                            <button
                                className={`btn btn-primary`}
                                onClick={handleConfirm}
                                style={{
                                    background:
                                        showModal.id === 'danger'
                                            ? 'var(--gradient-danger)'
                                            : showModal.id === 'safe'
                                                ? 'var(--gradient-safe)'
                                                : showModal.id === 'unsafe'
                                                    ? 'linear-gradient(135deg, var(--unsafe-blue), #4A6DE6)'
                                                    : 'linear-gradient(135deg, var(--police-orange), #E88E3A)',
                                }}
                            >
                                {showModal.confirmText}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export { ALERT_TYPES };
export default AlertButton;
