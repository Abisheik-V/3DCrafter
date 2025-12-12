import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';

const Process = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div className="process-page">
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
                                <Link className="nav-link active" to="/process">Process</Link>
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
                    <h1 className="display-3 fw-bold mb-3 glitch-text">How It Works</h1>
                    <p className="lead hero-subtitle">From digital file to physical reality: A transparent look at our workflow.</p>
                </div>
                <div className="hero-overlay-grid"></div>
                <div className="hero-glow"></div>
            </section>

            {/* Detailed Process Timeline */}
            <section className="py-5 bg-darker">
                <div className="container py-5">
                    <div className="row g-4 g-lg-5">
                        {[
                            { step: '01', title: 'File Upload & Analysis', desc: 'Securely upload your STL, OBJ, or CAD files. Our automated system instantly checks for printability issues like non-manifold geometry or thin walls.', icon: '📂' },
                            { step: '02', title: 'Material Selection', desc: 'Choose from over 50+ industrial-grade materials including PLA, ASA, Resin, Nylon, and Metals. Get instant advice on the best match for your application.', icon: '🧪' },
                            { step: '03', title: 'Engineer Review', desc: 'Before printing, a human application engineer reviews your file to ensure optimal orientation and support structure placement.', icon: '👨‍💻' },
                            { step: '04', title: '3D Printing', desc: 'Your part enters production on our fleet of industrial printers. We use precise layer heights (down to 0.05mm) for maximum detail.', icon: '🖨️' },
                            { step: '05', title: 'Post-Processing', desc: 'We remove supports, wash, cure, and sand your parts. Optional premium finishes like painting, vapour smoothing, or dyeing are applied.', icon: '✨' },
                            { step: '06', title: 'Quality Control', desc: 'Every part undergoes a rigorous dimensional check and visual inspection to ensure it meets our strict quality standards.', icon: '🔍' },
                            { step: '07', title: 'Express Delivery', desc: 'Your parts are securely packaged and shipped. We offer global shipping with tracking and express options for tight deadlines.', icon: '📦' },
                        ].map((item, index) => (
                            <div className="col-lg-6" key={index} data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}>
                                <div className="d-flex align-items-start p-4 border border-secondary rounded-4 h-100 bg-dark position-relative overflow-hidden group-hover-effect">
                                    <div className="step-number-large position-absolute top-0 end-0 opacity-10 display-1 fw-bold pe-3 text-white">
                                        {item.step}
                                    </div>
                                    <div className="feature-icon bg-primary bg-opacity-10 text-primary p-3 rounded-circle me-4 fs-3 flex-shrink-0 z-1">
                                        {item.icon}
                                    </div>
                                    <div className="position-relative z-1">
                                        <h3 className="h4 fw-bold text-white mb-2">{item.title}</h3>
                                        <p className="text-white-50 mb-0">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quality Guarantee */}
            <section className="py-5">
                <div className="container py-5">
                    <div className="row align-items-center bg-primary bg-opacity-10 border border-primary border-opacity-25 rounded-5 p-5" data-aos="zoom-in">
                        <div className="col-lg-8 mb-4 mb-lg-0">
                            <h2 className="fw-bold text-white mb-3">Our Quality Guarantee</h2>
                            <p className="lead text-white-50 mb-0">We stand behind every part we ship. If your parts don't meet our specifications or arrive damaged, we'll reprint them for free or offer a full refund.</p>
                        </div>
                        <div className="col-lg-4 text-lg-end">
                            <div className="badge bg-primary text-black fs-5 px-4 py-3 rounded-pill">100% Satisfaction</div>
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

export default Process;
