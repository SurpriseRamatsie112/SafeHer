// SafeHer — Verification Page
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import VerificationFlow from '../components/VerificationFlow';

function Verification() {
    const { refreshProfile } = useAuth();
    const navigate = useNavigate();

    const handleComplete = async () => {
        await refreshProfile();
        setTimeout(() => navigate('/'), 2000);
    };

    return (
        <div className="verification-page">
            <div className="verification-container">
                <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
                    <h1 style={{ fontSize: 'var(--font-3xl)', fontWeight: 800 }}>
                        <span className="gradient-text">Identity Verification</span>
                    </h1>
                    <p style={{ color: 'var(--gray-500)', marginTop: 'var(--space-2)', maxWidth: '400px', margin: 'var(--space-2) auto 0' }}>
                        For the safety of our community, we verify every member's identity using Azure AI-powered face and document verification.
                    </p>
                </div>

                <VerificationFlow onComplete={handleComplete} />

                <div style={{ textAlign: 'center', marginTop: 'var(--space-8)', padding: 'var(--space-4)', background: 'var(--pink-50)', borderRadius: 'var(--radius-xl)' }}>
                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--gray-500)' }}>
                        🔒 Your data is encrypted and processed securely using Microsoft Azure AI services.
                        <br />
                        We never share your personal information with third parties.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Verification;
