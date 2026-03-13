// SafeHer — Verification Flow Component
import { useState, useRef, useCallback } from 'react';
import api from '../services/api';

function VerificationFlow({ onComplete }) {
    const [step, setStep] = useState(1); // 1: face, 2: document, 3: done
    const [faceImage, setFaceImage] = useState(null);
    const [docImage, setDocImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [stream, setStream] = useState(null);
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const fileInputRef = useRef(null);

    // Start webcam
    const startCamera = useCallback(async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', width: 640, height: 480 },
            });
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
            setStream(mediaStream);
        } catch {
            setError('Camera access denied. Please allow camera permissions.');
        }
    }, []);

    const stopCamera = useCallback(() => {
        if (stream) {
            stream.getTracks().forEach((track) => track.stop());
            setStream(null);
        }
    }, [stream]);

    // Capture face photo
    const captureFace = useCallback(() => {
        if (!videoRef.current || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const video = videoRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setFaceImage(dataUrl);
        stopCamera();
    }, [stopCamera]);

    // Submit face verification
    const submitFace = async () => {
        if (!faceImage) return;
        setLoading(true);
        setError('');
        try {
            const blob = await fetch(faceImage).then((r) => r.blob());
            const formData = new FormData();
            formData.append('face', blob, 'face.jpg');
            await api.verifyFace(formData);
            setStep(2);
        } catch (err) {
            setError(err.message || 'Face verification failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Handle document upload
    const handleDocUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => setDocImage(ev.target.result);
            reader.readAsDataURL(file);
        }
    };

    // Submit document verification
    const submitDocument = async () => {
        if (!docImage) return;
        setLoading(true);
        setError('');
        try {
            const blob = await fetch(docImage).then((r) => r.blob());
            const formData = new FormData();
            formData.append('document', blob, 'document.jpg');
            await api.verifyDocument(formData);
            setStep(3);
            onComplete?.();
        } catch (err) {
            setError(err.message || 'Document verification failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {/* Steps indicator */}
            <div className="verification-steps">
                <div className={`verification-step ${step === 1 ? 'active' : step > 1 ? 'completed' : 'pending'}`}>
                    <div className="verification-step-number">{step > 1 ? '✓' : '1'}</div>
                </div>
                <div className={`verification-step-line ${step > 1 ? 'completed' : ''}`} />
                <div className={`verification-step ${step === 2 ? 'active' : step > 2 ? 'completed' : 'pending'}`}>
                    <div className="verification-step-number">{step > 2 ? '✓' : '2'}</div>
                </div>
                <div className={`verification-step-line ${step > 2 ? 'completed' : ''}`} />
                <div className={`verification-step ${step === 3 ? 'completed' : 'pending'}`}>
                    <div className="verification-step-number">{step === 3 ? '✓' : '3'}</div>
                </div>
            </div>

            {error && (
                <div style={{
                    background: 'rgba(255, 59, 92, 0.1)',
                    color: 'var(--danger-red)',
                    padding: 'var(--space-3) var(--space-4)',
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: 'var(--space-4)',
                    fontSize: 'var(--font-sm)',
                }}>
                    {error}
                </div>
            )}

            {/* Step 1: Face Verification */}
            {step === 1 && (
                <div className="card animate-fade-in">
                    <h3 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                        📸 Face Verification
                    </h3>
                    <p style={{ color: 'var(--gray-500)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-4)' }}>
                        Take a clear photo of your face. Make sure you're in a well-lit area.
                    </p>

                    {!faceImage ? (
                        <>
                            <div className="webcam-container">
                                <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div className="webcam-overlay">
                                    <div className="webcam-face-guide" />
                                </div>
                            </div>
                            <canvas ref={canvasRef} style={{ display: 'none' }} />
                            <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
                                {!stream ? (
                                    <button className="btn btn-primary btn-block" onClick={startCamera} id="start-camera">
                                        📷 Open Camera
                                    </button>
                                ) : (
                                    <button className="btn btn-primary btn-block" onClick={captureFace} id="capture-face">
                                        📸 Capture Photo
                                    </button>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', marginBottom: 'var(--space-4)' }}>
                                <img src={faceImage} alt="Captured face" style={{ width: '100%' }} />
                            </div>
                            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => { setFaceImage(null); startCamera(); }}
                                    style={{ flex: 1 }}
                                >
                                    Retake
                                </button>
                                <button
                                    className="btn btn-primary"
                                    onClick={submitFace}
                                    disabled={loading}
                                    style={{ flex: 1 }}
                                    id="submit-face"
                                >
                                    {loading ? 'Verifying...' : 'Verify Face'}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}

            {/* Step 2: ID Document */}
            {step === 2 && (
                <div className="card animate-fade-in">
                    <h3 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                        🪪 ID Document Verification
                    </h3>
                    <p style={{ color: 'var(--gray-500)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-4)' }}>
                        Upload a clear photo of your South African ID, passport, or driver's license.
                    </p>

                    {!docImage ? (
                        <div
                            className="upload-zone"
                            onClick={() => fileInputRef.current?.click()}
                            id="upload-zone"
                        >
                            <div className="upload-zone-icon">📄</div>
                            <div className="upload-zone-text">Click to upload your ID document</div>
                            <div className="upload-zone-hint">JPG, PNG or PDF • Max 10MB</div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*,.pdf"
                                style={{ display: 'none' }}
                                onChange={handleDocUpload}
                            />
                        </div>
                    ) : (
                        <>
                            <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', marginBottom: 'var(--space-4)', border: '2px solid var(--pink-200)' }}>
                                <img src={docImage} alt="Uploaded document" style={{ width: '100%' }} />
                            </div>
                            <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setDocImage(null)}
                                    style={{ flex: 1 }}
                                >
                                    Re-upload
                                </button>
                                <button
                                    className="btn btn-primary"
                                    onClick={submitDocument}
                                    disabled={loading}
                                    style={{ flex: 1 }}
                                    id="submit-document"
                                >
                                    {loading ? 'Verifying...' : 'Verify Document'}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            )}

            {/* Step 3: Complete */}
            {step === 3 && (
                <div className="card animate-fade-in" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', marginBottom: 'var(--space-4)' }}>🎉</div>
                    <h3 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                        Verification Complete!
                    </h3>
                    <p style={{ color: 'var(--gray-500)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-6)' }}>
                        You are now a verified SafeHer member. You can start using all safety features.
                    </p>
                    <a href="/" className="btn btn-primary btn-lg" id="go-to-map">
                        🗺️ Go to Map
                    </a>
                </div>
            )}
        </div>
    );
}

export default VerificationFlow;
