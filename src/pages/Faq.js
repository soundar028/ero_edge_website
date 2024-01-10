import React from "react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Faq() {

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
                        {/* <!--====== End Preloader ======-->
        
            <!--====== Start Header ======--> */}
                        <header class="template-header absolute-header navbar-left sticky-header">
                            <div class="topbar">
                                <p>Let's make something great together.</p>
                            </div>
                            <div class="container">
                                <div class="header-inner">
                                    <div class="header-left">
                                        <div class="site-logo">
                                            <Link to="/Index">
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
                                    <div class="header-right">
                                        <ul class="header-extra">
                                            <li class="header-btns d-none d-sm-block">
                                                <Link to="/Contact" class="template-btn">
                                                    Contact Us
                                                    <i class="far fa-long-arrow-right"></i>
                                                </Link>
                                            </li>
                                            <li class="d-xl-none">
                                                <div class="navbar-toggler">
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
                            <div class="slide-panel mobile-slide-panel">
                                <div class="panel-overlay"></div>
                                <div class="panel-inner">
                                    <div class="panel-logo">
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
                                    <Link to="#" class="panel-close">
                                        <i class="fal fa-times"></i>
                                    </Link>
                                </div>
                            </div>
                        </header>
                        {/* <!--====== End Header ======-->
        
            <!--====== Page Title Area Start ======--> */}
                        <section class="page-title-area">
                            <div class="container">
                                <div class="row align-items-center">
                                    <div class="col-md-6">
                                        <h2 class="page-title">Faq</h2>
                                    </div>
                                    <div class="col-md-6">
                                        <ul class="breadcrumb-nav">
                                            <li><Link to="/Index">Home</Link></li>
                                            <li>Faq</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Page Title Area End ======-->
        
            <!--====== Faq Section Start ======--> */}
                        <section class="faq-section section-gap-top">
                            <div class="container">
                                <div class="row justify-content-center">
                                    <div class="col-lg-10">
                                        <div class="section-heading text-center mb-50">
                                            <h2 class="title">Our Asked Questions</h2>
                                            <span class="tagline">Best SEO Optimization Agency</span>
                                        </div>
                                        <div class="accordion" id="accordionFaqOne">
                                            <div class="accordion-item accordion-active">
                                                <h5 class="accordion-title collapsed" data-toggle="collapse" aria-expanded="true" data-target="#accordion-1">
                                                    How do I get started with Ero Edge Technologies ?
                                                </h5>
                                                <div id="accordion-1" class="collapse show" data-parent="#accordionFaqOne">
                                                    <div class="accordion-content">
                                                        Getting started is simple. Reach out to us through our contact form, and one of our dedicated team members will connect with you promptly to discuss your requirements and outline the next steps.
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="accordion-item">
                                                <h5 class="accordion-title collapsed" data-toggle="collapse" aria-expanded="false" data-target="#accordion-2">
                                                    What industries does Ero Edge Technologies serve ?
                                                </h5>
                                                <div id="accordion-2" class="collapse" data-parent="#accordionFaqOne">
                                                    <div class="accordion-content">
                                                        Ero Edge Technologies caters to a diverse range of industries, including healthcare, finance, e-commerce, and more. Our expertise allows us to tailor solutions to meet the unique challenges of each sector.
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="accordion-item">
                                                <h5 class="accordion-title collapsed" data-toggle="collapse" aria-expanded="false" data-target="#accordion-3">
                                                    What sets Ero Edge apart from other software development companies ?
                                                </h5>
                                                <div id="accordion-3" class="collapse" data-parent="#accordionFaqOne">
                                                    <div class="accordion-content">
                                                        At Ero Edge, we stand out through our commitment to innovation, a client-centric approach, and expertise across various domains. Our focus on quality, timely delivery, and continuous improvement sets us apart in the competitive landscape.
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="accordion-item">
                                                <h5 class="accordion-title" data-toggle="collapse" aria-expanded="false" data-target="#accordion-4">
                                                    How do you ensure the security of our data and information ?
                                                </h5>
                                                <div id="accordion-4" class="collapse" data-parent="#accordionFaqOne">
                                                    <div class="accordion-content">
                                                        We prioritize the security of your data. Ero Edge Technologies implements robust security measures at every stage of the development process, ensuring the confidentiality and integrity of your information.
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="accordion-item">
                                                <h5 class="accordion-title" data-toggle="collapse" aria-expanded="false" data-target="#accordion-5">
                                                    What is the typical timeline for completing a software development project?
                                                </h5>
                                                <div id="accordion-5" class="collapse" data-parent="#accordionFaqOne">
                                                    <div class="accordion-content">
                                                        Project timelines can vary based on the complexity and scope of the project. During our initial discussions, we'll provide you with a detailed timeline based on your requirements. Our commitment to timely delivery ensures your project progresses efficiently.
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Faq Section End ======-->
        
            <!--====== Consultation Section Start ======--> */}
                        <section class="consultation-section section-gap section-blob-bg-six">
                            <div class="container">
                                <div class="content-boxed">
                                    <div class="content-left">
                                        <div class="consultation-form-img">
                                            <img src="assets/img/consultation-img.jpg" alt="Consultation" class="rounded" />
                                        </div>
                                    </div>
                                    <div class="content-right">
                                        <div class="consultation-form consultation-style-two">
                                            <h3 class="title">Free Consultation</h3>
                                            <p class="subtitle">Get More SEO Updates</p>
                                            <form action="#">
                                                <div class="input-field">
                                                    <input type="text" placeholder="Full Name" />
                                                </div>
                                                <div class="input-field">
                                                    <input type="text" placeholder="Email Address" />
                                                </div>
                                                <div class="input-field">
                                                    <input type="text" placeholder="Phone Number" />
                                                </div>
                                                <div class="input-field">
                                                    <select>
                                                        <option value="1" disabled selected>Subject</option>
                                                        <option value="2">Subject One</option>
                                                        <option value="3">Subject Two</option>
                                                        <option value="4">Subject Three</option>
                                                    </select>
                                                </div>
                                                <div class="input-field">
                                                    <button type="submit" class="template-btn">Get Consultations <i class="far fa-long-arrow-right"></i></button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Consultation Section End ======-->
        
            <!--====== Call To Action Start ======--> */}
                        <section class="call-to-action bg-color-secondary section-animate-icons">
                            <div class="container">
                                <div class="row align-items-center justify-content-center">
                                    <div class="col-lg-5 order-lg-last">
                                        <div class="cta-illustrations text-center text-lg-right content-mb-md-50">
                                            <img src="assets/img/cta-illustrations.png" alt="cta-illustrations" class="animate-float-bob-y" />
                                        </div>
                                    </div>
                                    <div class="col-lg-7 col-md-10">
                                        <div class="cta-content">
                                            <h2 class="title">Ready To Get Our Professional IT Service Solutions ? </h2>
                                            <p class="subtitle">25 Years Of Experience We Provide SEO Services</p>

                                            <p class="cta-note">Get Every Single Updates</p>
                                            <Link to="#" class="template-btn">Let’s Talk SEO Expertise <i class="far fa-long-arrow-right"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* <!-- Animate Icons --> */}
                            <div class="animate-icons">
                                <img src="assets/img/shape/dots-circle.png" alt="Icon" class="dots-circle" />
                            </div>
                            <div class="cta-shape">
                                <img src="assets/img/shape/cta-shape.png" alt="Shape" />
                            </div>
                        </section>
                        {/* <!--====== Call To Action End ======-->
        
            <!--====== Template Footer Start ======--> */}
                        <footer class="template-footer">
                            <div class="container">
                                <div class="footer-widgets-area">
                                    <div class="row">
                                        <div class="col-lg-3 col-md-6 col-sm-12">
                                            <div class="widget contact-widget">
                                                <h4 class="widget-title">Contact Us</h4>
                                                <div class="contact-content">
                                                    <div class="phone-number">
                                                        <span>Phone Number</span>
                                                        <Link to="tel:+01234567899">
                                                            <i class="far fa-phone"></i>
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
                                        <div class="col-lg-3 col-md-6 col-sm-6">
                                            <div class="widget nav-widget pl-lg-4">
                                                <h4 class="widget-title">Quick Link</h4>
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
                                        <div class="col-lg-2 col-md-6 col-sm-6">
                                            <div class="widget nav-widget">
                                                <h4 class="widget-title">Support</h4>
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
                                        <div class="col-lg-4 col-md-6 col-sm-12">
                                            <div class="widget newsletters-widget pl-xl-4">
                                                <h4 class="widget-title">Newsletters</h4>
                                                <p>
                                                    Dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt
                                                </p>
                                                <div class="newsletter-form">
                                                    <form action="#">
                                                        <input type="email" placeholder="Email Address" />
                                                        <button type="submit">Sign Up <i class="far fa-long-arrow-right"></i></button>
                                                    </form>
                                                </div>
                                                <ul class="social-links">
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
                                <div class="copyright-box">
                                Copyright @ 2023 All Right Reserve, Share By <Link to="https://eroedgetechnologies.com/">EroEdge</Link>
                                </div>
                            </div>
                        </footer>

                        {/* <!--====== Template Footer End ======--> */}

                    </div>

            }
        </div>
    )
}

export default Faq;