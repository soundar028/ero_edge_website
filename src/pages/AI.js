import React from "react";
import { Link } from "react-router-dom"
import { useState, useEffect } from "react";



function AI() {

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
                                        <h2 className="page-title">Artificial Intelligence</h2>
                                    </div>
                                    <div className="col-md-6">
                                        <ul className="breadcrumb-nav">
                                            <li><Link to="/Home">Home</Link></li>
                                            <li>AI</li>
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
                                                <h2 className="title">We’re Very Experience In AI</h2>
                                                <span className="tagline"> Unlock the potential of Artificial Intelligence with Ero Edge Technologies. Our AI Services are designed to revolutionize your business processes, bringing intelligence and efficiency to the forefront of your operations. </span>
                                            </div>
                                            <div className="feature-lists">
                                                <div className="simple-icon-box icon-left mb-30">
                                                    <div className="icon">
                                                        <i className="flaticon-crop"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h4 className="title">Our Approach</h4>
                                                        <p>At Ero Edge, we embrace a forward-thinking approach to AI, combining innovation with practical applications. From machine learning algorithms to natural language processing, we harness the power of AI to solve complex problems and drive transformative change.</p>
                                                    </div>
                                                </div>
                                                <div className="simple-icon-box icon-left mb-30">
                                                    <div className="icon">
                                                        <i className="flaticon-crop"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h4 className="title">Technological Expertise</h4>
                                                        <p>Our team of AI specialists is proficient in a range of AI technologies and frameworks, ensuring that our solutions are not just cutting-edge but also tailored to your specific needs.</p>
                                                    </div>
                                                </div>
                                                <div className="simple-icon-box icon-left mb-30">
                                                    <div className="icon">
                                                        <i className="flaticon-crop"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h4 className="title">Industries We Serve</h4>
                                                        <p>Our AI solutions have made a significant impact across industries, including healthcare, finance, retail, and more. We understand the unique challenges each sector faces and customize our AI services accordingly.</p>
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
                                                <h5 className="title">Machine Learning Solutions</h5>
                                                <p>Crafting intelligent systems that learn and adapt over time.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/mike.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Natural Language Processing</h4>
                                                <p>Enhancing communication between machines and humans.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/laptop.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Computer Vision</h4>
                                                <p>Enabling machines to interpret and understand visual information.</p>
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
                                                <h5 className="title">Data-driven Insights</h5>
                                                <p>Leverage the power of data to gain valuable insights and make informed decisions.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/mike.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Automation</h4>
                                                <p>Streamline processes and increase efficiency through AI-driven automation.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/laptop.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Personalization</h4>
                                                <p>Create personalized experiences for your users based on AI-driven predictions.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <br></br>
                            <div className="container">
                                <div className="section-heading text-center mb-30">
                                    <h2 className="title">Why Choose Ero Edge for AI Services</h2>
                                </div>
                                <div className="row justify-content-center">
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/code.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h5 className="title">Innovative Solutions</h5>
                                                <p>Stay at the forefront of technological advancements with our innovative AI services.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/mike.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Proven Expertise</h4>
                                                <p>Explore our successful AI projects and see the transformative results we've achieved.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                        <div className="iconic-box icon-left mt-30">
                                            <div className="icon">
                                                <img src="assets/img/icon/laptop.png" alt="Icon" />
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Collaborative Approach</h4>
                                                <p>We work closely with clients, ensuring that our AI solutions align with their business goals and objectives</p>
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
                                            <h2 className="title">Ready to Embrace the Future with AI ? </h2>
                                            <p className="subtitle">Contact us today to discuss your AI needs and discover how our expertise can elevate your business through the power of Artificial Intelligence.</p>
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

export default AI;