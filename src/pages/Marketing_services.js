import React from "react";
import { Link } from "react-router-dom";



function Marketing_services() {
    return (

        <div>
            {/* <!--====== Start Preloader ======--> */}
            {/* <div id="preloader">
                <div id="loading-center">
                    <div id="object"></div>
                </div>
            </div> */}
            {/* <!--====== End Preloader ======-->

    <!--====== Start Header ======--> */}
            <header className="template-header absolute-header navbar-left sticky-header">
                <div className="topbar">
                    <p>Let's make something great together.</p>
                </div>
                <div className="container">
                    <div className="header-inner">
                        <div className="header-left">
                            <div className="site-logo">
                                <Link to="/Index">
                                    <img src="assets/img/logo.png" alt="Tilke" />
                                </Link>
                            </div>
                            <nav className="nav-menu d-none d-xl-block">
                                <ul className="primary-menu">
                                    <li>
                                        <Link to="/Index">Home</Link>
                                        <ul className="submenu">
                                            <li><Link to="/Index">SEO Agency</Link></li>
                                            <li><Link to="/Index_2">Digital Agency</Link></li>
                                            <li><Link to="/Index_3">Marketing Agency</Link></li>
                                            <li><Link to="/Index_4">Digital Agency Dark</Link></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link to="/Marketing_services" className="active">Services</Link>
                                        <ul className="submenu">
                                            <li><Link to="/Marketing_services">Marketing Services</Link></li>
                                            <li><Link to="/Agency_services">Agency Services</Link></li>
                                            <li><Link to="/Service_details">Services Details</Link></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link to="/Portfolio">Works</Link>
                                        <ul className="submenu">
                                            <li><Link to="/Portfolio">Works One</Link></li>
                                            <li><Link to="/Portfolio_2">Works Two</Link></li>
                                            <li><Link to="/Portfolio_details">Works Details</Link></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link to="/Blog_standard">Blog</Link>
                                        <ul className="submenu">
                                            <li><Link to="/Blog_standard">Blog Standard</Link></li>
                                            <li><Link to="/Blog_details">Blog Details</Link></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link to="#">Pages</Link>
                                        <ul className="submenu">
                                            <li><Link to="/About">About Us</Link></li>
                                            <li><Link to="/Contact">Contact</Link></li>
                                            <li><Link to="/Pricing">Pricing</Link></li>
                                            <li><Link to="/Faq">Faq</Link></li>
                                            <li><Link to="/Team">Our Team</Link></li>
                                            <li><Link to="/Team_details">Team Details</Link></li>
                                            <li><Link to="/Shop">Shop</Link></li>
                                            <li><Link to="/Shop_details">Shop Details</Link></li>
                                        </ul>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                        <div className="header-right">
                            <ul className="header-extra">
                                <li className="header-btns d-none d-sm-block">
                                    <Link to="#" className="template-btn">
                                        Let’s Talk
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
                                    <Link to="/Index">Home</Link>
                                    <ul className="submenu">
                                        <li><Link to="/Index">SEO Agency</Link></li>
                                        <li><Link to="/Index_2">Digital Agency</Link></li>
                                        <li><Link to="/Index_3">Marketing Agency</Link></li>
                                        <li><Link to="/Index_4">Digital Agency Dark</Link></li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="/Marketing_services" className="active">Services</Link>
                                    <ul className="submenu">
                                        <li><Link to="/Marketing_services">Marketing Services</Link></li>
                                        <li><Link to="/Agency_services">Agency Services</Link></li>
                                        <li><Link to="/Service_details">Services Details</Link></li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="/portfolio">Works</Link>
                                    <ul className="submenu">
                                        <li><Link to="/Portfolio">Works One</Link></li>
                                        <li><Link to="/Portfolio_2">Works Two</Link></li>
                                        <li><Link to="/Portfolio_details">Works Details</Link></li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="/Blog_standard">Blog</Link>
                                    <ul className="submenu">
                                        <li><Link to="/Blog_standard">Blog Standard</Link></li>
                                        <li><Link to="/Blog_details">Blog Details</Link></li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="#">Pages</Link>
                                    <ul className="submenu">
                                        <li><Link to="/About">About Us</Link></li>
                                        <li><Link to="/Contact">Contact</Link></li>
                                        <li><Link to="/Pricing">Pricing</Link></li>
                                        <li><Link to="/Faq">Faq</Link></li>
                                        <li><Link to="/Team">Our Team</Link></li>
                                        <li><Link to="/Team_details">Team Details</Link></li>
                                        <li><Link to="/Shop">Shop</Link></li>
                                        <li><Link to="/Shop_details">Shop Details</Link></li>
                                    </ul>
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
                            <h2 className="page-title">Marketing Services</h2>
                        </div>
                        <div className="col-md-6">
                            <ul className="breadcrumb-nav">
                                <li><Link to="/Index">Home</Link></li>
                                <li>Services</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Page Title Area End ======-->

    <!--====== About Area Start ======--> */}
            <section className="about-section section-gap overflow-hidden">
                <div className="custom-container-fluid">
                    <div className="row align-items-center justify-content-xl-start justify-content-center">
                        <div className="col-xl-4 col-lg-8 col-sm-10">
                            <div className="about-contant content-mb-lg-80">
                                <div className="section-heading mb-20">
                                    <h2 className="title">Improve Your Business By Digital Solutions</h2>
                                    <span className="tagline">Best Digital Agency Solutions</span>
                                </div>
                                <p>
                                    Sed perspiciatis unde omnis iste natus error sit voluptatem santium doloremque laudantium, totam rem aperiam, eaque ipsa quae abilloe inventore veritatis et quasi architecto beatae vitae dicta sunt explibo. enim ipsam voluptatem quia voluptas sit aspernatur
                                </p>
                                <ul className="circle-list mb-40 mt-30 wow fadeInUp">
                                    <li>Professional Agency</li>
                                    <li>Best Solutions Provider</li>
                                    <li>Web & Design Solutions</li>
                                </ul>
                                <Link to="#" className="template-btn bordered-btn">Start  a Project <i className="fas fa-long-arrow-right"></i></Link>
                            </div>
                        </div>
                        <div className="col-xl-6 offset-xl-1 col-lg-10 col-md-10">
                            <div className="fancy-image-gallery-two">
                                <div className="row align-items-center">
                                    <div className="col-sm-6 wow fadeInUp">
                                        <img className="mb-30" src="assets/img/fancy-gallery/05.jpg" alt="fancy-gallery-05" />
                                    </div>
                                    <div className="col-sm-6 wow fadeInUp">
                                        <img className="mb-30" src="assets/img/fancy-gallery/06.jpg" alt="fancy-gallery-06" />
                                        <img className="mb-30" src="assets/img/fancy-gallery/07.jpg" alt="fancy-gallery-07" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== About Area End ======-->

    <!--====== Service Section Start ======--> */}
            <section className="service-section section-gap bg-color-primary-7 bg-cover-center" styles="background-image: url(assets/img/service-bg.jpg);">
                <div className="container">
                    <div className="section-heading mb-30 text-center">
                        <h2 className="title">Services We Provide</h2>
                        <span className="tagline">Best Digital Agency Solutions</span>
                    </div>
                    <div className="row service-boxes justify-content-center">
                        <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.1s">
                            <div className="fancy-iconic-box mt-30">
                                <div className="icon">
                                    <i className="flaticon-seo-2"></i>
                                </div>
                                <h4 className="title"><Link to="/Service_details">SEO Optimiz</Link></h4>
                                <p>Quis autem reprehenderit quiinea volup tate</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.2s">
                            <div className="fancy-iconic-box mt-30">
                                <div className="icon">
                                    <i className="flaticon-email"></i>
                                </div>
                                <h4 className="title"><Link to="/Service_details">Email Marketing</Link></h4>
                                <p>Quis autem reprehenderit quiinea volup tate</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.3s">
                            <div className="fancy-iconic-box mt-30">
                                <div className="icon">
                                    <i className="flaticon-analysis"></i>
                                </div>
                                <h4 className="title"><Link to="/Service_details">Data Analysis</Link></h4>
                                <p>Quis autem reprehenderit quiinea volup tate</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.4s">
                            <div className="fancy-iconic-box mt-30">
                                <div className="icon">
                                    <i className="flaticon-seo"></i>
                                </div>
                                <h4 className="title"><Link to="/Service_details">Optimization</Link></h4>
                                <p>Quis autem reprehenderit quiinea volup tate</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.5s">
                            <div className="fancy-iconic-box mt-30">
                                <div className="icon">
                                    <i className="flaticon-click"></i>
                                </div>
                                <h4 className="title"><Link to="/Service_details">Pay-par Click</Link></h4>
                                <p>Quis autem reprehenderit quiinea volup tate</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.6s">
                            <div className="fancy-iconic-box mt-30">
                                <div className="icon">
                                    <i className="flaticon-subscription"></i>
                                </div>
                                <h4 className="title"><Link to="/Service_details">Content Writting</Link></h4>
                                <p>Quis autem reprehenderit quiinea volup tate</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.7s">
                            <div className="fancy-iconic-box mt-30">
                                <div className="icon">
                                    <i className="flaticon-startup"></i>
                                </div>
                                <h4 className="title"><Link to="/Service_details">Marketing</Link></h4>
                                <p>Quis autem reprehenderit quiinea volup tate</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.8s">
                            <div className="fancy-iconic-box mt-30">
                                <div className="icon">
                                    <i className="flaticon-analytics"></i>
                                </div>
                                <h4 className="title"><Link to="/Service_details">Development</Link></h4>
                                <p>Quis autem reprehenderit quiinea volup tate</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Service Section End ======--> */}

            <div className="section-blob-bg-three">
                {/* <!--====== Skills Section Start ======--> */}
                <section className="skill-section section-gap">
                    <div className="container">
                        <div className="row align-items-center justify-content-center">
                            <div className="col-lg-6 col-md-9">
                                <div className="skill-image text-lg-left text-center content-mb-md-50">
                                    <img src="assets/img/skill-image-2.jpg" alt="skill-2" className="animate-float-bob-y" />
                                </div>
                            </div>
                            <div className="col-lg-6 col-sm-10">
                                <div className="skill-content content-r-spacing">
                                    <div className="section-heading mb-20">
                                        <h2 className="title">We’re Very Experience In Digital marketing</h2>
                                        <span className="tagline">Best Digital Agency Solutions</span>
                                    </div>
                                    <p>
                                        Neque porro quisquam est, qui dolorem ipsum quia dolor amet consectetur adipisci velitsed quia non numquam eius modi tempra labore et dolore magnam aliquam quaerat voluptatem
                                    </p>

                                    <div className="skill-progress-bars">
                                        <div className="progress-bar-item mt-35">
                                            <div className="progress-bar-top">
                                                <h5 className="title">Busines Consulting</h5>
                                                <span className="counter">85%</span>
                                            </div>

                                            <div className="progress-line" data-percentage="85">
                                                <div className="line"></div>
                                            </div>
                                        </div>
                                        <div className="progress-bar-item mt-35">
                                            <div className="progress-bar-top">
                                                <h5 className="title">Digital Marketing</h5>
                                                <span className="counter">65%</span>
                                            </div>

                                            <div className="progress-line" data-percentage="65">
                                                <div className="line"></div>
                                            </div>
                                        </div>
                                        <div className="progress-bar-item mt-35">
                                            <div className="progress-bar-top">
                                                <h5 className="title">Financial Investment</h5>
                                                <span className="counter">79%</span>
                                            </div>

                                            <div className="progress-line" data-percentage="79">
                                                <div className="line"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <!--====== Skills Section End ======-->

        <!--====== Pricing Sectioin Start ======--> */}
                <section className="pricing-section pricing-section-line section-gap-bottom">
                    <div className="container">
                        <div className="section-heading text-center mb-50">
                            <h2 className="title">Best Pricing For Business</h2>
                            <span className="tagline">Best SEO Optimization Agency</span>
                        </div>
                        <div className="row align-items-center justify-content-center">
                            <div className="col-lg-4 col-md-6 col-sm-10">
                                <div className="pricing-table mt-30">
                                    <h4 className="plan-name">Basic Plan</h4>
                                    <p>
                                        Amet consectetu adipiscing elit sedie eiusmod tempor incidie labore
                                    </p>
                                    <div className="plan-price">
                                        <span className="currency">$</span>
                                        <span className="price">29.57</span>
                                    </div>
                                    <Link to="#" className="template-btn bordered-btn">
                                        Choose Package <i className="far fa-long-arrow-right"></i>
                                    </Link>
                                    <p>
                                        Quis autem vel eumcur reprehenderit ea voluptate velit esse quam
                                    </p>
                                    <ul className="feature-list">
                                        <li><i className="far fa-check"></i> 15 Days Money Back Guarantee</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-10">
                                <div className="pricing-table featured-plan mt-30">
                                    <h4 className="plan-name">Standard Plan</h4>
                                    <p>
                                        Amet consectetu adipiscing elit sedie eiusmod tempor incidie labore
                                    </p>
                                    <div className="plan-price">
                                        <span className="currency">$</span>
                                        <span className="price">49.86</span>
                                    </div>
                                    <Link to="#" className="template-btn bordered-btn">
                                        Choose Package <i className="far fa-long-arrow-right"></i>
                                    </Link>
                                    <p>
                                        Quis autem vel eumcur reprehenderit ea voluptate velit esse quam
                                    </p>
                                    <ul className="feature-list">
                                        <li><i className="far fa-check"></i> 15 Days Money Back Guarantee</li>
                                        <li className="disabled"><i className="far fa-check"></i> 6 Months Support & Update</li>
                                    </ul>

                                    <span className="featured-label">
                                        Popular
                                    </span>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-10">
                                <div className="pricing-table mt-30">
                                    <h4 className="plan-name">Premium Plan</h4>
                                    <p>
                                        Amet consectetu adipiscing elit sedie eiusmod tempor incidie labore
                                    </p>
                                    <div className="plan-price">
                                        <span className="currency">$</span>
                                        <span className="price">99.57</span>
                                    </div>
                                    <Link to="#" className="template-btn bordered-btn">
                                        Choose Package <i className="far fa-long-arrow-right"></i>
                                    </Link>
                                    <p>
                                        Quis autem vel eumcur reprehenderit ea voluptate velit esse quam
                                    </p>
                                    <ul className="feature-list">
                                        <li><i className="far fa-check"></i> 15 Days Money Back Guarantee</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <!--====== Pricing Sectioin End ======--> */}
            </div>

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
                                        <li><Link to="#">SEO Optimization</Link></li>
                                        <li><Link to="#">Digital Marketing</Link></li>
                                        <li><Link to="#">IT Consulting</Link></li>
                                        <li><Link to="#">Product Design</Link></li>
                                        <li><Link to="#">Web Development</Link></li>
                                        <li><Link to="#">Email Marketing</Link></li>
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
                                        <li><Link to="#">Faqs</Link></li>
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
                        Copyright @ 2021 All Right Reserve, Share By <Link to="https://nullphpscript.com">Nulled PHP Scripts</Link>
                    </div>
                </div>
            </footer>

            {/* <!--====== Template Footer End ======--> */}

        </div>

    );
}

export default Marketing_services;