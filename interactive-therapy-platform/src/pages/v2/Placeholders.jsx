import React from 'react';

const PlaceholderBase = ({ title, role }) => (
    <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        background: 'var(--color-sandalwood)'
    }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{title}</h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--color-text-muted)' }}>
            Welcome, {role}!
        </p>
        <a href="/" style={{ marginTop: '2rem', textDecoration: 'underline', color: 'var(--color-peacock-blue)' }}>
            Back to Home
        </a>
    </div>
);

export const Therapist = () => <PlaceholderBase title="Therapist Portal" role="Therapist" />;
export const Child = () => <PlaceholderBase title="Child Space" role="Child" />;
export const Guardian = () => <PlaceholderBase title="Guardian Area" role="Guardian" />;
