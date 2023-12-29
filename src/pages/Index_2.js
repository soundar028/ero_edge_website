import React from "react";
import { Link } from "react-router-dom";



function Index_2() {
    return (
        <div>
            {/* <!--====== Start Preloader ======--> */}
            {/* <div id="preloader">
                <div id="loading-center">
                    <div id="object"></div>
                </div>
            </div> */}
            {/* <!--====== End Preloader ======--> */}

            {/* <!--====== Start Header ======--> */}
            <header className="template-header absolute-header sticky-header">
                <div className="container-fluid container-1550">
                    <div className="header-inner">
                        <div className="header-left">
                            <div className="site-logo">
                                <Link to="/Index">
                                    <img src="assets/img/logo.png" alt="Tilke" />
                                </Link>
                            </div>
                        </div>
                        <div className="header-center">
                            <nav className="nav-menu d-none d-xl-block">
                                <ul className="primary-menu">
                                    <li>
                                        <Link to="/Index" className="active">Home</Link>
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
                                    <li><Link to="/Contact">Contact</Link></li>
                                </ul>
                            </nav>
                        </div>
                        <div className="header-right">
                            <ul className="header-extra">
                                <li className="header-btns d-none d-md-block">
                                    <Link to="#" className="template-btn">
                                        Let’s Talk
                                        <i className="far fa-long-arrow-right"></i>
                                    </Link>
                                </li>
                                <li className="d-none d-xl-block">
                                    <Link to="#" className="off-canvas-btn">
                                        <span></span>
                                        <span></span>
                                        <span></span>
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

                {/* <!-- Start Off Canvas --> */}
                <div className="slide-panel off-canvas-panel">
                    <div className="panel-overlay"></div>
                    <div className="panel-inner">
                        <div className="canvas-logo">
                            <img src="assets/img/logo.png" alt="" />
                        </div>
                        <div className="about-us">
                            <h5 className="canvas-widget-title">About Us</h5>
                            <p>
                                Sed perspiciatis unde omnis iste natus error voluptatem accusantium doloremque laudantium totam rem aperams eaque ipsa quae abillo.
                            </p>
                        </div>
                        <div className="contact-us">
                            <h5 className="canvas-widget-title">Contact Us</h5>
                            <ul>
                                <li>
                                    <i className="far fa-map-marker-alt"></i>
                                    354 Oakridge, Camden NJ 08102 - USA
                                </li>
                                <li>
                                    <i className="far fa-envelope-open"></i>
                                    <Link to="mailto:support@Tilke.com">support@Tilke.com</Link>
                                    <Link to="mailto:info@Tilke.com">info@Tilke.com</Link>
                                </li>
                                <li>
                                    <i className="far fa-phone"></i>
                                    <Link to="tel:+01234567899">+012 (345) 678 99</Link><br />
                                    <Link to="tel:+8563214">+8563214</Link>
                                </li>
                            </ul>
                        </div>
                        <Link to="#" className="panel-close">
                            <i className="fal fa-times"></i>
                        </Link>
                    </div>
                </div>
                {/* <!-- End Off Canvas --> */}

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
                                    <Link to="/Index" className="active">Home</Link>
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
                                <li><Link to="/Contact">Contact</Link></li>
                            </ul>
                        </nav>
                        <Link to="#" className="panel-close">
                            <i className="fal fa-times"></i>
                        </Link>
                    </div>
                </div>
            </header>
            {/* <!--====== End Header ======--> */}

            {/* <!--====== Start Hero Area ======--> */}
            <section className="hero-area-two have-animate-icons">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="hero-content wow fadeInUp" data-wow-delay="0.3s">
                                <span className="tagline">Best Digital Agency</span>
                                <h1 className="hero-title">
                                    Digital Solutions Agency For Growth Business
                                </h1>
                                <p>
                                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam aperiam eaque abillo inventore veritatis
                                </p>
                                <Link to="#" className="template-btn">
                                    Get Started With Us <i className="far fa-long-arrow-right"></i>
                                </Link>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="hero-img wow fadeInDown" data-wow-delay="0.4s">
                                <img src="assets/img/hero/hero-illustration-two.png" alt="Illustration" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="animate-icons">
                    <img src="assets/img/shape/gradient-pipe.png" alt="particles" className="icon-one animate-rotate-me" />
                    <img src="assets/img/shape/wave-line.png" alt="particles" className="icon-two animate-float-bob-x" />
                    <img src="assets/img/shape/stars.png" alt="particles" className="icon-three animate-float-bob-x" />
                    <img src="assets/img/shape/triangle.png" alt="particles" className="icon-four animate-float-bob-y" />
                    <img src="assets/img/shape/triangle-2.png" alt="particles" className="icon-five animate-rotate-me" />
                    <img src="assets/img/shape/circle.png" alt="particles" className="icon-six animate-zoom-fade" />
                    <img src="assets/img/shape/circle-small.png" alt="particles" className="icon-seven animate-float-bob-y" />
                </div>
            </section>
            {/* <!--====== End Hero Area ======--> */}

            {/* <!--====== Service Section Start ======--> */}
            <section className="service-section section-gap">
                <div className="container">
                    <div className="section-heading text-center mb-30">
                        <h2 className="title">Services We Provide</h2>
                        <span className="tagline">Best SEO Optimization Agency</span>
                    </div>
                    <div className="row justify-content-center">
                        <div className="col-lg-4 col-sm-6 wow fadeInUp">
                            <div className="iconic-box icon-left mt-30">
                                <div className="icon">
                                    <img src="assets/img/icon/code.png" alt="Icon" />
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link to="/Service_details">Web Development</Link>
                                    </h5>
                                    <p>Amet consectetur adipi scing elit sed eiusmod tempor</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-sm-6 wow fadeInUp">
                            <div className="iconic-box icon-left mt-30">
                                <div className="icon">
                                    <img src="assets/img/icon/mike.png" alt="Icon" />
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link to="/Service_details">Marketing Strategy</Link>
                                    </h5>
                                    <p>Amet consectetur adipi scing elit sed eiusmod tempor</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-sm-6 wow fadeInUp">
                            <div className="iconic-box icon-left mt-30">
                                <div className="icon">
                                    <img src="assets/img/icon/laptop.png" alt="Icon" />
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link to="/Service_details">IT Consultations</Link>
                                    </h5>
                                    <p>Amet consectetur adipi scing elit sed eiusmod tempor</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-sm-6 wow fadeInUp">
                            <div className="iconic-box icon-left mt-30">
                                <div className="icon">
                                    <img src="assets/img/icon/bar-chart.png" alt="Icon" />
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link to="/Service_details">Market Analysis</Link>
                                    </h5>
                                    <p>Amet consectetur adipi scing elit sed eiusmod tempor</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-sm-6 wow fadeInUp">
                            <div className="iconic-box icon-left mt-30">
                                <div className="icon">
                                    <img src="assets/img/icon/cloud-download.png" alt="Icon" />
                                </div>
                                <div className="content">
                                    <h5 className="title">
                                        <Link to="/Service_details">Cyber Security</Link>
                                    </h5>
                                    <p>Amet consectetur adipi scing elit sed eiusmod tempor</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Service Section End ======--> */}

            <div className="section-blob-bg">
                {/* <!--====== Feature Section Start ======--> */}
                <section className="feature-section section-gap-bottom">
                    <div className="container">
                        <div className="row align-items-center justify-content-center">
                            <div className="col-lg-6 col-md-10">
                                <div className="feature-images row align-items-center content-mb-md-50">
                                    <div className="col-6">
                                        <img src="assets/img/feature-1.jpg" alt="feature-1" className="animate-float-bob-y" />
                                    </div>
                                    <div className="col-6">
                                        <img src="assets/img/feature-2.jpg" alt="feature-2" className="animate-float-bob-y" />
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-10">
                                <div className="feature-text-block content-l-spacing">
                                    <div className="section-heading mb-50">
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
    
            <!--====== Counter Section Start ======--> */}
                <section className="counter-section counter-boxed">
                    <div className="container bg-color-primary section-wave-bg">
                        <div className="counter-items row justify-content-lg-between justify-content-center">
                            <div className="col-xl-2 col-lg-3 col-sm-5">
                                <div className="counter-item counter-white mt-40">
                                    <div className="counter-wrap">
                                        <span className="counter">156</span>
                                        <span className="suffix">+</span>
                                    </div>
                                    <h6 className="title">Happy Clients</h6>
                                </div>
                            </div>
                            <div className="col-xl-2 col-lg-3 col-sm-5">
                                <div className="counter-item counter-white mt-40">
                                    <div className="counter-wrap">
                                        <span className="counter">7856</span>
                                        <span className="suffix">+</span>
                                    </div>
                                    <h6 className="title">Project Complete</h6>
                                </div>
                            </div>
                            <div className="col-xl-2 col-lg-3 col-sm-5">
                                <div className="counter-item counter-white mt-40">
                                    <div className="counter-wrap">
                                        <span className="counter">25</span>
                                        <span className="suffix">+</span>
                                    </div>
                                    <h6 className="title">Years Of Experience</h6>
                                </div>
                            </div>
                            <div className="col-xl-2 col-lg-3 col-sm-5">
                                <div className="counter-item counter-white mt-40">
                                    <div className="counter-wrap">
                                        <span className="counter">8563</span>
                                        <span className="suffix">+</span>
                                    </div>
                                    <h6 className="title">Winning  Awards</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <!--====== Counter Section End ======-->
    
            <!--====== Portfolio Section Start ======--> */}
                <section className="portfolio-section section-gap">
                    <div className="container">
                        <div className="section-heading text-center mb-50">
                            <h2 className="title">Some Of Our Latest Projects</h2>
                            <span className="tagline">Best SEO Optimization Agency</span>
                        </div>

                        <div className="portfolio-filter">
                            <ul>
                                <li data-filter="*" className="active">Show All</li>
                                <li data-filter=".design">Design</li>
                                <li data-filter=".motions">Motions</li>
                                <li data-filter=".graphics">Graphics</li>
                                <li data-filter=".branding">Branding</li>
                            </ul>
                        </div>
                        <div className="row filter-items">
                            <div className="col-lg-4 col-sm-6 filter-item design graphics">
                                <div className="portfolio-items-two mt-50">
                                    <div className="portfolio-thumb">
                                        <img src="assets/img/portfolio/05.jpg" alt="portfolio-05" />

                                        <Link to="/Portfolio_details" className="portfolio-link"></Link>
                                    </div>
                                    <div className="portfolio-content">
                                        <h4 className="title"><Link to="/Portfolio_details">Digital Agency Template</Link></h4>
                                        <div className="categories">
                                            <Link to="#">Marketing Strategy</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-6 filter-item motions branding">
                                <div className="portfolio-items-two mt-50">
                                    <div className="portfolio-thumb">
                                        <img src="assets/img/portfolio/06.jpg" alt="portfolio-06" />

                                        <Link to="/Portfolio_details" className="portfolio-link"></Link>
                                    </div>
                                    <div className="portfolio-content">
                                        <h4 className="title"><Link to="/Portfolio_details">Chatbot Web Template</Link></h4>
                                        <div className="categories">
                                            <Link to="#">Marketing Strategy</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-6 filter-item design graphics">
                                <div className="portfolio-items-two mt-50">
                                    <div className="portfolio-thumb">
                                        <img src="assets/img/portfolio/07.jpg" alt="portfolio-07" />

                                        <Link to="/Portfolio_details" className="portfolio-link"></Link>
                                    </div>
                                    <div className="portfolio-content">
                                        <h4 className="title"><Link to="/Portfolio_details">Digital Products Design</Link></h4>
                                        <div className="categories">
                                            <Link to="#">Marketing Strategy</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-6 filter-item motions branding">
                                <div className="portfolio-items-two mt-50">
                                    <div className="portfolio-thumb">
                                        <img src="assets/img/portfolio/08.jpg" alt="portfolio-08" />

                                        <Link to="/Portfolio_details" className="portfolio-link"></Link>
                                    </div>
                                    <div className="portfolio-content">
                                        <h4 className="title"><Link to="/Portfolio_details">Digital Agency Template</Link></h4>
                                        <div className="categories">
                                            <Link to="#">Marketing Strategy</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-6 filter-item design graphics">
                                <div className="portfolio-items-two mt-50">
                                    <div className="portfolio-thumb">
                                        <img src="assets/img/portfolio/09.jpg" alt="portfolio-09" />

                                        <Link to="/Portfolio_details" className="portfolio-link"></Link>
                                    </div>
                                    <div className="portfolio-content">
                                        <h4 className="title"><Link to="/Portfolio_details">Fitness Program Template</Link></h4>
                                        <div className="categories">
                                            <Link to="#">Marketing Strategy</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-6 filter-item motions branding">
                                <div className="portfolio-items-two mt-50">
                                    <div className="portfolio-thumb">
                                        <img src="assets/img/portfolio/10.jpg" alt="portfolio-10" />

                                        <Link to="/Portfolio_details" className="portfolio-link"></Link>
                                    </div>
                                    <div className="portfolio-content">
                                        <h4 className="title"><Link to="/Portfolio_details">E-Wallet Template</Link></h4>
                                        <div className="categories">
                                            <Link to="#">Marketing Strategy</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <!--====== Portfolio Section End ======--> */}
            </div>

            {/* <!--====== Consultation Section Start ======--> */}
            <section className="consultation-section section-gap bg-cover-center triangle-pattern-left have-blob-image overflow-hidden" styles="background-image: url(assets/img/consultation-bg.jpg);">
                <div className="container">
                    <div className="row justify-content-lg-between align-items-center justify-content-center">
                        <div className="col-lg-5 col-md-10">
                            <div className="consultation-form-area">
                                <div className="consultation-form">
                                    <h3 className="title">Free Consultation</h3>
                                    <p className="subtitle">Get More SEO Updates</p>
                                    <form action="#">
                                        <div className="input-field">
                                            <input type="text" placeholder="Full Name" />
                                        </div>
                                        <div className="input-field">
                                            <input type="text" placeholder="Email Address" />
                                        </div>
                                        <div className="input-field">
                                            <input type="text" placeholder="Phone Number" />
                                        </div>
                                        <div className="input-field">
                                            <select>
                                                <option value="1" disabled selected>Subject</option>
                                                <option value="2">Subject One</option>
                                                <option value="3">Subject Two</option>
                                                <option value="4">Subject Three</option>
                                            </select>
                                        </div>
                                        <div className="input-field">
                                            <button type="submit" className="template-btn">Get Consultations <i className="far fa-long-arrow-right"></i></button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-10">
                            <div className="fancy-image-gallery content-l-spacing content-mt-md-50">
                                <div className="images-wrap">
                                    <div className="image-one wow fadeInUp" data-wow-delay="0.1s">
                                        <img src="assets/img/fancy-gallery/01.jpg" alt="fancy-gallery-01" />
                                    </div>
                                    <div className="image-two wow fadeInUp" data-wow-delay="0.2s">
                                        <img src="assets/img/fancy-gallery/02.jpg" alt="fancy-gallery-02" />
                                    </div>
                                    <div className="image-three wow fadeInUp" data-wow-delay="0.3s">
                                        <img src="assets/img/fancy-gallery/03.jpg" alt="fancy-gallery-03" />
                                    </div>
                                    <div className="image-four wow fadeInUp" data-wow-delay="0.4s">
                                        <img src="assets/img/fancy-gallery/04.jpg" alt="fancy-gallery-04" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="blob-image">
                    <img src="assets/img/shape/blob-white.png" alt="" />
                </div>
            </section>
            {/* <!--====== Consultation Section End ======-->
    
        <!--====== Call To Action Start ======--> */}
            <section className="call-to-action style-two bg-color-primary">
                <div className="container">
                    <div className="row align-items-center justify-content-between">
                        <div className="col-lg-7">
                            <div className="cta-content">
                                <h2 className="title">Ready To Get Our Professional SEO Service Solutions ? </h2>
                                <p className="subtitle">25 Years Of Experience We Provide SEO Services</p>
                            </div>
                        </div>
                        <div className="col-auto">
                            <p className="cta-note">Get Every Single Updates</p>
                            <Link to="#" className="template-btn bordered-btn bordered-white">Let’s Talk SEO Expertise <i className="far fa-long-arrow-right"></i></Link>
                        </div>
                    </div>
                </div>
                <div className="cta-shape">
                    <img src="assets/img/shape/cta-shape.png" alt="Shape" />
                </div>
            </section>
            {/* <!--====== Call To Action End ======--> */}

            <div className="section-blob-bg-two">
                {/* <!--====== Testimonial Section Start ======--> */}
                <section className="testimonial-section section-gap">
                    <div className="container">
                        <div className="testimonial-area">
                            <div className="section-heading text-center mb-50">
                                <h2 className="title">What’s Clients Say</h2>
                                <span className="tagline">Best SEO Optimization Agency</span>
                            </div>

                            <div className="testimonial-slider-two row">
                                <div className="col-lg-6">
                                    <div className="testimonial-item">
                                        <div className="content">
                                            <p>
                                                Quis autem vel eum iure reprehenderit quin voluptate velit esse quam molestia consequat dolorem eum fugiat voluptas nulla pariaturor empsum dolor amet consectetur adipiscing elitsed eiusmod tempor incididunt laboret dolore magna aliquauis suspendisse
                                            </p>
                                        </div>
                                        <div className="author">
                                            <div className="author-photo">
                                                <img src="assets/img/author/01.png" alt="William P. Harris" />
                                            </div>
                                            <div className="author-info">
                                                <h4 className="name">William P. Harris</h4>
                                                <span className="title">Senior Manager</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="testimonial-item">
                                        <div className="content">
                                            <p>
                                                Quis autem vel eum iure reprehenderit quin voluptate velit esse quam molestia consequat dolorem eum fugiat voluptas nulla pariaturor empsum dolor amet consectetur adipiscing elitsed eiusmod tempor incididunt laboret dolore magna aliquauis suspendisse
                                            </p>
                                        </div>
                                        <div className="author">
                                            <div className="author-photo">
                                                <img src="assets/img/author/02.png" alt="William P. Harris" />
                                            </div>
                                            <div className="author-info">
                                                <h4 className="name">William P. Harris</h4>
                                                <span className="title">Senior Manager</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="testimonial-item">
                                        <div className="content">
                                            <p>
                                                Quis autem vel eum iure reprehenderit quin voluptate velit esse quam molestia consequat dolorem eum fugiat voluptas nulla pariaturor empsum dolor amet consectetur adipiscing elitsed eiusmod tempor incididunt laboret dolore magna aliquauis suspendisse
                                            </p>
                                        </div>
                                        <div className="author">
                                            <div className="author-photo">
                                                <img src="assets/img/author/01.png" alt="William P. Harris" />
                                            </div>
                                            <div className="author-info">
                                                <h4 className="name">William P. Harris</h4>
                                                <span className="title">Senior Manager</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="testimonial-item">
                                        <div className="content">
                                            <p>
                                                Quis autem vel eum iure reprehenderit quin voluptate velit esse quam molestia consequat dolorem eum fugiat voluptas nulla pariaturor empsum dolor amet consectetur adipiscing elitsed eiusmod tempor incididunt laboret dolore magna aliquauis suspendisse
                                            </p>
                                        </div>
                                        <div className="author">
                                            <div className="author-photo">
                                                <img src="assets/img/author/02.png" alt="William P. Harris" />
                                            </div>
                                            <div className="author-info">
                                                <h4 className="name">William P. Harris</h4>
                                                <span className="title">Senior Manager</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <!--====== Testimonial Section End ======-->
    
            <!--====== Faq Section Start ======--> */}
                <section className="faq-section">
                    <div className="container">
                        <div className="content-boxed">
                            <div className="content-left">
                                <div className="tilke-video" styles="background-image: url(assets/img/faq-video.jpg);">
                                    <Link to="https://www.youtube.com/watch?v=XSGBVzeBUbk" className="video-popup" data-lity><i className="fas fa-play"></i></Link>
                                </div>
                            </div>
                            <div className="content-right">
                                <div className="section-heading mb-30">
                                    <h2 className="title">Freequently Asked Questions</h2>
                                    <span className="tagline">Best SEO Optimization Agency</span>
                                </div>
                                <div className="accordion" id="accordionFaqOne">
                                    <div className="accordion-item accordion-active">
                                        <h5 className="accordion-title collapsed" data-toggle="collapse" aria-expanded="true" data-target="#accordion-1">
                                            How To Gain  Knowladge About SEO ?
                                        </h5>
                                        <div id="accordion-1" className="collapse show" data-parent="#accordionFaqOne">
                                            <div className="accordion-content">
                                                Lorem ipsum dolor sit amet consectetur adipiscing elit sed eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis suspendisse ultrices gravida commodo
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item">
                                        <h5 className="accordion-title collapsed" data-toggle="collapse" aria-expanded="false" data-target="#accordion-2">
                                            Benefit Of Digital Marketing ?
                                        </h5>
                                        <div id="accordion-2" className="collapse" data-parent="#accordionFaqOne">
                                            <div className="accordion-content">
                                                Lorem ipsum dolor sit amet consectetur adipiscing elit sed eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis suspendisse ultrices gravida commodo
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item">
                                        <h5 className="accordion-title collapsed" data-toggle="collapse" aria-expanded="false" data-target="#accordion-3">
                                            Business Development Most Reasons?
                                        </h5>
                                        <div id="accordion-3" className="collapse" data-parent="#accordionFaqOne">
                                            <div className="accordion-content">
                                                Lorem ipsum dolor sit amet consectetur adipiscing elit sed eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis suspendisse ultrices gravida commodo
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item">
                                        <h5 className="accordion-title" data-toggle="collapse" aria-expanded="false" data-target="#accordion-4">
                                            Improve Performance and Efficiency
                                        </h5>
                                        <div id="accordion-4" className="collapse" data-parent="#accordionFaqOne">
                                            <div className="accordion-content">
                                                Lorem ipsum dolor sit amet consectetur adipiscing elit sed eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis suspendisse ultrices gravida commodo
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <!--====== Faq Section End ======-->
    
            <!--====== Pricing Sectioin Start ======--> */}
                <section className="pricing-section pricing-section-line section-gap">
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
            {/*     
        <!--====== Latest New Section Start ======--> */}
            <section className="bg-color-primary-7 section-gap triangle-pattern-right">
                <div className="container">
                    <div className="section-heading text-center mb-30">
                        <h2 className="title">Latest Blog & News</h2>
                        <span className="tagline">Best SEO Optimization Agency</span>
                    </div>

                    <div className="row justify-content-center">
                        <div className="col-xl-6 col-lg-10 wow fadeInUp">
                            <div className="latest-post-box thumbnail-left mt-30">
                                <div className="post-thumb">
                                    <img src="assets/img/latest-post/04.jpg" alt="" />
                                </div>
                                <div className="post-content">
                                    <h4 className="post-title">
                                        <Link to="#">Guide New Suppored Modern CSS Pses</Link>
                                    </h4>
                                    <div className="post-meta">
                                        <Link to="#"><i className="far fa-calculator"></i>25 September 2021</Link>
                                    </div>
                                    <p>
                                        Sed ut perspiciatis unde omnis natus error sit voluptate santium doloremque laudantium
                                    </p>
                                    <Link to="#" className="template-btn bg-primary-10">Read More <i className="far fa-long-arrow-right"></i></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6 col-lg-10 wow fadeInUp">
                            <div className="latest-post-box thumbnail-left mt-30">
                                <div className="post-thumb">
                                    <img src="assets/img/latest-post/05.jpg" alt="" />
                                </div>
                                <div className="post-content">
                                    <h4 className="post-title">
                                        <Link to="#">Online Environments That Work Well</Link>
                                    </h4>
                                    <div className="post-meta">
                                        <Link to="#"><i className="far fa-calculator"></i>25 September 2021</Link>
                                    </div>
                                    <p>
                                        Sed ut perspiciatis unde omnis natus error sit voluptate santium doloremque laudantium
                                    </p>
                                    <Link to="#" className="template-btn bg-primary-10">Read More <i className="far fa-long-arrow-right"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Latest New Section End ======-->
    
        <!--====== Template Footer Start ======--> */}
            <footer className="template-footer bg-color-secondary text-white-version">
                <div className="footer-cta-area">
                    <div className="container">
                        <div className="row justify-content-between align-items-center">
                            <div className="col-lg-7">
                                <h2 className="cta-title">Are You Ready To Work Together ?</h2>
                            </div>
                            <div className="col-auto">
                                <Link to="#" className="template-btn">Let’s Talk With Us <i className="fas fa-long-arrow-right"></i></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="footer-widgets-area">
                        <div className="row">
                            <div className="col-lg-3 col-md-6">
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
                                        <img src="assets/img/logo-white.png" alt="Tilke" />
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-6">
                                <div className="widget nav-widget pl-lg-4">
                                    <h4 className="widget-title">Quick Link</h4>
                                    <ul>
                                        <li><Link to="#">SEO Optimization</Link></li>
                                        <li><Link to="#">Digital Marketing</Link></li>
                                        <li><Link tof="#">IT Consulting</Link></li>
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
                            <div className="col-lg-4 col-md-6">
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
                    <div className="copyright-area">
                        Copyright @ 2021 All Right Reserve, Share By <Link to="https://nullphpscript.com">Nulled PHP Scripts</Link>
                    </div>
                </div>
            </footer>
            {/* <!--====== Template Footer End ======--> */}
        </div>

    );
}

export default Index_2;