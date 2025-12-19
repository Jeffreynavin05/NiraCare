import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';

export default function Layout() {
    const location = useLocation();

    // Hide global header on specific internal detail pages to focus on content
    // We preserve this functionality as per user request
    const hideHeader = location.pathname.includes('/therapist/client/');

    return (
        <div className="layout-root" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {!hideHeader && <Header />}

            <main className="container" style={{ flex: 1, paddingTop: hideHeader ? '2rem' : '2rem' }}>
                <Outlet />
            </main>

            <footer className="footer" style={{
                textAlign: 'center',
                padding: '2rem 0',
                backgroundColor: 'rgba(247, 243, 232, 0.5)',
                color: 'var(--color-text-muted)',
                fontSize: '0.9rem',
                borderTop: '1px solid rgba(0,0,0,0.05)'
            }}>
                <div className="container">
                    <p>&copy; 2024 NiraCare. Empowering Therapy.</p>
                </div>
            </footer>
        </div>
    );
}
