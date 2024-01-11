import React from "react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";


function Contact() {

    const [loading, setLoading] = useState(false)
    useEffect(() => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
        }, 3000)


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
                        {/* <!--====== End Preloader Before the div and colon(:) ======-->
        
            <!--====== Start Header ======--> */}
                        <header className="template-header absolute-header navbar-left header-gradient-bg sticky-header">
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
                                                    <Link to="/Home">Home</Link>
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
                                                <Link to="/Home">Home</Link>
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
                                        <h2 className="page-title">Contact Us</h2>
                                    </div>
                                    <div className="col-md-6">
                                        <ul className="breadcrumb-nav">
                                            <li><Link to="/Home">Home</Link></li>
                                            <li>Contact Us</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Page Title Area End ======-->
        
            <!--====== Contact Info Start ======--> */}
                        <section className="contact-info-section section-gap">
                            <div className="container">
                                <div className="row justify-content-lg-between justify-content-center">
                                    <div className="col-xl-5 col-lg-6 col-md-10">
                                        <div className="section-heading mb-30">
                                            <h2 className="title">Ready To Get Popular Marketing Service</h2>
                                            <span className="tagline">Best SEO Optimization Agency</span>
                                        </div>
                                        <div className="contact-info-box wow fadeInUp">
                                            <div className="single-contact-info">
                                                <div className="icon">
                                                    <i className="fal fa-map-marker-alt"></i>
                                                </div>
                                                <div className="content">
                                                    <h4 className="info-title">Address</h4>
                                                    <p>7895 Piermont, Albuquerque, <br /> NM 198866, USA</p>
                                                </div>
                                            </div>
                                            <div className="single-contact-info">
                                                <div className="icon">
                                                    <i className="fal fa-envelope-open"></i>
                                                </div>
                                                <div className="content">
                                                    <h4 className="info-title">Email Us</h4>
                                                    <p>support@gmail.com <br /> www.infomar.net</p>
                                                </div>
                                            </div>
                                            <div className="single-contact-info">
                                                <div className="icon">
                                                    <i className="fal fa-phone"></i>
                                                </div>
                                                <div className="content">
                                                    <h4 className="info-title">Phone</h4>
                                                    <p>+012 (345) 678 99 <br /> +12345678</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-9">
                                        <div className="contact-img text-lg-right text-center content-mt-md-50">
                                            <img src="assets/img/illustrations/about-illustration.png" alt="about-illustration" className="animate-float-bob-y" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Contact Info End ======-->
        
            <!--====== Contact Maps Start ======--> */}
                        <section className="contact-map-area overflow-hidden">
                            <div className="contact-map">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d162839.89482870552!2d-73.94144927060226!3d40.678878939453796!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sbd!4v1630508446475!5m2!1sen!2sbd" loading="lazy"></iframe>
                            </div>
                        </section>
                        {/* <!--====== Contact Maps End ======-->
        
            <!--====== Contact Form Start ======--> */}
                        <section className="contact-from-area section-gap">
                            <div className="container">
                                <div className="contact-from">
                                    <div className="section-heading text-center mb-60">
                                        <h2 className="title">Send Us Message</h2>
                                        <span className="tagline">Best Digital Agency Solutions</span>
                                    </div>
                                    <form action="#">
                                        <div className="row">
                                            <div className="col-md-4 col-sm-6">
                                                <div className="input-field">
                                                    <input type="text" placeholder="Your Full Name" />
                                                </div>
                                            </div>
                                            <div className="col-md-4 col-sm-6">
                                                <div className="input-field">
                                                    <input type="text" placeholder="Phone Number" />
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="input-field">
                                                    <input type="email" placeholder="Email Address" />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="input-field">
                                                    <input type="text" placeholder="Website" />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="input-field">
                                                    <input type="text" placeholder="Subject" />
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="input-field">
                                                    <textarea placeholder="Message"></textarea>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <button className="template-btn w-100">Send Message</button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Contact Form End ======-->
        
            <!--====== Call To Action Start ======--> */}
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
                                            <h2 className="title">Ready To Get Our Professional SEO Service Solutions ? </h2>
                                            <p className="subtitle">25 Years Of Experience We Provide SEO Services</p>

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
                                                        <li><Link to="/AI">Artificial Intelligence (AI)</Link></li>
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
                                                    <li><Link to="#">Need a Career?</Link></li>
                                                    <li><Link to="#">Online Support</Link></li>
                                                    <li><Link to="/Faq">Faqs</Link></li>
                                                    <li><Link to="#">Team Member</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-lg-4 col-md-6 col-sm-12">
                                            <div className="widget newsletters-widget pl-xl-4">
                                                <h4 className="widget-title">Newsletters</h4>
                                                <p>
                                                    Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt
                                                </p>
                                                <div className="newsletter-form">
                                                    <form action="#">
                                                        <input type="email" placeholder="Email Address" />
                                                        <button type="submit">Sign Up <i className="far fa-long-arrow-right"></i></button>
                                                    </form>
                                                </div>
                                                <ul className="social-links">
                                                    <li><span>Follow</span></li>
                                                    <li><Link to="#"><i className="fab fa-facebook-square"></i></Link></li>
                                                    <li><Link to="#"><i className="fab fa-twitter-square"></i></Link></li>
                                                    <li><Link to="#"><i className="fab fa-behance-square"></i></Link></li>
                                                    <li><Link to="#"><i className="fab fa-linkedin"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="copyright-box">
                                    Copyright @ 2023 All Right Reserve, Share By <Link to="https://eroedgetechnologies.com/">EroEdge</Link>
                                </div>
                            </div>
                        </footer>
                        {/* <!--====== Template Footer End ======--> */}

                    </div>

            }
        </div>

    );
}

export default Contact;