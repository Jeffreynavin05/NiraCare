import React from 'react';
import Header from '../components/Header';

function Home() {
    return (
        <>
            <Header />
            <div className="home-page">
                {/* Hero Section */}
                <section className="hero">
                    <div className="container">
                        <h1 className="hero-title">Nira Care</h1>
                        <div className="hero-subtitle">
                            <p>Interactive therapy activities designed for specially abled children.</p>
                            <p>Empowering growth through warmth, patience, and inclusive learning.</p>
                        </div>
                    </div>
                </section>

                {/* Role Placards */}
                <section className="roles-section">
                    <div className="container">
                        <div className="placard-grid">
                            {/* Client / Guardian Card */}
                            <div className="placard">
                                <h2 className="placard-title">Client / Guardian</h2>
                                <p style={{ marginBottom: '1rem', color: 'var(--color-text-muted)' }}>
                                    Child-friendly therapy activities with unlimited retries.
                                </p>
                                <p style={{ color: 'var(--color-text-muted)' }}>
                                    Safe, pressure-free environment for positive reinforcement.
                                </p>
                            </div>

                            {/* Therapist Card */}
                            <div className="placard">
                                <h2 className="placard-title">Therapist</h2>
                                <p style={{ marginBottom: '1rem', color: 'var(--color-text-muted)' }}>
                                    Guide therapy sessions and support occupational goals.
                                </p>
                                <p style={{ color: 'var(--color-text-muted)' }}>
                                    Thoughtfully track progress and adapt to child's needs.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Us Section */}
                <section className="contact-section">
                    <div className="container">
                        <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--color-peacock-blue)' }}>Contact Us</h2>
                        <div className="contact-grid">
                            <div className="contact-item">
                                <div className="icon-box">📞</div>
                                <span style={{ fontWeight: 600 }}>Phone</span>
                                <span style={{ color: 'var(--color-text-muted)' }}>+91 98765 43210</span>
                            </div>
                            <div className="contact-item">
                                <div className="icon-box">✉️</div>
                                <span style={{ fontWeight: 600 }}>Email</span>
                                <span style={{ color: 'var(--color-text-muted)' }}>hello@niracare.in</span>
                            </div>
                            <div className="contact-item">
                                <div className="icon-box">f</div>
                                <span style={{ fontWeight: 600 }}>Facebook</span>
                                <span style={{ color: 'var(--color-text-muted)' }}>@niracare</span>
                            </div>
                            <div className="contact-item">
                                <div className="icon-box">📸</div>
                                <span style={{ fontWeight: 600 }}>Instagram</span>
                                <span style={{ color: 'var(--color-text-muted)' }}>@niracare_therapy</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="footer">
                    <div className="container">
                        <p>© Powered by Epochs</p>
                    </div>
                </footer>
            </div>
        </>
    );
}

export default Home;
