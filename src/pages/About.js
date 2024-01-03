import React from "react";
import { Link } from "react-router-dom"



function About() {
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
                            <h2 className="page-title">About us</h2>
                        </div>
                        <div className="col-md-6">
                            <ul className="breadcrumb-nav">
                                <li>
                                    <Link to="Index">Home</Link>
                                </li>
                                <li>
                                    About Us
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Page Title Area End ======-->

    <!--====== Feature Section Start ======--> */}
            <section className="feature-section section-gap">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-lg-6 col-md-10">
                            <div className="feature-text-block content-r-spacing">
                                <div className="section-heading mb-50">
                                    <h2 className="title">25 Years Of Experience We Provide Solutions</h2>
                                    <span className="tagline">Best SEO Optimization Agency</span>
                                </div>
                                <div className="feature-lists">
                                    <div className="simple-icon-box icon-left wow fadeInUp mb-30">
                                        <div className="icon">
                                            <i className="flaticon-crop"></i>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">Professional Agency</h4>
                                            <p>Consectetur adipisci velitsed quia non numquam eius mode tempralabore et dolore magnam aliquam quaerat</p>
                                        </div>
                                    </div>
                                    <div className="simple-icon-box icon-left wow fadeInUp mb-30">
                                        <div className="icon">
                                            <i className="flaticon-crop"></i>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">Best Solutions Provider</h4>
                                            <p>Consectetur adipisci velitsed quia non numquam eius mode tempralabore et dolore magnam aliquam quaerat</p>
                                        </div>
                                    </div>
                                </div>
                                <Link to="#" className="template-btn mt-10">Start a Project <i className="far fa-long-arrow-right"></i></Link>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-9">
                            <div className="feature-img text-lg-right text-center content-mt-md-50">
                                <img src="assets/img/illustrations/feature-illustration.png" alt="feature-illustration" className="animate-float-bob-y" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Feature Section End ======--> */}

            <div className="service-with-team">
                {/* <!--====== Service Section Start ======--> */}
                <section className="service-section section-gap">
                    <div className="container">
                        <div className="section-heading heading-white text-center mb-30">
                            <h2 className="title">Services We Provide</h2>
                            <span className="tagline">Best SEO Optimization Agency</span>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-lg-4 col-sm-6 wow fadeInUp">
                                <div className="iconic-box icon-left bg-white mt-30">
                                    <div className="icon">
                                        <i className="fal fa-desktop-alt"></i>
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
                                <div className="iconic-box icon-left bg-white mt-30">
                                    <div className="icon">
                                        <i className="fal fa-desktop-alt"></i>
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
                                <div className="iconic-box icon-left bg-white mt-30">
                                    <div className="icon">
                                        <i className="fal fa-desktop-alt"></i>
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
                                <div className="iconic-box icon-left bg-white mt-30">
                                    <div className="icon">
                                        <i className="fal fa-desktop-alt"></i>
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
                                <div className="iconic-box icon-left bg-white mt-30">
                                    <div className="icon">
                                        <i className="fal fa-desktop-alt"></i>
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
                {/* <!--====== Service Section End ======-->

        <!--====== Team Section Start ======--> */}
                <section className="team-section section-gap-bottom">
                    <div className="container-fluid container-1600">
                        <div className="row team-member-items">
                            <div className="col-xl-3 col-lg-4 col-sm-6">
                                <div className="member-item mt-30">
                                    <div className="member-photo">
                                        <img src="assets/img/team-member/01.jpg" alt="team-member-01" />
                                        <ul className="social-icons">
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-linkedin-in"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h4 className="name"><Link to="#">Geraldo M. Lundy</Link></h4>
                                    <span className="title">Senior Manager</span>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-sm-6">
                                <div className="member-item mt-30">
                                    <div className="member-photo">
                                        <img src="assets/img/team-member/02.jpg" alt="team-member-02" />
                                        <ul className="social-icons">
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-linkedin-in"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h4 className="name"><Link to="#">Sevin P. Gonzalez</Link></h4>
                                    <span className="title">Senior Manager</span>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-sm-6">
                                <div className="member-item mt-30">
                                    <div className="member-photo">
                                        <img src="assets/img/team-member/03.jpg" alt="team-member-03" />
                                        <ul className="social-icons">
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-linkedin-in"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h4 className="name"><Link to="#">Michael K. Walker</Link></h4>
                                    <span className="title">Senior Manager</span>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-sm-6">
                                <div className="member-item mt-30">
                                    <div className="member-photo">
                                        <img src="assets/img/team-member/04.jpg" alt="team-member-04" />
                                        <ul className="social-icons">
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-linkedin-in"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h4 className="name"><Link to="#">Geraldo M. Lundy</Link></h4>
                                    <span className="title">Senior Manager</span>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-sm-6">
                                <div className="member-item mt-30">
                                    <div className="member-photo">
                                        <img src="assets/img/team-member/05.jpg" alt="team-member-05" />
                                        <ul className="social-icons">
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-linkedin-in"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h4 className="name"><Link to="#">Steven H. Brown</Link></h4>
                                    <span className="title">Senior Manager</span>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-sm-6">
                                <div className="member-item mt-30">
                                    <div className="member-photo">
                                        <img src="assets/img/team-member/06.jpg" alt="team-member-06" />
                                        <ul className="social-icons">
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-linkedin-in"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h4 className="name"><Link to="#">Dana J. Bingham</Link></h4>
                                    <span className="title">Senior Manager</span>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-sm-6">
                                <div className="member-item mt-30">
                                    <div className="member-photo">
                                        <img src="assets/img/team-member/07.jpg" alt="team-member-07" />
                                        <ul className="social-icons">
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-linkedin-in"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h4 className="name"><Link to="#">Russell K. McCormick</Link></h4>
                                    <span className="title">Senior Manager</span>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-sm-6">
                                <div className="member-item mt-30">
                                    <div className="member-photo">
                                        <img src="assets/img/team-member/08.jpg" alt="team-member-08" />
                                        <ul className="social-icons">
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-linkedin-in"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-youtube"></i></Link></li>
                                        </ul>
                                    </div>
                                    <h4 className="name"><Link to="#">Michael H. Thompson</Link></h4>
                                    <span className="title">Senior Manager</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* <!--====== Team Section End ======--> */}

                <div className="animate-icon d-none d-lg-block">
                    <img src="assets/img/shape/gradient-pipe.png" alt="icon" className="animate-rotate-me" />
                </div>
            </div>

            {/* <!--====== Counter Section Start ======--> */}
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

    <!--====== Faq Section Start ======--> */}
            <section className="faq-section section-gap">
                <div className="container">
                    <div className="row justify-content-center align-items-center">
                        <div className="col-lg-6 order-lg-last">
                            <div className="faq-image text-center text-lg-right content-mb-md-50">
                                <img src="assets/img/faq-image.jpg" alt="faq" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-10">
                            <div className="faq-content content-r-spacing">
                                <div className="section-heading mb-30">
                                    <h2 className="title">Freequently Asked Questions</h2>
                                    <span className="tagline">Best SEO Optimization Agency</span>
                                </div>
                                <div className="accordion accordion-bordered" id="accordionFaqOne">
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
                </div>
            </section>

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

export default About;