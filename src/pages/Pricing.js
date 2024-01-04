import React from "react";
import { Link } from "react-router-dom";



function Pricing() {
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
                                        <Link to="/Marketing_services">Services</Link>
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
                                        <Link to="#" className="active">Pages</Link>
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
                                    <Link to="/Marketing_services">Services</Link>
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
                                    <Link to="#" className="active">Pages</Link>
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
                            <h2 className="page-title">Pricing Plan</h2>
                        </div>
                        <div className="col-md-6">
                            <ul className="breadcrumb-nav">
                                <li><Link to="/Index">Home</Link></li>
                                <li>Pricing Plan</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Page Title Area End ======-->
        
            <!--====== Pricing Section Start ======--> */}
            <section className="pricing-section pricing-section-line section-gap pricing-blur-bg">
                <div className="container">
                    <div className="section-heading text-center mb-50">
                        <h2 className="title">Best Pricing For Business</h2>
                        <span className="tagline">Best SEO Optimization Agency</span>
                    </div>
                    <div className="pricing-tab-nav">
                        <ul className="nav nav-tabs" id="pricingTab" role="tablist">
                            <li className="nav-item">
                                <Link to="#monthly" className="nav-link active" data-toggle="tab" role="tab">
                                    Monthly Package <i className="far fa-long-arrow-right"></i>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="#yearly" className="nav-link" data-toggle="tab" role="tab">
                                    Yearly Package <i className="far fa-long-arrow-right"></i>
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="tab-content" id="pricingTabContent">
                        <div className="tab-pane fade show active" id="monthly" role="tabpanel">
                            <div className="row align-items-center justify-content-center">
                                <div className="col-lg-4 col-md-6 col-sm-10">
                                    <div className="pricing-table mt-40">
                                        <h4 className="plan-name">Basic Plan</h4>
                                        <p>
                                            Amet consectetu adipiscing elit sedie eiusmod tempor incidie labore
                                        </p>
                                        <div className="plan-price">
                                            <span className="currency">$</span>
                                            <span className="price">19.57</span>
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
                                    <div className="pricing-table featured-plan mt-40">
                                        <h4 className="plan-name">Standard Plan</h4>
                                        <p>
                                            Amet consectetu adipiscing elit sedie eiusmod tempor incidie labore
                                        </p>
                                        <div className="plan-price">
                                            <span className="currency">$</span>
                                            <span className="price">39.86</span>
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
                                    <div className="pricing-table mt-40">
                                        <h4 className="plan-name">Premium Plan</h4>
                                        <p>
                                            Amet consectetu adipiscing elit sedie eiusmod tempor incidie labore
                                        </p>
                                        <div className="plan-price">
                                            <span className="currency">$</span>
                                            <span className="price">59.57</span>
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
                        <div className="tab-pane fade" id="yearly" role="tabpanel">
                            <div className="row align-items-center justify-content-center">
                                <div className="col-lg-4 col-md-6 col-sm-10">
                                    <div className="pricing-table mt-40">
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
                                    <div className="pricing-table featured-plan mt-40">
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
                                    <div className="pricing-table mt-40">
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
                    </div>
                </div>
            </section>
            {/* <!--====== Pricing Section End ======--> */}

            <div className="section-blob-bg-six section-gap">
                {/* <!--====== Feature Section Start ======--> */}
                <section className="feature-section section-gap-bottom">
                    <div className="container">
                        <div className="row align-items-center justify-content-center">
                            <div className="col-lg-6 col-md-10">
                                <div className="feature-img text-lg-left text-center content-mb-md-50">
                                    <img src="assets/img/feature-3.jpg" alt="feature-3" />
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-10">
                                <div className="feature-text-block content-l-spacing">
                                    <div className="section-heading mb-30">
                                        <h2 className="title">25 Years Of Experience We Provide Solutions</h2>
                                        <span className="tagline">Best SEO Optimization Agency</span>
                                    </div>
                                    <div className="feature-lists">
                                        <div className="simple-icon-box icon-left mb-30">
                                            <div className="icon">
                                                <i className="flaticon-crop"></i>
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Professional Agency</h4>
                                                <p>Consectetur adipisci velitsed quia non numquam eius mode tempralabore et dolore magnam aliquam quaerat</p>
                                            </div>
                                        </div>
                                        <div className="simple-icon-box icon-left mb-30">
                                            <div className="icon">
                                                <i className="flaticon-crop"></i>
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Best Solutions Provider</h4>
                                                <p>Consectetur adipisci velitsed quia non numquam eius mode tempralabore et dolore magnam aliquam quaerat</p>
                                            </div>
                                        </div>
                                        <div className="simple-icon-box icon-left mb-30">
                                            <div className="icon">
                                                <i className="flaticon-crop"></i>
                                            </div>
                                            <div className="content">
                                                <h4 className="title">Web & Design Solutions</h4>
                                                <p>Consectetur adipisci velitsed quia non numquam eius mode tempralabore et dolore magnam aliquam quaerat</p>
                                            </div>
                                        </div>
                                    </div>
                                    <Link to="#" className="template-btn mt-10">Start a Project <i className="far fa-long-arrow-right"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <!--====== Feature Section End ======-->
        
                <!--====== Brand Section Start ======--> */}
                <section className="brand-logo-section">
                    <div className="container">
                        <div className="logo-carousel">
                            <div className="row logo-carousel-active align-items-center">
                                <div className="col">
                                    <Link to="#">
                                        <img src="assets/img/brand-logo/01.png" alt="Brand logo" />
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link to="#">
                                        <img src="assets/img/brand-logo/02.png" alt="Brand logo" />
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link to="#">
                                        <img src="assets/img/brand-logo/03.png" alt="Brand logo" />
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link to="#">
                                        <img src="assets/img/brand-logo/04.png" alt="Brand logo" />
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link to="#">
                                        <img src="assets/img/brand-logo/01.png" alt="Brand logo" />
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link to="#">
                                        <img src="assets/img/brand-logo/02.png" alt="Brand logo" />
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link to="#">
                                        <img src="assets/img/brand-logo/03.png" alt="Brand logo" />
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link to="#">
                                        <img src="assets/img/brand-logo/04.png" alt="Brand logo" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <!--====== Brand Section End ======--> */}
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

export default Pricing;
