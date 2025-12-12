import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';

const About = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    return (
        <div className="about-page">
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
                                <Link className="nav-link active" to="/about">About</Link>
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
                    <h1 className="display-3 fw-bold mb-3 glitch-text">Our Story</h1>
                    <p className="lead hero-subtitle">Passionate makers, engineers, and dreamers building the future layer by layer.</p>
                </div>
                <div className="hero-overlay-grid"></div>
                <div className="hero-glow"></div>
            </section>

            {/* Mission & Vision */}
            <section className="py-5 bg-darker">
                <div className="container py-5">
                    <div className="row align-items-center g-4 g-lg-5">
                        <div className="col-lg-6" data-aos="fade-right">
                            <h2 className="display-5 fw-bold text-white mb-4">We are <span className="text-primary">3DCrafter</span></h2>
                            <p className="lead text-white-50 mb-4">Founded in 2020, we started with a single printer in a garage and a vision to democratize manufacturing.</p>
                            <p className="text-white-50 mb-4">
                                Today, we operate a state-of-the-art facility serving clients ranging from hobbyists to aerospace engineers. Our mission is simple: to provide accessible, high-quality, and rapid manufacturing solutions that empower creators to bring their ideas to life without the barriers of traditional tooling.
                            </p>
                            <div className="row g-4 mt-3">
                                <div className="col-sm-6">
                                    <h3 className="fw-bold text-primary display-4 mb-0 timer" data-to="5000">5k+</h3>
                                    <small className="text-white text-uppercase ls-1">Projects Delivered</small>
                                </div>
                                <div className="col-sm-6">
                                    <h3 className="fw-bold text-primary display-4 mb-0 timer" data-to="1200">98%</h3>
                                    <small className="text-white text-uppercase ls-1">Client Satisfaction</small>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6" data-aos="fade-left">
                            <div className="position-relative">
                                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Our Lab" className="img-fluid rounded-4 shadow-lg border border-secondary" />
                                <div className="floating-shape shape-1" style={{ top: '-20px', right: '-20px' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-5">
                <div className="container py-5">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="display-5 fw-bold text-white mb-3">Core Values</h2>
                        <div className="divider mx-auto bg-primary"></div>
                    </div>
                    <div className="row g-4">
                        {[
                            { title: 'Quality First', desc: 'We never compromise on the structural integrity or finish of a part.', icon: '⭐' },
                            { title: 'Innovation', desc: 'We constantly test new materials and technologies to stay ahead.', icon: '💡' },
                            { title: 'Transparency', desc: 'No hidden fees. Honest lead times. Open communication.', icon: '🤝' },
                        ].map((item, index) => (
                            <div className="col-md-4" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="card h-100 bg-dark text-white border-0 service-card text-center p-4">
                                    <div className="icon-box mb-3 display-4">{item.icon}</div>
                                    <h4 className="fw-bold mb-3">{item.title}</h4>
                                    <p className="text-white-50">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team (Optional placeholder for now) */}
            <section className="py-5 bg-darker">
                <div className="container py-5">
                    <div className="text-center mb-5" data-aos="fade-up">
                        <h2 className="display-5 fw-bold text-white mb-3">Meet The Team</h2>
                        <p className="text-muted">The experts behind the machines.</p>
                    </div>
                    <div className="row g-4 justify-content-center">
                        {[
                            { name: 'Alex Maker', role: 'Lead Engineer', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
                            { name: 'Sarah Design', role: '3D Modeler', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
                            { name: 'Mike Print', role: 'Production Mgr', img: 'https://randomuser.me/api/portraits/men/86.jpg' }
                        ].map((member, i) => (
                            <div className="col-lg-3 col-md-6" key={i} data-aos="zoom-in" data-aos-delay={i * 100}>
                                <div className="card bg-black border-secondary text-center">
                                    <div className="card-body p-4">
                                        <img src={member.img} alt={member.name} className="rounded-circle mb-3 border border-primary p-1" width="100" height="100" />
                                        <h5 className="fw-bold text-white">{member.name}</h5>
                                        <small className="text-primary">{member.role}</small>
                                    </div>
                                </div>
                            </div>
                        ))}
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

export default About;
