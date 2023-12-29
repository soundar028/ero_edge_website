import React from "react";
import { Link } from "react-router-dom";



function Index_3() {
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
                            </ul>
                        </nav>
                        <Link to="#" className="panel-close">
                            <i className="fal fa-times"></i>
                        </Link>
                    </div>
                </div>
            </header>
            {/* <!--====== End Header ======-->
        
            <!--====== Start Hero Area ======--> */}
            <section className="hero-area-three">
                <div className="container">
                    <div className="row align-items-end justify-content-center">
                        <div className="col-xl-5 col-lg-6 col-md-10">
                            <div className="hero-content">
                                <h1 className="hero-title wow fadeInDown" data-wow-delay="0.3s">
                                    Grow Business with the right marketers
                                </h1>
                                <p className="wow fadeInLeft" data-wow-delay="0.4s">
                                    Sed ut perspiciatis unde iste natus error siluptatem accusantium doloremque laudantium totam rem
                                </p>
                                <ul className="hero-btns">
                                    <li className="wow fadeInUp" data-wow-delay="0.5s">
                                        <Link to="#" className="template-btn">
                                            Start a Project <i className="far fa-long-arrow-right"></i>
                                        </Link>
                                    </li>
                                    <li className="wow fadeInUp" data-wow-delay="0.6s">
                                        <Link to="https://www.youtube.com/watch?v=XSGBVzeBUbk" className="video-btn" data-lity>
                                            <i className="fas fa-play"></i>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-7 col-lg-6 col-md-9 col-sm-10">
                            <div className="hero-img text-center text-lg-right wow fadeInUp" data-wow-delay="0.3s">
                                <img src="assets/img/hero/hero-illustration-three.png" alt="hero-illustration-three" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== End Hero Area ======-->
        
            <!--====== Start Service Section ======--> */}
            <section className="service-section section-gap">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-7">
                            <div className="section-heading text-center mb-40">
                                <h2 className="title">Smarter Way Serve  Digital Product Marketing</h2>
                                <span className="tagline">Best Marketing Agency Solutions</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container-fluid fluid-p-70">
                    <div className="row justify-content-center services-loop">
                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-9">
                            <div className="image-content-box mt-30 wow fadeInUp" data-wow-delay="0.2s">
                                <div className="thumbnail">
                                    <img src="assets/img/image-box/01.jpg" alt="box-01" />
                                </div>
                                <div className="content">
                                    <h4 className="title"><Link to="/Service_details">Product Engineering</Link></h4>
                                    <span>Marketing Analysis</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-9">
                            <div className="image-content-box mt-30 wow fadeInUp" data-wow-delay="0.3s">
                                <div className="thumbnail">
                                    <img src="assets/img/image-box/02.jpg" alt="box-02" />
                                </div>
                                <div className="content">
                                    <h4 className="title"><Link to="/Service_details">Web & IT Consulting</Link></h4>
                                    <span>Digital Marketing</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-9">
                            <div className="image-content-box mt-30 wow fadeInUp" data-wow-delay="0.4s">
                                <div className="thumbnail">
                                    <img src="assets/img/image-box/03.jpg" alt="box-o3" />
                                </div>
                                <div className="content">
                                    <h4 className="title"><Link to="/Service_details">Innovative Strategy</Link></h4>
                                    <span>Marketing Analysis</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-9">
                            <div className="image-content-box mt-30 wow fadeInUp" data-wow-delay="0.5s">
                                <div className="thumbnail">
                                    <img src="assets/img/image-box/01.jpg" alt="box-01" />
                                </div>
                                <div className="content">
                                    <h4 className="title"><Link to="/Service_details">Business Strategy</Link></h4>
                                    <span>Marketing Analysis</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== End Service Section ======-->
        
            <!--====== Skills Section Start ======--> */}
            <section className="skill-section section-gap-bottom">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-lg-6 col-md-8">
                            <div className="skill-image text-center text-lg-left content-mb-md-50 wow fadeInLeft">
                                <img src="assets/img/skill-image-3.png" alt="skill-3" className="animate-float-bob-y" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-9">
                            <div className="skill-content pl-xl-3">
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
        
            <!--====== Services Section Start ======--> */}
            <section className="service-section section-gap bg-color-secondary section-doted-bg">
                <div className="container">
                    <div className="section-heading text-center heading-white mb-60">
                        <h2 className="title">Service We Provide</h2>
                        <span className="tagline">Best Marketing Agency Solutions</span>
                    </div>
                    <div className="iconic-bordered-boxes white-version">
                        <div className="single-box">
                            <div className="icon">
                                <img src="assets/img/icon/code.png" alt="Code" />
                            </div>
                            <h4 className="title">
                                <Link to="/Service_details">Web Development</Link>
                            </h4>
                            <p>
                                Amet consectetur adipi scing elit sed eiusmod tempor
                            </p>
                        </div>
                        <div className="single-box">
                            <div className="icon">
                                <img src="assets/img/icon/code.png" alt="Code" />
                            </div>
                            <h4 className="title">
                                <Link to="/Service_details">Marketing Strategy</Link>
                            </h4>
                            <p>
                                Amet consectetur adipi scing elit sed eiusmod tempor
                            </p>
                        </div>
                        <div className="single-box">
                            <div className="icon">
                                <img src="assets/img/icon/code.png" alt="Code" />
                            </div>
                            <h4 className="title">
                                <Link to="/Service_details">IT Consultation</Link>
                            </h4>
                            <p>
                                Amet consectetur adipi scing elit sed eiusmod tempor
                            </p>
                        </div>
                        <div className="single-box last-box">
                            <div className="icon">
                                <img src="assets/img/icon/code.png" alt="Code" />
                            </div>
                            <h4 className="title">
                                <Link to="/Service_details">Market Analysis</Link>
                            </h4>
                            <p>
                                Amet consectetur adipi scing elit sed eiusmod tempor
                            </p>
                        </div>
                        <div className="single-box box-bottom">
                            <div className="icon">
                                <img src="assets/img/icon/code.png" alt="Code" />
                            </div>
                            <h4 className="title">
                                <Link to="/Service_details">Cyber Security</Link>
                            </h4>
                            <p>
                                Amet consectetur adipi scing elit sed eiusmod tempor
                            </p>
                        </div>
                        <div className="single-box box-bottom">
                            <div className="icon">
                                <img src="assets/img/icon/code.png" alt="Code" />
                            </div>
                            <h4 className="title">
                                <Link to="/Service_details">Business Planing</Link>
                            </h4>
                            <p>
                                Amet consectetur adipi scing elit sed eiusmod tempor
                            </p>
                        </div>
                        <div className="single-box box-bottom">
                            <div className="icon">
                                <img src="assets/img/icon/code.png" alt="Code" />
                            </div>
                            <h4 className="title">
                                <Link to="/Service_details">Product Design</Link>
                            </h4>
                            <p>
                                Amet consectetur adipi scing elit sed eiusmod tempor
                            </p>
                        </div>
                        <div className="single-box view-more">
                            <Link to="#" className="template-btn">
                                View More <i className="far fa-long-arrow-right"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Services Section End ======-->
        
            <!--====== Counter Section Start ======--> */}
            <section className="counter-section section-gap-top-less">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-3 col-md-5 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
                            <div className="counter-item counter-box mt-30">
                                <div className="icon">
                                    <i className="flaticon-rating"></i>
                                </div>
                                <div className="counter-wrap">
                                    <span className="counter">156</span>
                                    <span className="suffix">+</span>
                                </div>
                                <p className="title">Happy Clients</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5 col-sm-6 wow fadeInUp" data-wow-delay="0.2s">
                            <div className="counter-item counter-box bg-color-2 mt-30">
                                <div className="icon">
                                    <i className="flaticon-web-design"></i>
                                </div>
                                <div className="counter-wrap">
                                    <span className="counter">7856</span>
                                    <span className="suffix">+</span>
                                </div>
                                <p className="title">Project Complete</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5 col-sm-6 wow fadeInUp" data-wow-delay="0.3s">
                            <div className="counter-item counter-box bg-color-3 mt-30">
                                <div className="icon">
                                    <i className="flaticon-checked"></i>
                                </div>
                                <div className="counter-wrap">
                                    <span className="counter">25</span>
                                    <span className="suffix">+</span>
                                </div>
                                <p className="title">Year of Experience</p>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5 col-sm-6 wow fadeInUp" data-wow-delay="0.4s">
                            <div className="counter-item counter-box bg-color-4 mt-30">
                                <div className="icon">
                                    <i className="flaticon-winner"></i>
                                </div>
                                <div className="counter-wrap">
                                    <span className="counter">8563</span>
                                    <span className="suffix">+</span>
                                </div>
                                <p className="title">Wining Award</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Counter Section End ======-->
        
            <!--====== Team With Video Start ======--> */}
            <div className="team-with-video">
                <section className="video-section">
                    <div className="container">
                        <div className="tilke-video" styles="background-image: url(assets/img/team-video.jpg);">
                            <Link to="https://www.youtube.com/watch?v=XSGBVzeBUbk" className="video-popup" data-lity><i className="fas fa-play"></i></Link>
                        </div>
                    </div>
                </section>

                <section className="team-section section-gap-top">
                    <div className="container-fluid container-1600">
                        <div className="section-heading heading-white text-center mb-40">
                            <h2 className="title">Meet The Team Members</h2>
                            <span className="tagline">Best SEO Marketing Agency</span>
                        </div>
                        <div className="row team-member-items justify-content-center">
                            <div className="col-xl-3 col-lg-4 col-sm-6">
                                <div className="member-item mt-30">
                                    <div className="member-photo">
                                        <img src="assets/img/team-member/01.jpg" alt="team-member-01" />
                                        <ul className="social-icons">
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link tof="#"><i className="fab fa-linkedin-in"></i></Link></li>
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
                        </div>
                    </div>
                </section>
            </div>
            {/* <!--====== Team With Video End ======-->
        
            <!--====== Faq Section Start ======--> */}
            <section className="faq-section section-gap">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-6 order-lg-last">
                            <div className="faq-image text-center text-lg-right content-mb-md-50">
                                <img src="assets/img/faq-image-2.jpg" alt="faq-2" />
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
            {/* <!--====== Faq Section End ======-->
        
            <!--====== Pricing Section Start ======--> */}
            <section className="pricing-section pricing-section-line section-gap bg-color-off-white">
                <div className="container">
                    <div className="section-heading text-center mb-50">
                        <h2 className="title">Best Pricing For Business</h2>
                        <span className="tagline">Best SEO Optimization Agency</span>
                    </div>
                    <div className="row no-gutters align-items-center justify-content-center">
                        <div className="col-lg-4 col-md-7 col-sm-8">
                            <div className="pricing-table pricing-table-two">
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
                                    <li><i className="far fa-check"></i> Create Unique Websites</li>
                                    <li><i className="far fa-check"></i> Automate Your Busy Work</li>
                                    <li><i className="far fa-check"></i> Optimize All Your Efforts</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-8 col-sm-9">
                            <div className="pricing-table pricing-table-two featured-plan">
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
                                    <li><i className="far fa-check"></i> Create Unique Websites</li>
                                    <li><i className="far fa-check"></i> Automate Your Busy Work</li>
                                    <li><i className="far fa-check"></i> Optimize All Your Efforts</li>
                                    <li><i className="far fa-check"></i> Centralized Teams</li>
                                    <li><i className="far fa-check"></i> Shareable Team Libraries</li>
                                </ul>

                                <span className="featured-label">
                                    Popular
                                </span>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-7 col-sm-8">
                            <div className="pricing-table pricing-table-two">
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
                                    <li><i className="far fa-check"></i> Create Unique Websites</li>
                                    <li><i className="far fa-check"></i> Automate Your Busy Work</li>
                                    <li><i className="far fa-check"></i> Centralized Teams</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Pricing Section End ======-->
        
            <!--====== Call To Action Start ======--> */}
            <section className="call-to-action style-two bg-color-secondary">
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
                            <Link to="#" className="template-btn bordered-white">Let’s Talk SEO Expertise <i className="far fa-long-arrow-right"></i></Link>
                        </div>
                    </div>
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

export default Index_3;