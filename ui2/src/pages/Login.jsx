import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

function Login() {
    const [selectedRole, setSelectedRole] = useState('');
    const [identifier, setIdentifier] = useState(''); // Email, Username, or Phone
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleContinue = () => {
        // Mock Authentication Logic
        // In a real app, this would validate against a backend
        if (selectedRole) {
            navigate(`/${selectedRole}`);
        }
    };

    // Helper to check if form is valid based on role
    const isFormValid = () => {
        if (!selectedRole) return false;
        if (selectedRole === 'child') return true; // No auth needed
        return identifier.length > 0 && password.length > 0;
    };

    return (
        <>
            <Header />
            <div style={{
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem',
                animation: 'fadeIn 0.5s ease-out'
            }}>
                <div style={{
                    textAlign: 'center',
                    maxWidth: '500px',
                    width: '100%'
                }}>
                    <h1 style={{
                        fontSize: '2.5rem',
                        marginBottom: '1rem',
                        color: 'var(--color-peacock-blue)'
                    }}>Welcome to NiraCare</h1>

                    <p style={{
                        fontSize: '1.2rem',
                        color: 'var(--color-text-muted)',
                        marginBottom: '3rem'
                    }}>
                        Please choose how you’d like to continue
                    </p>

                    <div style={{
                        background: 'var(--color-off-white)',
                        padding: '2.5rem',
                        borderRadius: 'var(--radius-lg)',
                        boxShadow: 'var(--shadow-soft)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem',
                        textAlign: 'left'
                    }}>
                        {/* Role Selection */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <label
                                htmlFor="role-select"
                                style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--color-text-main)' }}
                            >
                                I am a:
                            </label>
                            <select
                                id="role-select"
                                value={selectedRole}
                                onChange={(e) => {
                                    setSelectedRole(e.target.value);
                                    setIdentifier('');
                                    setPassword('');
                                }}
                                className="form-select"
                                style={{ backgroundColor: 'white' }}
                            >
                                <option value="" disabled>Select your role</option>
                                <option value="therapist">Therapist</option>
                                <option value="guardian">Guardian</option>
                                <option value="child">Child</option>
                            </select>
                        </div>

                        {/* Conditional Auth Forms */}
                        {(selectedRole === 'therapist' || selectedRole === 'guardian') && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', animation: 'fadeIn 0.3s ease' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="identifier" style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>
                                        {selectedRole === 'therapist' ? 'Email / Username' : 'Email / Phone Number'}
                                    </label>
                                    <input
                                        type="text"
                                        id="identifier"
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                        className="form-input"
                                        placeholder={selectedRole === 'therapist' ? 'Enter email ID' : 'Enter mobile number'}
                                        style={{ backgroundColor: 'white' }}
                                    />
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="password" style={{ fontWeight: 600, color: 'var(--color-text-main)' }}>
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="form-input"
                                        placeholder="Enter password"
                                        style={{ backgroundColor: 'white' }}
                                    />
                                </div>

                                <div style={{ textAlign: 'right' }}>
                                    <button
                                        style={{
                                            background: 'none', border: 'none', color: 'var(--color-peacock-blue)',
                                            cursor: 'pointer', fontSize: '0.9rem', textDecoration: 'underline'
                                        }}
                                        onClick={() => alert("This is a placeholder for password recovery.")}
                                    >
                                        Forgot Password?
                                    </button>
                                </div>
                            </div>
                        )}

                        <button
                            onClick={handleContinue}
                            disabled={!isFormValid()}
                            style={{
                                marginTop: '1rem',
                                padding: '1rem',
                                borderRadius: '50px',
                                fontSize: '1.1rem',
                                fontWeight: 600,
                                backgroundColor: isFormValid() ? 'var(--color-terracotta)' : '#cbd5e1',
                                color: 'white',
                                cursor: isFormValid() ? 'pointer' : 'not-allowed',
                                transform: isFormValid() ? 'translateY(0)' : 'none',
                                boxShadow: isFormValid() ? 'var(--shadow-hover)' : 'none',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {selectedRole === 'child' ? 'Continue' : 'Login'}
                        </button>
                    </div>
                </div>
            </div>
            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </>
    );
}

export default Login;
