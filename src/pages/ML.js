import React from "react";
import { Link } from "react-router-dom"
import { useState, useEffect } from "react";



function ML() {

    const [loading, setLoading] = useState(false)
    useEffect(() => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
        }, 1500)



    }, [])

    return (

        <div>
            {/* <!--====== Start Preloader ======--> */}
            {
                loading ?
                    <div id="preloader">
                        <div id="loading-center">
                            <div id="object"></div>
                        </div>
                    </div>
                    :

                    <div>
                        {/* <!--====== End Preloader Before the div and colon(:) ======--> */}

                        {/* <!--====== Start Header ======--> */}
                        <header className="template-header absolute-header navbar-left sticky-header">
                            <div className="container">
                                <div className="header-inner">
                                    <div className="header-left">
                                        <div className="site-logo">
                                            <Link to="/Home">
                                                <img src="assets/img/logo.png" alt="Tilke" />
                                            </Link>
                                        </div>
                                        <nav className="nav-menu d-none d-xl-block">
                                            <ul className="primary-menu">
                                                <li>
                                                    <Link to="/Home" className="active">Home</Link>
                                                </li>
                                                <li>
                                                    <Link to="#">Services</Link>
                                                    <ul className="submenu">
                                                        <li><Link to="/Software">Software Development</Link></li>
                                                        <li><Link to="/Web_app">Web Application Development</Link></li>
                                                        <li><Link to="/Mobile_app">Mobile Application Development</Link></li>
                                                        <li><Link to="/AI">Artificial Intelligence (AI)</Link></li>
                                                        <li><Link to="/ML">Machine Learning (ML)</Link></li>
                                                        <li><Link to="/Digital">Digital Marketing</Link></li>
                                                    </ul>
                                                </li>
                                                <li>
                                                    <Link to="/Careers">Careers</Link>
                                                </li>
                                                <li>
                                                    <Link to="/About">About Us</Link>
                                                </li>
                                            </ul>
                                        </nav>
                                    </div>
                                    <div className="header-right">
                                        <ul className="header-extra">
                                            <li className="header-btns d-none d-sm-block">
                                                <Link to="/Contact" className="template-btn">
                                                    Contact Us
                                                    <i className="far fa-long-arrow-right"></i>
                                                </Link>
                                            </li>
                                            <li className="d-xl-none">
                                                <div className="navbar-toggler">
                                                    <span></span>
                                                    <span></span>
                                                    <span></span>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* <!-- Mobile Menu --> */}

                            <div className="slide-panel mobile-slide-panel">
                                <div className="panel-overlay"></div>
                                <div className="panel-inner">
                                    <div className="panel-logo">
                                        <img src="assets/img/logo.png" alt="" />
                                    </div>
                                    <nav className="mobile-menu">
                                        <ul className="primary-menu">
                                            <li>
                                                <Link to="/Home" className="active">Home</Link>
                                            </li>
                                            <li>
                                                <Link to="#">Services</Link>
                                                <ul className="submenu">
                                                    <li><Link to="/Software">Software Development</Link></li>
                                                    <li><Link to="/Web_app">Web Application Development</Link></li>
                                                    <li><Link to="/Mobile_app">Mobile Application Development</Link></li>
                                                    <li><Link to="/AI">Artificial Intelligence (AI)</Link></li>
                                                    <li><Link to="/ML">Machine Learning (ML)</Link></li>
                                                    <li><Link to="/Digital">Digital Marketing</Link></li>
                                                </ul>
                                            </li>
                                            <li>
                                                <Link to="/Careers">Careers</Link>
                                            </li>
                                            <li>
                                                <Link to="/About">About US</Link>
                                            </li>
                                        </ul>
                                    </nav>
                                    <Link to="#" className="panel-close">
                                        <i className="fal fa-times"></i>
                                    </Link>
                                </div>
                            </div>
                        </header>
                        {/* <!--====== End Header ======-->
        
            <!--====== Page Title Area Start ======--> */}
                        <section className="page-title-area">
                            <div className="container">
                                <div className="row align-items-center">
                                    <div className="col-md-6">
                                        <h2 className="page-title">Machine Learning</h2>
                                    </div>
                                    <div className="col-md-6">
                                        <ul className="breadcrumb-nav">
                                            <li><Link to="/Home">Home</Link></li>
                                            <li>ML</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Page Title Area End ======-->
        
            <!--====== Work Process Section Start ======--> */}
                        <section className="work-process-section  section-gap overflow-hidden">
                            <div className="container">
                                <div className="section-heading text-center mb-30">
                                    <h2 className="title">Working Process</h2>
                                    <span className="tagline">Best SEO Optimization Agency</span>
                                </div>
                                <div className="fancy-step-boxes">
                                    <div className="single-step-box wow fadeInUp" data-wow-delay="0.3s">
                                        <div className="step-box-inner">
                                            <div className="content">
                                                <div className="icon">
                                                    <i className="flaticon-support"></i>
                                                </div>
                                                <h5 className="title">Welcome To EroEdge</h5>
                                            </div>
                                            <span className="step-count">01</span>
                                        </div>
                                    </div>
                                    <div className="single-step-box wow fadeInUp" data-wow-delay="0.4s">
                                        <div className="step-box-inner">
                                            <div className="content">
                                                <div className="icon">
                                                    <i className="flaticon-target"></i>
                                                </div>
                                                <h5 className="title">Choose Your Services</h5>
                                            </div>
                                            <span className="step-count">02</span>
                                        </div>
                                    </div>
                                    <div className="single-step-box wow fadeInUp" data-wow-delay="0.5s">
                                        <div className="step-box-inner">
                                            <div className="content">
                                                <div className="icon">
                                                    <i className="flaticon-diagnostic"></i>
                                                </div>
                                                <h5 className="title">Your Project  Analysis</h5>
                                            </div>
                                            <span className="step-count">03</span>
                                        </div>
                                    </div>
                                    <div className="single-step-box wow fadeInUp" data-wow-delay="0.6s">
                                        <div className="step-box-inner">
                                            <div className="content">
                                                <div className="icon">
                                                    <i className="flaticon-badge"></i>
                                                </div>
                                                <h5 className="title">Get Final Results</h5>
                                            </div>
                                            <span className="step-count">04</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Work Process Section End ======-->
        
            <!--====== Feature Section Start ======--> */}
                        <section className="feature-section section-gap-bottom">
                            <div className="container">
                                <div className="row align-items-center justify-content-center">
                                    <div className="col-lg-6 col-md-10">
                                        <div className="feature-img text-lg-left text-center content-mb-md-50">
                                            <img src="assets/img/illustrations/feature-illustration-02.png" alt="feature-illustration-02" />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-10">
                                        <div className="feature-text-block content-l-spacing">
                                            <div className="section-heading mb-30">
                                                <h2 className="title">We’re Very Experience In Machine Learning</h2>
                                                <span className="tagline">Welcome to Ero Edge Technologies, where our Machine Learning Services pave the way for intelligent and data-driven solutions. Harness the power of ML to unlock new possibilities and propel your business into the era of predictive analytics.</span>
                                            </div>
                                            <div className="feature-lists">
                                                <div className="simple-icon-box icon-left mb-30">
                                                    <div className="icon">
                                                        <i className="flaticon-crop"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h4 className="title">Our Approach</h4>
                                                        <p>At Ero Edge, our Machine Learning approach is rooted in innovation and practical application. We blend advanced algorithms with domain expertise to create ML solutions that address complex challenges and deliver tangible results.</p>
                                                    </div>
                                                </div>
                                                <div className="simple-icon-box icon-left mb-30">
                                                    <div className="icon">
                                                        <i className="flaticon-crop"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h4 className="title">Technological Expertise</h4>
                                                        <p>Our ML specialists are well-versed in a variety of machine learning frameworks and technologies, ensuring that our solutions are not only cutting-edge but also tailored to the unique needs of your business.</p>
                                                    </div>
                                                </div>
                                                <div className="simple-icon-box icon-left mb-30">
                                                    <div className="icon">
                                                        <i className="flaticon-crop"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h4 className="title">Industries We Serve</h4>
                                                        <p>From healthcare and finance to e-commerce and beyond, our ML solutions have made a significant impact. We understand the specific challenges each industry faces and customize our ML services accordingly.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <Link to="#" className="template-btn mt-10">Start a Project <i className="far fa-long-arrow-right"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Feature Section End ======--> */}


                        {/* <!--====== Service Section Start ======--> */}
                        <section className="service-section section-gap">
                            <div className="container">
                                <div className="section-heading text-center mb-30">
                                    <h2 className="title">Services We Offer</h2>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/code.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h5 className="title">Predictive Analytics</h5>
                                                <p>Leverage historical data to make informed predictions and strategic decisions.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/mike.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Recommendation Systems</h4>
                                                <p>Enhance user experiences with personalized recommendations powered by ML.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/laptop.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Pattern Recognition</h4>
                                                <p>Uncover valuable insights through the identification of patterns in large datasets.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <br></br>
                            <div className="container">
                                <div className="section-heading text-center mb-30">
                                    <h2 className="title">Key Features</h2>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/code.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h5 className="title">Data-driven Decision Making</h5>
                                                <p>Empower your business with actionable insights derived from ML analysis.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/mike.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Scalability</h4>
                                                <p>ML solutions designed to grow with your data and adapt to changing business requirements.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/laptop.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Continuous Learning</h4>
                                                <p>Implement systems that evolve and improve over time through ongoing learning processes.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <br></br>
                            <div className="container">
                                <div className="section-heading text-center mb-30">
                                    <h2 className="title">Why Choose Ero Edge for ML Services</h2>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/code.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h5 className="title">Innovative Solutions</h5>
                                                <p>Stay ahead in a data-driven world with our innovative ML services.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/mike.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Proven Results</h4>
                                                <p>Explore our successful ML projects and see the transformative impact on businesses.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/laptop.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Collaborative Partnership</h4>
                                                <p>We work closely with clients to ensure our ML solutions align with their strategic goals.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Service Section End ======--> */}

                        {/* <!--====== Call To Action Start ======--> */}
                        <section className="call-to-action bg-color-secondary section-animate-icons">
                            <div className="container">
                                <div className="row align-items-center justify-content-center">
                                    <div className="col-lg-5 order-lg-last">
                                        <div className="cta-illustrations text-center text-lg-right content-mb-md-50">
                                            <img src="assets/img/cta-illustrations.png" alt="cta-illustrations" className="animate-float-bob-y" />
                                        </div>
                                    </div>
                                    <div className="col-lg-7 col-md-10">
                                        <div className="cta-content">
                                            <h2 className="title">Ready to Harness the Power of Machine Learning ?</h2>
                                            <p className="subtitle">Contact us today to discuss your ML requirements and discover how our expertise can bring predictive intelligence and strategic insights to your business.</p>
                                            <p className="cta-note">Get Every Single Updates</p>
                                            <Link to="#" className="template-btn">Let’s Talk SEO Expertise <i className="far fa-long-arrow-right"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* <!-- Animate Icons --> */}
                            <div className="animate-icons">
                                <img src="assets/img/shape/dots-circle.png" alt="Icon" className="dots-circle" />
                            </div>
                            <div className="cta-shape">
                                <img src="assets/img/shape/cta-shape.png" alt="Shape" />
                            </div>
                        </section>
                        {/* <!--====== Call To Action End ======-->
        
            <!--====== Template Footer Start ======--> */}
                        <footer className="template-footer">
                            <div className="container">
                                <div className="footer-widgets-area">
                                    <div className="row">
                                        <div className="col-lg-3 col-md-6 col-sm-12">
                                            <div className="widget contact-widget">
                                                <h4 className="widget-title">Contact Us</h4>
                                                <div className="contact-content">
                                                    <div className="phone-number">
                                                        <span>Phone Number</span>
                                                        <Link to="tel:+01234567899">
                                                            <i className="far fa-phone"></i>
                                                            +012 (345) 678 99
                                                        </Link>
                                                    </div>
                                                    <p>
                                                        55 Queensberry Street, North VIC <br /> 3051, Australia. <br />
                                                        <Link to="mailto:support@Tilkeinfo.com">support@Tilkeinfo.com</Link>
                                                    </p>
                                                    <img src="assets/img/logo.png" alt="Tilke" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-lg-3 col-md-6 col-sm-6">
                                            <div className="widget nav-widget pl-lg-4">
                                                <h4 className="widget-title">Quick Link</h4>
                                                <ul>
                                                    <li><Link to="/Software">Software Development</Link></li>
                                                    <li><Link to="/Web_app">Web Application Development</Link></li>
                                                    <li><Link to="/Mobile_app">Mobile Application Development</Link></li>
                                                    <li><Link to="/AI">Artificial Intelligence(AI)</Link></li>
                                                    <li><Link to="/ML">Machine Learning (ML)</Link></li>
                                                    <li><Link to="/Digital">Digital Marketing</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-2 col-md-6 col-sm-6">
                                            <div className="widget nav-widget">
                                                <h4 className="widget-title">Support</h4>
                                                <ul>
                                                    <li><Link to="/About">About Us</Link></li>
                                                    <li><Link to="#">Privacy & Policy</Link></li>
                                                    <li><Link to="/Careers">Need a Career?</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-sm-12">
                                            <div className="widget">
                                                <ul className="social-links">
                                                    <li><span>Follow</span></li>
                                                    <li><Link to="#"><i className="fab fa-facebook-square"></i></Link></li>
                                                    <li><Link to="#"><i className="fab fa-linkedin"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="copyright-box">
                                    Copyright @ 2023 All Right Reserve, Share By   <Link to="https://eroedgetechnologies.com/">EroEdge</Link>
                                </div>
                            </div>
                        </footer>
                        {/* <!--====== Template Footer End ======--> */}

                    </div>

            }
        </div>

    );
}

export default ML;