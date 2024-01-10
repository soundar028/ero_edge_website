import React from "react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";


function Digital() {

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
                                                    <Link to="/Home">Home</Link>
                                                </li>
                                                <li>
                                                    <Link to="/#" className="active">Services</Link>
                                                    <ul className="submenu">
                                                        <li><Link to="/Custom_soft">Custom S/W Development</Link></li>
                                                        <li><Link to="/Web_and_app">Web & Mobile App Development</Link></li>
                                                        <li><Link to="/UX_service">UX as Service</Link></li>
                                                        <li><Link to="/Set_us">What Set Us Apart</Link></li>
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
                                                    <li><Link to="/Custom_soft">Custom S/W Development</Link></li>
                                                    <li><Link to="/Web_and_app">Web & Mobile App Development</Link></li>
                                                    <li><Link to="/UX_service">UX as Service</Link></li>
                                                    <li><Link to="/Set_us">What Set Us Apart</Link></li>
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
                                        <h2 className="page-title">Service Details</h2>
                                    </div>
                                    <div className="col-md-6">
                                        <ul className="breadcrumb-nav">
                                            <li><Link to="/Home">Home</Link></li>
                                            <li>Service Details</li>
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
                                                <h2 className="title">We’re Very Experience In Digital marketing</h2>
                                                <span className="tagline">Best SEO Optimization Agency</span>
                                            </div>
                                            <ul className="icon-bordered-list">
                                                <li className="wow fadeInUp" data-wow-delay="0.3s">
                                                    <div className="icon">
                                                        <i className="fal fa-desktop-alt"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h5 className="title">Web Development</h5>
                                                        <p>Consectetur adipi scing elit sed eiusmod tempor</p>
                                                    </div>
                                                </li>
                                                <li className="wow fadeInUp" data-wow-delay="0.4s">
                                                    <div className="icon">
                                                        <i className="fal fa-desktop-alt"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h5 className="title">Web Development</h5>
                                                        <p>Consectetur adipi scing elit sed eiusmod tempor</p>
                                                    </div>
                                                </li>
                                                <li className="wow fadeInUp" data-wow-delay="0.5s">
                                                    <div className="icon">
                                                        <i className="fal fa-desktop-alt"></i>
                                                    </div>
                                                    <div className="content">
                                                        <h5 className="title">Web Development</h5>
                                                        <p>Consectetur adipi scing elit sed eiusmod tempor</p>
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
                                    <h2 className="title">How To Manage Digital Solutions</h2>
                                    <span className="tagline">Best SEO Optimization Agency</span>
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
                                                    <span className="process-count">step 01</span>
                                                    <h2 className="title">
                                                        Analysis Project
                                                    </h2>
                                                    <p>
                                                        Sed ut perspiciatis unde omnis iste natus error luptatem accusantium doloremque laudantium, totam rem apeam, eaque ipsa quae illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enipsluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione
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
                                                    <span className="process-count">step 02</span>
                                                    <h2 className="title">
                                                        Drow Your Projects
                                                    </h2>
                                                    <p>
                                                        Sed ut perspiciatis unde omnis iste natus error luptatem accusantium doloremque laudantium, totam rem apeam, eaque ipsa quae illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enipsluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione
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
                                                    <span className="process-count">step 03</span>
                                                    <h2 className="title">
                                                        Project Monitoring
                                                    </h2>
                                                    <p>
                                                        Sed ut perspiciatis unde omnis iste natus error luptatem accusantium doloremque laudantium, totam rem apeam, eaque ipsa quae illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enipsluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="single-process-box wow fadeInUp" data-wow-delay="0.3s">
                                        <div className="row align-items-center justify-content-center">
                                            <div className="col-lg-6 col-sm-10 order-lg-last">
                                                <div className="process-img">
                                                    <img src="assets/img/illustrations/process-4.png" alt="" />
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="process-content">
                                                    <span className="process-count">step 04</span>
                                                    <h2 className="title">
                                                        Get Your Final Result
                                                    </h2>
                                                    <p>
                                                        Sed ut perspiciatis unde omnis iste natus error luptatem accusantium doloremque laudantium, totam rem apeam, eaque ipsa quae illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enipsluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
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

export default Digital;