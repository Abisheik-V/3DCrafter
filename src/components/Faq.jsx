import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';

const Faq = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    const faqData = [
        {
            question: "What 3D file formats do you accept?",
            answer: "We primarily accept STL and OBJ files. For engineering projects, we can also work with STEP and IGES formats. Please ensure your files are water-tight and exported in millimeters."
        },
        {
            question: "How long does shipping take?",
            answer: "Standard production time is 2-3 business days. Shipping depends on your location: Domestic (US) takes 3-5 days, while International shipping can take 7-14 days. Expedited options are available at checkout."
        },
        {
            question: "What materials do you offer?",
            answer: "We offer a wide range of materials including PLA, NETG, ABS for FDM printing; Standard, Tough, and Flexible Resins for SLA; and even Nylon (SLS) and Aluminum/Steel (DMLS) for industrial applications."
        },
        {
            question: "Do you offer design services?",
            answer: "Yes! If you don't have a 3D file, our team of engineers can help design your part from sketches or 2D drawings. Select 'Design Service' on the contact page to get started."
        },
        {
            question: "What is your return policy?",
            answer: "Due to the custom nature of 3D printing, we cannot accept returns for change of mind. However, if your part arrives broken or does not meet the specified tolerances, we will reprint it for free."
        },
        {
            question: "Can I pay with Crypto?",
            answer: "Absolutely. We embrace the future of finance. You can select 'Crypto (ETH/BTC)' at checkout to pay with your preferred cryptocurrency."
        }
    ];

    return (
        <div className="faq-page">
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
                    <h1 className="display-4 fw-bold mb-3 glitch-text">Help Center</h1>
                    <p className="lead hero-subtitle">Common questions about our technology and process.</p>
                </div>
                <div className="hero-overlay-grid"></div>
                <div className="hero-glow"></div>
            </section>

            {/* FAQ Content */}
            <section className="py-5 bg-darker">
                <div className="container py-5">
                    <div className="row justify-content-center">
                        <div className="col-lg-8" data-aos="fade-up">
                            <div className="accordion accordion-flush" id="accordionFaq">
                                {faqData.map((item, index) => (
                                    <div className="accordion-item bg-transparent mb-3 border border-secondary rounded-3 overflow-hidden box-shadow-3d" key={index}>
                                        <h2 className="accordion-header" id={`heading${index}`}>
                                            <button
                                                className="accordion-button collapsed bg-dark text-white fw-bold shadow-none"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target={`#collapse${index}`}
                                                aria-expanded="false"
                                                aria-controls={`collapse${index}`}
                                                style={{ fontSize: '1.1rem' }}
                                            >
                                                <span className="text-primary me-3">0{index + 1}.</span> {item.question}
                                            </button>
                                        </h2>
                                        <div id={`collapse${index}`} className="accordion-collapse collapse" aria-labelledby={`heading${index}`} data-bs-parent="#accordionFaq">
                                            <div className="accordion-body bg-black text-white-50 border-top border-secondary p-4">
                                                {item.answer}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="text-center mt-5" data-aos="fade-up" data-aos-delay="200">
                                <p className="text-white mb-3">Still have questions?</p>
                                <Link to="/contact" className="btn btn-outline-primary rounded-pill px-5">Contact Support</Link>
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

export default Faq;
