import React from 'react';
import { Link } from 'react-router-dom';
import { UserCog, Baby, HeartHandshake } from 'lucide-react';

export default function Landing() {
    return (
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
            <div className="text-center" style={{ maxWidth: '500px', marginBottom: '3rem' }}>
                <h1 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>NiraCare</h1>
                <p className="text-muted">Secure portal access. Please select your role to continue.</p>
            </div>

            <div className="flex gap-md" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>

                {/* Therapist Portal */}
                <Link to="/therapist" className="card flex flex-col items-center" style={{
                    textDecoration: 'none',
                    width: '240px',
                    padding: '2rem',
                    textAlign: 'center',
                    borderTop: '4px solid var(--color-primary)', /* Accent top border */
                    transition: 'transform 0.2s'
                }}>
                    <div style={{
                        padding: '1rem',
                        borderRadius: '50%',
                        background: 'var(--color-primary-light)',
                        color: 'var(--color-primary)',
                        marginBottom: '1rem'
                    }}>
                        <UserCog size={32} />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Therapist</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Manage clients & plans</span>
                </Link>

                {/* Client Portal */}
                <Link to="/client" className="card flex flex-col items-center" style={{
                    textDecoration: 'none',
                    width: '240px',
                    padding: '2rem',
                    textAlign: 'center',
                    borderTop: '4px solid var(--color-secondary)', /* Teal accent */
                    transition: 'transform 0.2s'
                }}>
                    <div style={{
                        padding: '1rem',
                        borderRadius: '50%',
                        background: 'var(--color-secondary-light)',
                        color: 'var(--color-secondary)',
                        marginBottom: '1rem'
                    }}>
                        <Baby size={32} />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Client</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Activities & tasks</span>
                </Link>

                {/* Guardian Portal */}
                <Link to="/guardian" className="card flex flex-col items-center" style={{
                    textDecoration: 'none',
                    width: '240px',
                    padding: '2rem',
                    textAlign: 'center',
                    borderTop: '4px solid #D9A034', /* Warning/Gold accent */
                    transition: 'transform 0.2s'
                }}>
                    <div style={{
                        padding: '1rem',
                        borderRadius: '50%',
                        background: '#FEFCE8',
                        color: '#D9A034',
                        marginBottom: '1rem'
                    }}>
                        <HeartHandshake size={32} />
                    </div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Guardian</h3>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Assistance & logging</span>
                </Link>


            </div>
        </div>
    );
}
