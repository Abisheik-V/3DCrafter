import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';

const Index = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div className="home-page">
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
                                <Link className="nav-link active" to="/">Home</Link>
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

            {/* Hero Section */}
            <section className="hero-section d-flex align-items-center text-white" id="home">
                <div className="container position-relative z-2">
                    <div className="row align-items-center">
                        <div className="col-lg-7 text-center text-lg-start mb-5 mb-lg-0" data-aos="fade-right">
                            <div className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-3 py-2 mb-4">
                                🚀 Future of Manufacturing
                            </div>
                            <h1 className="display-1 fw-black mb-4 glitch-text" style={{ fontSize: '4.5rem', fontWeight: '800' }}>
                                PRINT THE <br />
                                <span className="text-gradient-primary">IMPOSSIBLE</span>
                            </h1>
                            <p className="lead mb-5 hero-subtitle mx-auto mx-lg-0">
                                Transforming digital dreams into physical reality. High-precision 3D printing services for visionaries.
                            </p>
                            <div className="d-flex justify-content-center justify-content-lg-start gap-4">
                                <Link className="btn btn-xl btn-primary rounded-pill px-5 btn-glow-pulse" to="/quote">Start Creating</Link>
                                <Link className="btn btn-xl btn-outline-light rounded-pill px-5 btn-hover-slide" to="/gallery">
                                    <span>View Gallery</span>
                                </Link>
                            </div>

                            <div className="row mt-5 pt-4 border-top border-white border-opacity-10">
                                <div className="col-4">
                                    <h3 className="fw-bold mb-0 text-primary">50+</h3>
                                    <small className="text-white-50 text-uppercase ls-1">Materials</small>
                                </div>
                                <div className="col-4">
                                    <h3 className="fw-bold mb-0 text-primary">24h</h3>
                                    <small className="text-white-50 text-uppercase ls-1">Turnaround</small>
                                </div>
                                <div className="col-4">
                                    <h3 className="fw-bold mb-0 text-primary">100%</h3>
                                    <small className="text-white-50 text-uppercase ls-1">Precision</small>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5 position-relative" data-aos="zoom-in" data-aos-delay="200">
                            {/* 3D Animated Cube Element */}
                            <div className="cube-container">
                                <div className="cube">
                                    <div className="face front">3D</div>
                                    <div className="face back">STL</div>
                                    <div className="face right">OBJ</div>
                                    <div className="face left">CAD</div>
                                    <div className="face top"></div>
                                    <div className="face bottom"></div>
                                </div>
                            </div>
                            {/* Floating decorative elements */}
                            <div className="floating-shape shape-1"></div>
                            <div className="floating-shape shape-2"></div>
                            <div className="floating-shape shape-3"></div>
                        </div>
                    </div>
                </div>
                <div className="hero-overlay-grid"></div>
                <div className="hero-glow"></div>
            </section>

            {/* Services Section */}
            <section className="py-5 bg-darker" id="services">
                <div className="container py-5">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="display-5 fw-bold text-white mb-3">Our Services</h2>
                        <div className="divider mx-auto bg-primary"></div>
                        <p className="text-muted mt-3">Comprehensive solutions for all your 3D printing needs</p>
                    </div>
                    <div className="row g-4">
                        {[
                            { title: 'FDM Printing', desc: 'Cost-effective printing for rapid prototyping and large parts.', icon: '🖨️' },
                            { title: 'SLA Resin', desc: 'High-detail printing for intricate models and jewelry.', icon: '🧪' },
                            { title: '3D Design', desc: 'Professional CAD modeling to turn sketches into 3D files.', icon: '✏️' },
                        ].map((service, index) => (
                            <div className="col-md-4" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="card h-100 bg-dark text-white border-0 service-card">
                                    <div className="card-body text-center p-5">
                                        <div className="icon-box mb-4 display-4">{service.icon}</div>
                                        <h3 className="card-title h4 fw-bold mb-3">{service.title}</h3>
                                        <p className="card-text text-white-50">{service.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-5" id="process">
                <div className="container py-5">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="display-5 fw-bold text-white mb-3">How It Works</h2>
                        <div className="divider mx-auto bg-primary"></div>
                        <p className="text-muted mt-3">From digital file to physical object in 4 simple steps</p>
                    </div>
                    <div className="row g-4 text-center">
                        {[
                            { step: '01', title: 'Upload File', desc: 'Upload your STL or OBJ file to our secure platform.' },
                            { step: '02', title: 'Get Quote', desc: 'Instant pricing based on material and volume.' },
                            { step: '03', title: 'We Print', desc: 'Our experts handle the printing using top-tier machines.' },
                            { step: '04', title: 'Delivery', desc: 'Fast shipping to your doorstep with tracking.' },
                        ].map((item, index) => (
                            <div className="col-md-3" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="process-step position-relative">
                                    <div className="step-number display-1 fw-bold text-white-50 opacity-25">{item.step}</div>
                                    <h4 className="text-primary fw-bold mt-n4 position-relative">{item.title}</h4>
                                    <p className="text-white-50 mt-3">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-5 bg-darker" id="about">
                <div className="container py-5">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-5 mb-lg-0" data-aos="fade-right">
                            <img src="https://images.unsplash.com/photo-1705475025559-ad8efdedc74f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8M2QlMjBwcmludGVyfGVufDB8fDB8fHww" alt="3D Printer" className="img-fluid rounded-4 shadow-lg border border-secondary" />
                        </div>
                        <div className="col-lg-6 ps-lg-5" data-aos="fade-left">
                            <h2 className="display-5 fw-bold text-white mb-4">Why Choose <span className="text-primary">3DCrafter?</span></h2>
                            <p className="lead text-white-50 mb-4">We combine cutting-edge technology with artisanal attention to detail to ensure every print meets our rigorous quality standards.</p>

                            <div className="row g-4 mb-4">
                                <div className="col-6">
                                    <div className="d-flex align-items-center">
                                        <div className="feature-icon bg-primary bg-opacity-10 text-primary p-3 rounded-circle me-3">
                                            ⚡
                                        </div>
                                        <div>
                                            <h5 className="text-white mb-1">Fast Turnaround</h5>
                                            <small className="text-white-50">Prints ready in 24h</small>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="d-flex align-items-center">
                                        <div className="feature-icon bg-primary bg-opacity-10 text-primary p-3 rounded-circle me-3">
                                            💎
                                        </div>
                                        <div>
                                            <h5 className="text-white mb-1">High Precision</h5>
                                            <small className="text-white-50">Up to 0.05mm layer</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button className="btn btn-outline-light rounded-pill px-4">Learn More About Us</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-5 bg-gradient-primary text-center">
                <div className="container py-4" data-aos="zoom-in">
                    <h2 className="fw-bold text-white mb-3">Ready to Start Your Project?</h2>
                    <p className="text-white-50 mb-4 lead">Get your instant quote today and see the magic happen.</p>
                    <button className="btn btn-light rounded-pill px-5 fw-bold text-dark">Get Instant Quote</button>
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

export default Index;
