import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
    const location = useLocation();
    const isLoginPage = location.pathname === '/login';

    return (
        <header className="header" style={{ marginBottom: 0 }}>
            <div className="container nav">
                <Link to="/" className="brand">Nira Care</Link>
                <nav>
                    <ul className="nav-links">
                        <li><Link to="/" className="nav-link">Home</Link></li>
                        <li><Link to="/therapist" className="nav-link">Therapist</Link></li>
                        <li><Link to="/client" className="nav-link">Client</Link></li>
                        {/* <li><Link to="/login" className="nav-link btn-login">Login</Link></li> */}
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;
