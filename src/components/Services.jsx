import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';

const Services = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div className="services-page">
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
                                <Link className="nav-link active" to="/services">Services</Link>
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
            <section className="hero-section thunder-hero d-flex align-items-center justify-content-center text-center text-white" style={{ minHeight: '50vh' }}>
                <div className="bolt"></div>
                <div className="bolt"></div>
                <div className="container" data-aos="fade-up">
                    <h1 className="display-3 fw-bold mb-3 glitch-text">Our Services</h1>
                    <p className="lead hero-subtitle">Explore our wide range of 3D printing and manufacturing solutions.</p>
                </div>
                <div className="hero-overlay-grid"></div>
                <div className="hero-glow"></div>
            </section>

            {/* Detailed Services Grid */}
            <section className="py-5 bg-darker">
                <div className="container py-5">
                    <div className="row g-4 justify-content-center">
                        {[
                            { title: 'FDM Printing', desc: 'Ideal for rapid prototyping, functional parts, and large concepts. Materials include PLA, PETG, ABS, and TPU.', icon: '🖨️', features: ['Low Cost', 'Fast Production', 'Large Build Volume'] },
                            { title: 'SLA Resin', desc: 'High-resolution printing for smooth surface finishes, intricate details, and jewelry casting patterns.', icon: '🧪', features: ['High Detail', 'Smooth Finish', 'Translucent Options'] },
                            { title: 'SLS Nylon', desc: 'Industrial grade 3D printing without support structures. Perfect for complex geometries and end-use parts.', icon: '⚙️', features: ['Durable', 'No Supports', 'Functional Parts'] },
                            { title: 'Metal 3D Printing', desc: 'Direct Metal Laser Sintering (DMLS) for robust metal parts in Stainless Steel, Aluminum, and Titanium.', icon: '🔩', features: ['High Strength', 'Heat Resistant', 'Aerospace Grade'] },
                            { title: '3D Design & CAD', desc: 'Expert engineering team to turn your napkin sketches or 2D drawings into printable 3D CAD models.', icon: '✏️', features: ['Reverse Engineering', 'Product Design', 'File Optimization'] },
                            { title: 'Post-Processing', desc: 'Finishing services including sanding, painting, polishing, and assembly to make your parts market-ready.', icon: '🎨', features: ['Painting', 'Smoothing', 'Assembly'] },
                        ].map((service, index) => (
                            <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="card h-100 bg-dark text-white border-0 service-card box-shadow-3d">
                                    <div className="card-body p-4 p-lg-5">
                                        <div className="icon-box mb-4 display-4 text-primary">{service.icon}</div>
                                        <h3 className="card-title h4 fw-bold mb-3">{service.title}</h3>
                                        <p className="card-text text-white-50 mb-4">{service.desc}</p>
                                        <ul className="list-unstyled">
                                            {service.features.map((feature, i) => (
                                                <li key={i} className="mb-2 text-white-50 text-small">
                                                    <span className="text-secondary me-2">✔</span> {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="card-footer bg-transparent border-top border-secondary p-4">
                                        <Link to="/quote" className="btn btn-outline-light w-100 rounded-pill btn-sm">Order This Service</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Custom Order CTA */}
            <section className="py-5 bg-gradient-primary text-center">
                <div className="container py-4" data-aos="zoom-in">
                    <h2 className="fw-bold text-white mb-3">Have a Custom Project?</h2>
                    <p className="text-white-50 mb-4 lead">We specialize in complex, one-of-a-kind manufacturing challenges.</p>
                    <Link to="/contact" className="btn btn-light rounded-pill px-5 fw-bold text-dark">Contact Our Engineers</Link>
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

export default Services;
