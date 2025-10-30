import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../images/logo.png';
import '../Styles/Navbar.css';

const Navbar = () => {
    const location = useLocation();

    // Check if we are on the login page or any dashboard page
    const isLoginPage = location.pathname === "/login";
    const isDashboardOrLogin = location.pathname.includes("/dashboard");

    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // If we're on the login page, return nothing (do not render the navbar at all)
    if (isLoginPage) return null;

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <img src={logo} alt="Logo" />
            </div>

            {/* Regular navbar links */}
            <ul className="navbar-links-center">
                <li><button onClick={() => scrollToSection('facilities')}>Services</button></li>
                <li><button onClick={() => scrollToSection('pricing-section')}>Pricing</button></li>
                <li><button onClick={() => scrollToSection('testimonials-section')}>Testimonials</button></li>
            </ul>

            <div className="navbar-right">
                {/* Show login button only if we're not on a dashboard or login page */}
                {!isDashboardOrLogin && (
                    <Link to="/login">
                        <button className="login-button">Log In</button>
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
