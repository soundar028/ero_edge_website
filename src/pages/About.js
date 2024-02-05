import React from "react";
import { Link } from "react-router-dom"
import { useEffect, useState } from "react";
import Preloaders from "../components/Preloaders";
import Faqexample from "../components/Faqexample";
import 'react-accessible-accordion/dist/fancy-example.css';
import {
    Accordion,
    AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel,
} from 'react-accessible-accordion';
// import Hamburgers from "../components/Hamburgers";

function About() {

    const [isMenuOpen, setMenuOpen] = useState(false);
    const [isSubMenuOpen, setSubMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!isMenuOpen);
        // Close submenu when main menu is toggled
        setSubMenuOpen(false);
    };

    const toggleSubMenu = () => {
        setSubMenuOpen(!isSubMenuOpen);
    };
    const closeMenu = () => {
        setMenuOpen(false);
    };

    {/*landing page opens at the top of the page*/ }
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (


        <div>
            {/* <!--====== Start Preloader ======--> */}
            <Preloaders />
            {/* <!--====== End Preloader ======-->  */}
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
                                        <Link to="#">Services</Link>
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
                                        <Link to="/About" className="active">About Us</Link>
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
                                    {/* Mobile-menu */}
                                    <div className="#" onClick={toggleMenu}>
                                        <div className="navbar-toggler">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                    </div>
                                    {isMenuOpen && (
                                        <div className=" mobile-slide-panel-1 slide-panel-1 ">
                                            <div className="panel-inner">
                                                <div className="custom-close-button" onClick={closeMenu}>
                                                    <i className="fal fa-times"></i>
                                                </div>
                                                <div className="custom-panel-logo">
                                                    <img src="assets/img/logo.png" alt="" />
                                                </div>
                                                <div>
                                                    <nav className="mobile-menu">
                                                        <ul>
                                                            <li>
                                                                <Link to="/Home">Home</Link>
                                                            </li>
                                                            <li>
                                                                <Link to="#" onClick={toggleSubMenu}>Services</Link>
                                                                {isSubMenuOpen && (
                                                                    <ul className="custom-submenu">
                                                                        <li><Link to="/Software">Software Development</Link></li>
                                                                        <li><Link to="/Web_app">Web Application Development</Link></li>
                                                                        <li><Link to="/Mobile_app">Mobile Application Development</Link></li>
                                                                        <li><Link to="/AI">Artificial Intelligence(AI)</Link></li>
                                                                        <li><Link to="/ML">Machine Learning (ML)</Link></li>
                                                                        <li><Link to="/Digital">Digital Marketing</Link></li>
                                                                    </ul>
                                                                )}
                                                            </li>
                                                            <li>
                                                                <Link to="/Careers">Careers</Link>
                                                            </li>
                                                            <li>
                                                                <Link to="/About" className="active">About us</Link>
                                                            </li>
                                                        </ul>
                                                        <div>
                                                            <Link to="/Contact" className="template-btn" style={{ marginLeft: "25px", marginTop: "5px" }}>
                                                                Contact Us
                                                                <i className="far fa-long-arrow-right"></i>
                                                            </Link>
                                                        </div>
                                                    </nav>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                </li>
                            </ul>
                        </div>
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
                                    <Link to="/Home">Home</Link>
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
                                    <h2 className="title">Welcome to Ero Edge Technologies – Shaping Digital Excellence</h2>
                                    <span className="tagline">At Ero Edge Technologies, we are more than a software development company; we are architects of innovation and pioneers of cutting-edge solutions. Since our inception, we have been dedicated to pushing the boundaries of what's possible in the digital landscape.</span>
                                </div>
                                <div className="feature-lists">
                                    <div className="simple-icon-box icon-left wow fadeInUp mb-30">
                                        <div className="icon">
                                            <i className="flaticon-crop"></i>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">Our Story</h4>
                                            <p>Founded on the belief that technology should be a catalyst for positive change, Ero Edge Technologies began its journey with a vision to revolutionize the way businesses leverage digital solutions. Over the years, we have evolved, grown, and adapted, but our commitment to innovation and client success remains unwavering.</p>
                                        </div>
                                    </div>
                                    <div className="simple-icon-box icon-left wow fadeInUp mb-30">
                                        <div className="icon">
                                            <i className="flaticon-crop"></i>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">Our Mission</h4>
                                            <p>Our mission is to empower businesses with transformative digital solutions that drive growth, efficiency, and a competitive edge. We strive to be at the forefront of technological advancements, delivering solutions that not only meet current needs but anticipate future challenges.</p>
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
                            <h2 className="title">What Sets Us Apart</h2>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                <div className="iconic-box icon-left bg-white mt-30">
                                    <div className="icon">
                                        <i className="fal fa-desktop-alt"></i>
                                    </div>
                                    <div className="content">
                                        <h5 className="title">
                                            Innovation at the Core
                                        </h5>
                                        <p>We embrace creativity and innovation, weaving them into the fabric of our solutions to provide a unique and impactful digital experience.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                <div className="iconic-box icon-left bg-white mt-30">
                                    <div className="icon">
                                        <i className="fal fa-desktop-alt"></i>
                                    </div>
                                    <div className="content">
                                        <h5 className="title">
                                            Client-Centric Approach
                                        </h5>
                                        <p>Your success is our priority. We believe in building lasting partnerships, working collaboratively to understand your goals and deliver solutions that exceed expectations.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-6 wow fadeInUp" style={{ display: "flex" }}>
                                <div className="iconic-box icon-left bg-white mt-30">
                                    <div className="icon">
                                        <i className="fal fa-desktop-alt"></i>
                                    </div>
                                    <div className="content">
                                        <h5 className="title">
                                            <Link to="/Service_details">Expertise Across Domains</Link>
                                        </h5>
                                        <p>From software and web application development to AI, ML, and digital marketing, our diverse expertise allows us to offer comprehensive solutions tailored to your specific needs.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* <!--====== Service Section End ======--> */}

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
            {/* <!--====== Counter Section End ======--> */}

            {/* <!--====== Faq Section Start ======--> */}
            {/* <section className="faq-section section-gap">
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
                                    <h2 className="title">Our Team</h2>
                                    <span className="tagline">Behind every successful project is a team of dedicated and passionate individuals. Our diverse team of developers, designers, and strategists bring a wealth of experience and expertise to the table, ensuring that every project is a success story.</span>
                                </div>
                                <div className="section-heading mb-30">
                                    <h2 className="title">Our commitment</h2>
                                </div>
                                <div className="accordion accordion-bordered" id="accordionFaqOne">
                                    <div className="accordion-item accordion-active">
                                        <h5 className="accordion-title collapsed" data-toggle="collapse" data-target="#accordion-1">
                                            Quality Assurance
                                        </h5>
                                        <div id="accordion-1" className="collapse show" data-parent="#accordionFaqOne">
                                            <div className="accordion-content">
                                                Rigorous testing and quality assurance processes ensure that every product we deliver meets the highest standards.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item">
                                        <h5 className="accordion-title collapsed" data-toggle="collapse" data-target="#accordion-2">
                                            Timely Delivery
                                        </h5>
                                        <div id="accordion-2" className="collapse" data-parent="#accordionFaqOne">
                                            <div className="accordion-content">
                                                We understand the value of time in the fast-paced digital world. Our commitment to deadlines ensures that your projects are delivered on schedule.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item">
                                        <h5 className="accordion-title collapsed" data-toggle="collapse" data-target="#accordion-3">
                                            Continuous Improvement
                                        </h5>
                                        <div id="accordion-3" className="collapse" data-parent="#accordionFaqOne">
                                            <div className="accordion-content">
                                                Technology evolves, and so do we. We are committed to staying at the forefront of industry trends, bringing the latest innovations to your projects.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}
            {/* <!--====== Faq Section Start ======--> */}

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
                                    <h2 className="title">Our Team</h2>
                                    <span className="tagline">Behind every successful project is a team of dedicated and passionate individuals. Our diverse team of developers, designers, and strategists bring a wealth of experience and expertise to the table, ensuring that every project is a success story.</span>
                                </div>
                                <div className="section-heading mb-30">
                                    <h2 className="title">Our commitment</h2>
                                </div>
                                {/* <div className="accordion accordion-bordered" id="accordionFaqOne">
                                    <Accordion>
                                        <div className="accordion-item accordion-active">

                                            <AccordionItem>
                                                <AccordionItemHeading>
                                                    <AccordionItemButton>
                                                        <h5 style={{ display: 'flex',paddingLeft:'25px', marginTop : '-30px', justifyContent: 'flex-end'}}>
                                                            Quality Assurance
                                                        </h5>
                                                    </AccordionItemButton>
                                                </AccordionItemHeading>
                                                <AccordionItemPanel>
                                                    <p>
                                                        Rigorous testing and quality assurance processes ensure that every product we deliver meets the highest standards.
                                                    </p>
                                                </AccordionItemPanel>
                                            </AccordionItem>
                                            
                                            <AccordionItem>
                                                <AccordionItemHeading>
                                                    <AccordionItemButton>
                                                        <h5 style={{ display: 'flex',paddingLeft:'25px', marginTop : '-30px', justifyContent: 'flex-end'}}>
                                                            Timely Delivery
                                                        </h5>
                                                    </AccordionItemButton>
                                                </AccordionItemHeading>
                                                <AccordionItemPanel>
                                                    <p>
                                                        We understand the value of time in the fast-paced digital world. Our commitment to deadlines ensures that your projects are delivered on schedule.
                                                    </p>
                                                </AccordionItemPanel>
                                            </AccordionItem>

                                            <AccordionItem>
                                            <AccordionItemHeading >
                                                <AccordionItemButton>
                                                    <h5 style={{ display: 'flex',paddingLeft:'25px', marginTop : '-30px', justifyContent: 'flex-end'}}>
                                                        Continuous Improvement
                                                    </h5>
                                                </AccordionItemButton>
                                            </AccordionItemHeading>
                                            <AccordionItemPanel>
                                                <p>
                                                    Technology evolves, and so do we. We are committed to staying at the forefront of industry trends, bringing the latest innovations to your projects.
                                                </p>
                                            </AccordionItemPanel>
                                        </AccordionItem>
                                        </div>
                                    </Accordion>
                                </div> */}

                                <Accordion>
                                    <div className="accordion-active">

                                        <AccordionItem className="accordion-item">
                                            <AccordionItemHeading>
                                                <AccordionItemButton style={{ backgroundColor: "rgb(38, 103, 255, 0.07)" }}>
                                                    <h5 style={{ display: 'flex', paddingLeft: '25px', marginTop: '-30px', fontSize: '18px' }}>
                                                        Quality Assurance
                                                    </h5>
                                                </AccordionItemButton>
                                            </AccordionItemHeading>
                                            <AccordionItemPanel>
                                                <p className="accordion-content">
                                                    Rigorous testing and quality assurance processes ensure that every product we deliver meets the highest standards.
                                                </p>
                                            </AccordionItemPanel>
                                        </AccordionItem>

                                        <AccordionItem className="accordion-item">
                                            <AccordionItemHeading>
                                                <AccordionItemButton style={{ backgroundColor: "rgb(38, 103, 255, 0.07)" }}>
                                                    <h5 style={{ display: 'flex', paddingLeft: '25px', marginTop: '-30px', fontSize: '18px' }}>
                                                        Timely Delivery
                                                    </h5>
                                                </AccordionItemButton>
                                            </AccordionItemHeading>
                                            <AccordionItemPanel>
                                                <p className="accordion-content">
                                                    We understand the value of time in the fast-paced digital world. Our commitment to deadlines ensures that your projects are delivered on schedule.
                                                </p>
                                            </AccordionItemPanel>
                                        </AccordionItem>

                                        <AccordionItem className="accordion-item">
                                            <AccordionItemHeading >
                                                <AccordionItemButton style={{ backgroundColor: "rgb(38, 103, 255, 0.07)" }}>
                                                    <h5 style={{ display: 'flex', paddingLeft: '25px', marginTop: '-30px', fontSize: '18px' }}>
                                                        Continuous Improvement
                                                    </h5>
                                                </AccordionItemButton>
                                            </AccordionItemHeading>
                                            <AccordionItemPanel>
                                                <p className="accordion-content">
                                                    Technology evolves, and so do we. We are committed to staying at the forefront of industry trends, bringing the latest innovations to your projects.
                                                </p>
                                            </AccordionItemPanel>
                                        </AccordionItem>
                                    </div>
                                </Accordion>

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
                                        <li><Link to="/About">About Us</Link></li>
                                        <li><Link to="#">Privacy & Policy</Link></li>
                                        <li><Link to="/Careers">Need a Career?</Link></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12">
                                <div className="widget">
                                    <h4 className="widget-title">Follow</h4>
                                    <ul className="social-links">
                                        <li><Link to="#"><i className="fab fa-facebook-square"></i></Link></li>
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

    );
}

export default About;