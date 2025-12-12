import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';

const Privacy = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div className="privacy-page">
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark fixed-top glass-effect">
                <div className="container">
                    <Link className="navbar-brand fw-bold text-uppercase brand-logo" to="/">
                        <span className="text-primary">3D</span>Crafter
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/services">Services</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/process">Process</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/about">About</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>
                        </ul>
                        <Link className="btn btn-primary ms-lg-3 rounded-pill px-4 btn-glow" to="/quote">Get Quote</Link>
                    </div>
                </div>
            </nav>

            {/* Page Header */}
            <section className="hero-section thunder-hero d-flex align-items-center justify-content-center text-center text-white" style={{ minHeight: '40vh' }}>
                <div className="bolt"></div>
                <div className="bolt"></div>
                <div className="container" data-aos="fade-up">
                    <h1 className="display-4 fw-bold mb-3 glitch-text">Privacy Policy</h1>
                    <p className="lead hero-subtitle">Your data security is our priority.</p>
                </div>
                <div className="hero-overlay-grid"></div>
                <div className="hero-glow"></div>
            </section>

            {/* Privacy Content */}
            <section className="py-5 bg-darker">
                <div className="container py-5">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 text-white-50" data-aos="fade-up">
                            <div className="card bg-dark border-secondary p-4 p-md-5 box-shadow-3d">
                                <h3 className="text-white mb-4">1. Data Collection</h3>
                                <p className="mb-4 text-white-50">
                                    We collect information you provide directly to us when you request a quote, place an order, or contact us. This includes your name, email address, shipping address, and 3D design files.
                                </p>

                                <h3 className="text-white mb-4">2. Use of Information</h3>
                                <p className="mb-4 text-white-50">
                                    We use your information to process orders, provide customer support, and improve our services. We do not sell your personal data or 3D files to third parties. Your intellectual property remains yours.
                                </p>

                                <h3 className="text-white mb-4">3. Security</h3>
                                <p className="mb-4 text-white-50">
                                    We implement industry-standard security measures to protect your data. Our website uses SSL encryption, and we partner with secure payment processors (Stripe, PayPal, Crypto) to handle financial transactions safely.
                                </p>

                                <h3 className="text-white mb-4">4. Cookies</h3>
                                <p className="mb-4 text-white-50">
                                    We use cookies to enhance your browsing experience and analyze site traffic. You can choose to disable cookies in your browser settings, though this may affect site functionality.
                                </p>

                                <h3 className="text-white mb-4">5. Contact Us</h3>
                                <p className="mb-0 text-white-50">
                                    If you have any questions about this Privacy Policy, please contact us via our <Link to="/contact" className="text-primary text-decoration-none">Contact Page</Link>.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer py-5 bg-black text-white-50">
                <div className="container" data-aos="fade-in">
                    <div className="row g-4">
                        <div className="col-lg-4">
                            <h4 className="text-white mb-4">3DCrafter</h4>
                            <p>Innovation at your fingertips. We provide high-quality 3D printing services worldwide.</p>
                        </div>
                        <div className="col-lg-2 col-6">
                            <h5 className="text-white mb-4">Links</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2"><Link to="/" className="text-white-50 text-decoration-none hover-white">Home</Link></li>
                                <li className="mb-2"><Link to="/services" className="text-white-50 text-decoration-none hover-white">Services</Link></li>
                                <li className="mb-2"><Link to="/process" className="text-white-50 text-decoration-none hover-white">Process</Link></li>
                                <li className="mb-2"><Link to="/about" className="text-white-50 text-decoration-none hover-white">About Us</Link></li>
                            </ul>
                        </div>
                        <div className="col-lg-2 col-6">
                            <h5 className="text-white mb-4">Support</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2"><Link to="/faq" className="text-white-50 text-decoration-none hover-white">FAQ</Link></li>
                                <li className="mb-2"><Link to="/contact" className="text-white-50 text-decoration-none hover-white">Contact</Link></li>
                                <li className="mb-2"><Link to="/privacy" className="text-white-50 text-decoration-none hover-white">Privacy</Link></li>
                            </ul>
                        </div>
                        <div className="col-lg-4">
                            <h5 className="text-white mb-4">Newsletter</h5>
                            <p>Subscribe for updates and special offers.</p>
                            <div className="input-group mb-3">
                                <input type="text" className="form-control bg-dark border-secondary text-white" placeholder="Email Address" />
                                <button className="btn btn-primary" type="button">Subscribe</button>
                            </div>
                        </div>
                    </div>
                    <div className="border-top border-secondary mt-5 pt-4 text-center">
                        <p className="mb-0">&copy; 2025 3DCrafter. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Privacy;
