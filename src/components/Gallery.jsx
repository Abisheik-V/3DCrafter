import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';

const Gallery = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    const galleryItems = [
        { title: "Cyber Arm Prototype", category: "Cosplay", color: "border-primary" },
        { title: "V8 Engine Block (Scale)", category: "Engineering", color: "border-danger" },
        { title: "Architectural Model", category: "Miniature", color: "border-success" },
        { title: "Custom Drone Frame", category: "Functional", color: "border-warning" },
        { title: "Abstract Sculpture", category: "Art", color: "border-info" },
        { title: "Replacement Gear", category: "Repair", color: "border-secondary" },
    ];

    return (
        <div className="gallery-page">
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

            {/* Page Hero with 3D Object */}
            <section className="hero-section d-flex align-items-center justify-content-center text-center text-white overflow-hidden py-5" style={{ minHeight: '50vh', background: 'radial-gradient(circle at center, #1a1a2e 0%, #000 100%)' }}>
                <div className="hero-glow"></div>
                <div className="container position-relative z-1">
                    <div className="row align-items-center">
                        <div className="col-lg-6 mb-5 mb-lg-0">
                            <div className="cube-container" data-aos="zoom-in">
                                <div className="cube">
                                    <div className="face front">3D</div>
                                    <div className="face back">ART</div>
                                    <div className="face right">TECH</div>
                                    <div className="face left">MAKE</div>
                                    <div className="face top"></div>
                                    <div className="face bottom"></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 text-lg-start" data-aos="fade-left">
                            <h1 className="display-3 fw-black mb-3 glitch-text text-uppercase" style={{ fontSize: '4rem', lineHeight: '1' }}>
                                Project <br />
                                <span className="text-gradient-primary">Gallery</span>
                            </h1>
                            <p className="lead hero-subtitle ms-0">
                                A showcase of precision engineering and creative 3D printing.
                            </p>
                        </div>
                    </div>
                </div>
                {/* Floating Background Shapes */}
                <div className="floating-shape shape-1"></div>
                <div className="floating-shape shape-2"></div>
                <div className="floating-shape shape-3"></div>
            </section>

            {/* Gallery Grid */}
            <section className="py-5 bg-darker">
                <div className="container py-5">
                    <div className="row g-4">
                        {galleryItems.map((item, index) => (
                            <div className="col-md-4 col-sm-6" key={index} data-aos="flip-left" data-aos-delay={index * 100}>
                                <div className={`card bg-black h-100 border ${item.color} box-shadow-3d overflow-hidden`}>
                                    <div className="card-body p-0 d-flex flex-column" style={{ minHeight: '250px' }}>
                                        <div className="flex-grow-1 d-flex align-items-center justify-content-center bg-dark bg-opacity-50">
                                            <div className="text-white-50 display-1 opacity-25">📦</div>
                                        </div>
                                        <div className="p-4 border-top border-secondary">
                                            <h5 className="text-white mb-1">{item.title}</h5>
                                            <span className="badge bg-secondary bg-opacity-50 text-white-50 rounded-pill">{item.category}</span>
                                        </div>
                                    </div>
                                    {/* Hover Overlay Effect */}
                                    <div className="position-absolute top-0 start-0 w-100 h-100 bg-primary bg-opacity-10 opacity-0 hover-opacity-100 transition-all pointer-events-none"></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-5" data-aos="fade-up">
                        <p className="text-white-50 mb-4">Want to see your project here?</p>
                        <Link to="/quote" className="btn btn-primary btn-lg rounded-pill btn-glow">Start Your Project</Link>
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

export default Gallery;
