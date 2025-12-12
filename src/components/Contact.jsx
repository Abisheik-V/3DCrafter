import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';

const Contact = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div className="contact-page">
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
                                <Link className="nav-link active" to="/contact">Contact</Link>
                            </li>
                        </ul>
                        <Link className="btn btn-primary ms-lg-3 rounded-pill px-4 btn-glow" to="/quote">Get Quote</Link>
                    </div>
                </div>
            </nav>

            {/* Page Header */}
            <section className="hero-section thunder-hero d-flex align-items-center justify-content-center text-center text-white" style={{ minHeight: '50vh' }}>
                <div className="bolt"></div>
                <div className="bolt"></div>
                <div className="container" data-aos="fade-up">
                    <h1 className="display-3 fw-bold mb-3 glitch-text">Get In Touch</h1>
                    <p className="lead hero-subtitle">Ready to start your project? We're here to help you every step of the way.</p>
                </div>
                <div className="hero-overlay-grid"></div>
                <div className="hero-glow"></div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-5 bg-darker">
                <div className="container py-5">
                    <div className="row g-4 g-lg-5">
                        <div className="col-lg-5" data-aos="fade-right">
                            <h2 className="display-5 fw-bold text-white mb-4">Contact Info</h2>
                            <p className="lead text-white-50 mb-5">Have a question about materials, lead times, or bulk orders? Reach out to our engineering team.</p>

                            <div className="d-flex align-items-center mb-4">
                                <div className="feature-icon bg-primary bg-opacity-10 text-primary p-3 rounded-circle me-3">
                                    📍
                                </div>
                                <div>
                                    <h5 className="text-white mb-1">Visit Us</h5>
                                    <p className="text-white-50 mb-0">123 Innovation Drive, Tech City, TC 90210</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-center mb-4">
                                <div className="feature-icon bg-primary bg-opacity-10 text-primary p-3 rounded-circle me-3">
                                    📧
                                </div>
                                <div>
                                    <h5 className="text-white mb-1">Email Us</h5>
                                    <p className="text-white-50 mb-0">hello@3dcrafter.com</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-center mb-4">
                                <div className="feature-icon bg-primary bg-opacity-10 text-primary p-3 rounded-circle me-3">
                                    📞
                                </div>
                                <div>
                                    <h5 className="text-white mb-1">Call Us</h5>
                                    <p className="text-white-50 mb-0">+1 (555) 123-4567</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-7" data-aos="fade-left">
                            <div className="card bg-dark border-secondary p-4 p-lg-5">
                                <h3 className="text-white mb-4">Send us a Message</h3>
                                <form>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <input type="text" className="form-control" placeholder="Your Name" />
                                        </div>
                                        <div className="col-md-6">
                                            <input type="email" className="form-control" placeholder="Your Email" />
                                        </div>
                                        <div className="col-12">
                                            <select className="form-select bg-dark text-white border-secondary rounded-pill p-3">
                                                <option defaultValue>Select Service Interest</option>
                                                <option>FDM Printing</option>
                                                <option>SLA Resin</option>
                                                <option>Metal Printing</option>
                                                <option>Design Services</option>
                                                <option>Other / General Inquiry</option>
                                            </select>
                                        </div>
                                        <div className="col-12">
                                            <textarea className="form-control" rows="5" placeholder="Project Details..." style={{ borderRadius: '20px' }}></textarea>
                                        </div>
                                        <div className="col-12 mt-4">
                                            <button className="btn btn-primary btn-lg w-100 rounded-pill btn-glow">Send Message</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Global Operations Section (Replaces Map) */}
            <section className="py-5">
                <div className="container py-5">
                    <div className="row g-4 mb-5 text-center" data-aos="fade-up">
                        <div className="col-lg-8 mx-auto">
                            <h2 className="fw-bold text-white mb-3">Global Operations</h2>
                            <p className="text-white-50">We ship worldwide and provide 24/7 support for all your manufacturing needs.</p>
                        </div>
                    </div>
                    <div className="row g-4 g-lg-5">
                        {[
                            { title: 'Global Shipping', desc: 'Express shipping to over 100+ countries with real-time tracking.', icon: '🌍' },
                            { title: '24/7 Support', desc: 'Our engineering team is available around the clock to assist you.', icon: '🎧' },
                            { title: 'Secure Handling', desc: 'NDA protection and secure file handling for all custom projects.', icon: '🔒' },
                        ].map((item, index) => (
                            <div className="col-md-4" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="card h-100 bg-dark border-secondary p-4 text-center group-hover-effect">
                                    <div className="icon-box mb-3 display-4 text-primary">{item.icon}</div>
                                    <h4 className="fw-bold text-white mb-2">{item.title}</h4>
                                    <p className="text-white-50 small mb-0">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-5 p-5 rounded-5 bg-gradient-to-r from-primary to-secondary text-center position-relative overflow-hidden" data-aos="zoom-in">
                        <div className="position-relative z-1">
                            <h3 className="fw-bold text-white mb-3">Ready to get started?</h3>
                            <p className="text-white-50 mb-4">Get a free quote for your project in under 24 hours.</p>
                            <Link to="/quote" className="btn btn-light rounded-pill px-5 fw-bold text-black btn-glow">Start Your Quote</Link>
                        </div>
                        <div className="hero-overlay-grid opacity-25"></div>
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

export default Contact;
