import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';

const Quote = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
        });
    }, []);

    const [fileName, setFileName] = useState("No file chosen");
    const [formData, setFormData] = useState({
        technology: 'FDM (Standard)',
        material: 'PLA (Black)',
        infill: '20% (Standard)',
        quantity: 1,
        fullName: '',
        email: '',
        address: '',
        paymentMethod: 'Credit Card',
        notes: ''
    });

    const [showReceipt, setShowReceipt] = useState(false);
    const [receiptDetails, setReceiptDetails] = useState(null);
    const [estimatedPrice, setEstimatedPrice] = useState(0);

    // Pricing Constants
    const PRICES = {
        technology: {
            'FDM (Standard)': 15,
            'SLA (Resin)': 35,
            'SLS (Nylon)': 45,
            'DMLS (Metal)': 95
        },
        material: {
            'PLA (Black)': 1.0,
            'PLA (White)': 1.0,
            'PETG (Grey)': 1.2,
            'ABS (Black)': 1.15,
            'Resin (Clear)': 1.4
        },
        infill: {
            '20% (Standard)': 1.0,
            '40% (Strong)': 1.25,
            '100% (Solid)': 1.6
        }
    };

    // Calculate Price on Form Change
    useEffect(() => {
        const baseRate = PRICES.technology[formData.technology] || 15;
        const matMultiplier = PRICES.material[formData.material] || 1.0;
        const infillMultiplier = PRICES.infill[formData.infill] || 1.0;
        const qty = parseInt(formData.quantity) || 1;

        const total = (baseRate * matMultiplier * infillMultiplier * qty).toFixed(2);
        setEstimatedPrice(total);
    }, [formData]);

    const handleFileChange = (e) => {
        if (e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        } else {
            setFileName("No file chosen");
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const isFormValid = fileName !== "No file chosen" && formData.fullName.trim() !== '' && formData.email.trim() !== '' && formData.address.trim() !== '';

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isFormValid) {
            // Generate simulated receipt details
            const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
            const date = new Date();
            date.setDate(date.getDate() + 7); // 7 days delivery
            const deliveryDate = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

            setReceiptDetails({
                orderId,
                deliveryDate,
                ...formData,
                price: estimatedPrice,
                fileName
            });
            setShowReceipt(true);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const handleBackHome = () => {
        window.location.href = '/';
    };

    return (
        <div className="quote-page">
            {/* NPC Receipt Modal */}
            {showReceipt && (
                <div className="receipt-overlay">
                    <div className="receipt-modal p-4 p-md-5" data-aos="zoom-in">
                        <div className="npc-container">
                            <div className="npc-body">🤖</div>
                        </div>
                        <div className="text-center mb-4">
                            <h2 className="text-primary fw-bold text-uppercase">Order Confirmed!</h2>
                            <p className="text-white-50">Thank you for your order, human.</p>
                        </div>

                        <div className="receipt-content text-white">
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-white-50">Order ID:</span>
                                <span className="fw-bold font-monospace text-primary">{receiptDetails.orderId}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-white-50">Date:</span>
                                <span>{new Date().toLocaleDateString()}</span>
                            </div>
                            <div className="receipt-line"></div>

                            <h5 className="text-white mb-3">Customer Details</h5>
                            <div className="d-flex justify-content-between mb-1">
                                <span className="text-white-50">Name:</span>
                                <span>{receiptDetails.fullName}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-1">
                                <span className="text-white-50">Email:</span>
                                <span>{receiptDetails.email}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-1">
                                <span className="text-white-50">Address:</span>
                                <span className="text-end" style={{ maxWidth: '200px' }}>{receiptDetails.address}</span>
                            </div>

                            <div className="receipt-line"></div>

                            <h5 className="text-white mb-3">Project Details</h5>
                            <div className="d-flex justify-content-between mb-1">
                                <span className="text-white-50">File:</span>
                                <span>{receiptDetails.fileName}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-1">
                                <span className="text-white-50">Tech:</span>
                                <span>{receiptDetails.technology}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-1">
                                <span className="text-white-50">Material:</span>
                                <span>{receiptDetails.material}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-1">
                                <span className="text-white-50">Qty:</span>
                                <span>{receiptDetails.quantity}</span>
                            </div>

                            <div className="receipt-line"></div>

                            <div className="d-flex justify-content-between mb-3 align-items-center">
                                <span className="text-white-50 h5 mb-0">Total Paid:</span>
                                <span className="text-primary display-6 fw-bold">${receiptDetails.price}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-white-50">Payment:</span>
                                <span className="text-success fw-bold">Verified ({receiptDetails.paymentMethod})</span>
                            </div>

                            <div className="alert alert-dark border-primary bg-opacity-10 text-center">
                                <small className="text-primary d-block mb-1 text-uppercase letter-spacing-2">Estimated Delivery</small>
                                <strong className="h5 mb-0 text-white">{receiptDetails.deliveryDate}</strong>
                            </div>
                        </div>

                        <div className="d-flex gap-3 mt-4 print-hide">
                            <button onClick={handlePrint} className="btn btn-outline-primary flex-grow-1 rounded-pill">🖨️ Print Receipt</button>
                            <button onClick={handleBackHome} className="btn btn-primary flex-grow-1 rounded-pill btn-glow">🏠 Home</button>
                        </div>
                    </div>
                </div>
            )}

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
                    <h1 className="display-4 fw-bold mb-3 glitch-text">Start Your Project</h1>
                    <p className="lead hero-subtitle">Instant quotes for basic parts. Engineer review for complex assemblies.</p>
                </div>
                <div className="hero-overlay-grid"></div>
                <div className="hero-glow"></div>
            </section>

            {/* Quote Form */}
            <section className="py-5 bg-darker">
                <div className="container py-5">
                    <div className="row justify-content-center">
                        <div className="col-lg-8" data-aos="zoom-in">
                            <div className="card bg-dark border-secondary p-4 p-md-5 box-shadow-3d">
                                <form onSubmit={handleSubmit}>
                                    <h4 className="text-white mb-4 border-bottom border-secondary pb-2">1. Upload Files <span className="text-danger">*</span></h4>
                                    <div className={`mb-4 text-center p-5 border border-dashed rounded-4 bg-black bg-opacity-25 transition-all ${fileName !== "No file chosen" ? 'border-primary' : 'border-secondary'}`}>
                                        <div className="display-4 mb-3 text-primary">📂</div>
                                        <h5 className="text-white mb-2">Drag & Drop your 3D files here</h5>
                                        <p className="text-white-50 small mb-3">Support: STL, OBJ, STEP, IGES (Max 50MB)</p>
                                        <input type="file" id="fileUpload" className="d-none" onChange={handleFileChange} />
                                        <label htmlFor="fileUpload" className="btn btn-outline-primary rounded-pill px-4">Browse Files</label>
                                        <p className={`mt-3 mb-0 ${fileName !== "No file chosen" ? 'text-primary' : 'text-white'}`}>{fileName}</p>
                                    </div>

                                    <h4 className="text-white mb-4 border-bottom border-secondary pb-2">2. Specifications</h4>
                                    <div className="row g-3 mb-4">
                                        <div className="col-md-6">
                                            <label className="form-label text-white-50">Technology</label>
                                            <select name="technology" className="form-select bg-black text-white border-secondary p-3" value={formData.technology} onChange={handleInputChange}>
                                                <option>FDM (Standard)</option>
                                                <option>SLA (Resin)</option>
                                                <option>SLS (Nylon)</option>
                                                <option>DMLS (Metal)</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label text-white-50">Material</label>
                                            <select name="material" className="form-select bg-black text-white border-secondary p-3" value={formData.material} onChange={handleInputChange}>
                                                <option>PLA (Black)</option>
                                                <option>PLA (White)</option>
                                                <option>PETG (Grey)</option>
                                                <option>ABS (Black)</option>
                                                <option>Resin (Clear)</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label text-white-50">Infill Density</label>
                                            <select name="infill" className="form-select bg-black text-white border-secondary p-3" value={formData.infill} onChange={handleInputChange}>
                                                <option>20% (Standard)</option>
                                                <option>40% (Strong)</option>
                                                <option>100% (Solid)</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label text-white-50">Quantity</label>
                                            <input name="quantity" type="number" className="form-control bg-black text-white border-secondary p-3" value={formData.quantity} onChange={handleInputChange} min="1" />
                                        </div>
                                    </div>

                                    <h4 className="text-white mb-4 border-bottom border-secondary pb-2">3. Payment & Contact</h4>
                                    <div className="row g-3 mb-5">
                                        <div className="col-12 mb-2">
                                            <label className="form-label text-white-50">Payment Method</label>
                                            <select name="paymentMethod" className="form-select bg-black text-white border-secondary p-3" value={formData.paymentMethod} onChange={handleInputChange}>
                                                <option>Credit Card (Stripe)</option>
                                                <option>PayPal</option>
                                                <option>Crypto (ETH/BTC)</option>
                                                <option>Cash on Delivery</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <input name="fullName" type="text" className="form-control bg-black text-white border-secondary p-3" placeholder="Full Name *" value={formData.fullName} onChange={handleInputChange} />
                                        </div>
                                        <div className="col-md-6">
                                            <input name="email" type="email" className="form-control bg-black text-white border-secondary p-3" placeholder="Email Address *" value={formData.email} onChange={handleInputChange} />
                                        </div>
                                        <div className="col-12">
                                            <input name="address" type="text" className="form-control bg-black text-white border-secondary p-3" placeholder="Shipping Address *" value={formData.address} onChange={handleInputChange} />
                                        </div>
                                        <div className="col-12">
                                            <textarea name="notes" className="form-control bg-black text-white border-secondary p-3" rows="3" placeholder="Additional Notes..." value={formData.notes} onChange={handleInputChange}></textarea>
                                        </div>
                                    </div>

                                    <div className="text-center">
                                        <div className="mb-4">
                                            <p className="text-white-50 mb-1">Estimated Total</p>
                                            <h2 className="display-4 text-primary fw-bold">${estimatedPrice}</h2>
                                        </div>

                                        <button
                                            type="submit"
                                            className={`btn btn-primary btn-lg w-100 rounded-pill btn-glow fw-bold py-3 ${!isFormValid ? 'disabled opacity-50' : ''}`}
                                            disabled={!isFormValid}
                                        >
                                            {isFormValid ? `Place Order & Pay` : 'Please Fill All Required Fields'}
                                        </button>
                                        <p className="text-white-50 small mt-3 mb-0">By clicking submit, you agree to our Terms & Privacy Policy.</p>
                                    </div>
                                </form>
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

export default Quote;
