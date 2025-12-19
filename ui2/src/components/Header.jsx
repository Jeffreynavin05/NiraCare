import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
    const location = useLocation();
    const isLoginPage = location.pathname === '/login';

    return (
        <header className="header">
            <div className="container nav">
                <Link to="/" className="brand">Nira Care</Link>
                {!isLoginPage && (
                    <nav>
                        <ul className="nav-links">
                            <li><Link to="/" className="nav-link">Home</Link></li>
                            <li><a href="#" className="nav-link">About Us</a></li>
                            <li><a href="#" className="nav-link">Contact Us</a></li>
                            <li><Link to="/login" className="nav-link btn-login">Login</Link></li>
                        </ul>
                    </nav>
                )}
            </div>
        </header>
    );
}

export default Header;
