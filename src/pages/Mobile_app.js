import React from "react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";


function Mobile_app() {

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
                                                    <Link to="/Home">Home</Link>
                                                </li>
                                                <li>
                                                    <Link to="/#" className="active">Services</Link>
                                                    <ul className="submenu">
                                                    <li><Link to="/Software">Software Development</Link></li>
                                                    <li><Link to="/Web_app">Web Application Development</Link></li>
                                                    <li><Link to="/Mobile_app">Mobile Application Development</Link></li>
                                                    <li><Link to="/AI">Artificial Intelligence(AI)</Link></li>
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
                                                <Link to="#" className="template-btn">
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
                                                <Link to="/#" className="active">Services</Link>
                                                <ul className="submenu">
                                                <li><Link to="/Software">Software Development</Link></li>
                                                    <li><Link to="/Web_app">Web Application Development</Link></li>
                                                    <li><Link to="/Mobile_app">Mobile Application Development</Link></li>
                                                    <li><Link to="/AI">Artificial Intelligence(AI)</Link></li>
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
                                        <h2 className="page-title">Mobile Application Development</h2>
                                    </div>
                                    <div className="col-md-6">
                                        <ul className="breadcrumb-nav">
                                            <li><Link to="/Home">Home</Link></li>
                                            <li>Mobile Application Development</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Page Title Area End ======-->
        
            <!--====== Service Area Started ======--> */}
                        <section className="service-top-area section-gap">
                            <div className="container">
                                <div className="row align-items-center justify-content-center">
                                    <div className="col-lg-6 col-md-9 col-sm-10">
                                        <div className="service-illustration pr-lg-4 content-mb-md-50">
                                            <img src="assets/img/illustrations/service-illustration-2.png" alt="service-illustration-2" className="animate-float-bob-y" />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-10">
                                        <div className="service-top-content pl-xl-4">
                                            <div className="section-heading mb-50">
                                                <h2 className="title">We’re Very Experience In Mobile Application Development</h2>
                                                <span className="tagline">Embark on a journey of mobile innovation with Ero Edge Technologies. Our Mobile Application Development Services are designed to turn your app ideas into reality, creating engaging and user-friendly experiences that resonate with your audience.</span>
                                            </div>
                                            <ul className="icon-bordered-list">
                                                <li className="wow fadeInUp" data-wow-delay="0.3s">
                                                    <div className="icon">
                                                        <i className="fal fa-desktop-alt"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h5 className="title">Our Approach:</h5>
                                                        <p>At Ero Edge, we follow a comprehensive mobile app development approach, blending creativity, functionality, and cutting-edge technology. We collaborate closely with clients to understand their vision and deliver applications that stand out in the competitive mobile landscape.</p>
                                                    </div>
                                                </li>
                                                <li className="wow fadeInUp" data-wow-delay="0.4s">
                                                    <div className="icon">
                                                        <i className="fal fa-desktop-alt"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h5 className="title">Technological Expertise:</h5>
                                                        <p>Our team of developers is well-versed in the latest mobile technologies and frameworks, ensuring that your mobile app is not just current but positioned for future success.</p>
                                                    </div>
                                                </li>
                                                <li className="wow fadeInUp" data-wow-delay="0.5s">
                                                    <div className="icon">
                                                        <i className="fal fa-desktop-alt"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h5 className="title">Industries We Serve:</h5>
                                                        <p>From healthcare and finance to entertainment and e-commerce, our mobile applications have made an impact across diverse industries. We understand the unique demands of each sector and tailor our solutions accordingly.</p>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Service Area End ======-->
        
            <!--====== Process Section Start ======--> */}
                        <section className="process-section section-gap bg-color-primary-7 bg-cover-center" styles="background-image: url(assets/img/service-bg-2.jpg);">
                            <div className="container">
                                <div className="section-heading mb-50 text-center">
                                    <h2 className="title">Mobile Application Development</h2>
                                    <span className="tagline">Best Mobile Application Development Providers</span>
                                </div>
                                <div className="process-boxes">
                                    <div className="single-process-box wow fadeInUp" data-wow-delay="0.3s">
                                        <div className="row align-items-center justify-content-center">
                                            <div className="col-lg-6 col-sm-10">
                                                <div className="process-img">
                                                    <img src="assets/img/illustrations/process-1.png" alt="" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="process-content">
                                                <h2 className="title">
                                                    Services Offered:
                                                    </h2>
                                                    <p>
                                                       <b>IOS and Android Development</b>Expertise in crafting seamless applications for both major platforms.
                                                    </p>
                                                    <p>
                                                        <b>Cross-Platform Solutions: </b>Develop once, deploy everywhere with efficient cross-platform applications.
                                                    </p>
                                                    <p>
                                                        <b>Native App Development:</b>Tailored solutions that harness the full potential of each platform.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="single-process-box wow fadeInUp" data-wow-delay="0.3s">
                                        <div className="row align-items-center justify-content-center">
                                            <div className="col-lg-6 col-sm-10 order-lg-last">
                                                <div className="process-img">
                                                    <img src="assets/img/illustrations/process-2.png" alt="" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="process-content">
                                                <h2 className="title">
                                                    Key Features:
                                                    </h2>
                                                    <p>
                                                       <b>Intuitive User Interfaces:</b>User-friendly designs that enhance the overall user experience.
                                                    </p>
                                                    <p>
                                                       <b>Performance Optimization:</b>Mobile applications that run smoothly and efficiently on various devices.
                                                    </p>
                                                    <p>
                                                       <b>Scalability:</b>Grow your user base without compromising performance or user satisfaction.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="single-process-box wow fadeInUp" data-wow-delay="0.3s">
                                        <div className="row align-items-center justify-content-center">
                                            <div className="col-lg-6 col-sm-10">
                                                <div className="process-img">
                                                    <img src="assets/img/illustrations/process-3.png" alt="" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="process-content">
                                                    <h2 className="title">
                                                    Why Choose Ero Edge for Mobile Application Development:
                                                    </h2>
                                                    <p>
                                                        <b>Innovative Design:</b>Creative and eye-catching app designs that set your application apart.
                                                    </p>
                                                    <p>
                                                        <b>Timely Delivery:</b>We value your time and ensure that your mobile app is delivered within the agreed-upon timeframe.
                                                    </p>
                                                    <p>
                                                        <b>Client-Centric Approach:</b>Your goals and vision guide our development process, ensuring your complete satisfaction.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* <div className="single-process-box wow fadeInUp" data-wow-delay="0.3s">
                                        <div className="row align-items-center justify-content-center">
                                            <div className="col-lg-6 col-sm-10 order-lg-last">
                                                <div className="process-img">
                                                    <img src="assets/img/illustrations/process-3.png" alt="" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="process-content">
                                                    <h2 className="title">
                                                    Ready to Transform Your Ideas into Reality? 
                                                    </h2>
                                                    <p>
                                                    Contact us today to discuss your software development needs and embark on a journey to digital excellence.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div> */}
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Process Section End ======-->
        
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
                                            <h2 className="title">Ready to Transform Your Mobile Presence ?</h2>
                                            <p className="subtitle">Contact us today to discuss your mobile application development needs and discover how our expertise can propel your app to success in the mobile market.</p>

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
                                                    <li><Link to="#">About Us</Link></li>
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
                                    Copyright @ 2023 All Right Reserve, Share By  <Link to="https://eroedgetechnologies.com/">EroEdge</Link>
                                </div>
                            </div>
                        </footer>
                        {/* <!--====== Template Footer End ======--> */}

                    </div>

            }
        </div>
    );
}

export default Mobile_app;