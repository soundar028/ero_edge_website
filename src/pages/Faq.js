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
                        <header className="template-header absolute-header navbar-left sticky-header">
                            <div className="topbar">
                                <p>Let's make something great together.</p>
                            </div>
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
                                        <h2 className="page-title">Faq</h2>
                                    </div>
                                    <div className="col-md-6">
                                        <ul className="breadcrumb-nav">
                                            <li><Link to="/Home">Home</Link></li>
                                            <li>Faq</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Page Title Area End ======-->
        
            <!--====== Faq Section Start ======--> */}
                        <section className="faq-section section-gap-top">
                            <div className="container">
                                <div className="row justify-content-center">
                                    <div className="col-lg-10">
                                        <div className="section-heading text-center mb-50">
                                            <h2 className="title">Our Asked Questions</h2>
                                            <span className="tagline">Best SEO Optimization Agency</span>
                                        </div>
                                        <div className="accordion" id="accordionFaqOne">
                                            <div className="accordion-item accordion-active">
                                                <h5 className="accordion-title collapsed" data-toggle="collapse" aria-expanded="true" data-target="#accordion-1">
                                                    How do I get started with Ero Edge Technologies ?
                                                </h5>
                                                <div id="accordion-1" className="collapse show" data-parent="#accordionFaqOne">
                                                    <div className="accordion-content">
                                                        Getting started is simple. Reach out to us through our contact form, and one of our dedicated team members will connect with you promptly to discuss your requirements and outline the next steps.
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="accordion-item">
                                                <h5 className="accordion-title collapsed" data-toggle="collapse" aria-expanded="false" data-target="#accordion-2">
                                                    What industries does Ero Edge Technologies serve ?
                                                </h5>
                                                <div id="accordion-2" className="collapse" data-parent="#accordionFaqOne">
                                                    <div className="accordion-content">
                                                        Ero Edge Technologies caters to a diverse range of industries, including healthcare, finance, e-commerce, and more. Our expertise allows us to tailor solutions to meet the unique challenges of each sector.
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="accordion-item">
                                                <h5 className="accordion-title collapsed" data-toggle="collapse" aria-expanded="false" data-target="#accordion-3">
                                                    What sets Ero Edge apart from other software development companies ?
                                                </h5>
                                                <div id="accordion-3" className="collapse" data-parent="#accordionFaqOne">
                                                    <div className="accordion-content">
                                                        At Ero Edge, we stand out through our commitment to innovation, a client-centric approach, and expertise across various domains. Our focus on quality, timely delivery, and continuous improvement sets us apart in the competitive landscape.
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="accordion-item">
                                                <h5 className="accordion-title" data-toggle="collapse" aria-expanded="false" data-target="#accordion-4">
                                                    How do you ensure the security of our data and information ?
                                                </h5>
                                                <div id="accordion-4" className="collapse" data-parent="#accordionFaqOne">
                                                    <div className="accordion-content">
                                                        We prioritize the security of your data. Ero Edge Technologies implements robust security measures at every stage of the development process, ensuring the confidentiality and integrity of your information.
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="accordion-item">
                                                <h5 className="accordion-title" data-toggle="collapse" aria-expanded="false" data-target="#accordion-5">
                                                    What is the typical timeline for completing a software development project?
                                                </h5>
                                                <div id="accordion-5" className="collapse" data-parent="#accordionFaqOne">
                                                    <div className="accordion-content">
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
                        <section className="consultation-section section-gap section-blob-bg-six">
                            <div className="container">
                                <div className="content-boxed">
                                    <div className="content-left">
                                        <div className="consultation-form-img">
                                            <img src="assets/img/consultation-img.jpg" alt="Consultation" className="rounded" />
                                        </div>
                                    </div>
                                    <div className="content-right">
                                        <div className="consultation-form consultation-style-two">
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
                            </div>
                        </section>
                        {/* <!--====== Consultation Section End ======-->
        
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
                                            <h2 className="title">Ready To Get Our Professional IT Service Solutions ? </h2>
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