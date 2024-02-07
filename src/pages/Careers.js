import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Preloaders from "../components/Preloaders";


function Careers() {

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

            {/*<!--====== Start Header ======--> */}
            <header className="template-header absolute-header navbar-left header-gradient-bg sticky-header">
                <div className="container">
                    <div className="header-inner">
                        <div className="header-left">
                            <div className="site-logo">
                                <Link to="/Home">
                                <img src="assets/img/ero_edge_logo.webp" alt="ero_edge_logo" className="custom_logo_design"/>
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
                                            <li><Link to="/AI">Artificial Intelligence (AI)</Link></li>
                                            <li><Link to="/ML">Machine Learning (ML)</Link></li>
                                            <li><Link to="/Digital">Digital Marketing</Link></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link to="/Careers" className="active">Careers</Link>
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
                                       {/* Mobile-menu */}
                                <div className="#" onClick={toggleMenu}>
                                <div className="navbar-toggler"  style={{ width:'45px', height: '40px'}}>
                                            <span style={{marginTop :'-2px'}}></span>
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
                                                <img src="assets/img/ero_edge_logo.webp" alt="ero_edge_logo" className="custom_logo_menu_design"/>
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
                                                                <Link to="/Careers" className="active">Careers</Link>
                                                            </li>
                                                            <li>
                                                                <Link to="/About">About us</Link>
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
                            <h2 className="page-title">Careers</h2>
                        </div>
                        <div className="col-md-6">
                            <ul className="breadcrumb-nav">
                                <li><Link to="/Home">Home</Link></li>
                                <li>Careers</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Page Title Area End ======-->
        
            <!--====== Careers Info Start ======--> */}
            <section className="contact-info-section section-gap bg-cover-center" style={{ backgroundImage: "url(assets/img/shape/blob-shape-5.png)" }}>
                <div className="container">
                    <div className="row justify-content-lg-between justify-content-center">
                        <div className="col-xl-5 col-lg-6 col-md-10">
                            <div className="section-heading mb-30">
                                <h2 className="title">Learn and Grow As A Ero Edge!</h2>
                                <br></br>
                                <p style={{ color: "whitesmoke" }}>Unleash your full potential at Ero Edge Technologies in the company
                                    of an impeccably talented team, and with the constant support of our experienced leadership.</p>
                            </div>
                            {/* <!--====== Open position Section Start ======--> */}
                            <section className="service-section">
                                <div className="container">
                                    <div className="section-heading mb-30" style={{ marginBottom: "-10px" }}>
                                        <h2 className="title">Explore Open Positions!</h2>
                                    </div>
                                    <div className="row align-items-center justify-content-center" >
                                        <div className="col-lg-15">
                                            <div className="row service-boxes justify-content-center">
                                                <div className="col-md-6 col-sm-8 col-11">
                                                    <div className="fancy-iconic-box no-hover-effect mt-30" style={{ display: 'flex' }}>
                                                        <h4 className="title">Artificial Intelligence</h4>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-8 col-11">
                                                    <div className="fancy-iconic-box no-hover-effect mt-30" style={{ display: 'flex' }}>
                                                        <h4 className="title">Machine Learning</h4>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-8 col-11">
                                                    <div className="fancy-iconic-box no-hover-effect mt-30" style={{ display: 'flex' }}>
                                                        <h4 className="title">Mobile application</h4>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-8 col-11">
                                                    <div className="fancy-iconic-box no-hover-effect mt-30" style={{ display: 'flex' }}>
                                                        <h4 className="title">Web application</h4>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-8 col-11">
                                                    <div className="fancy-iconic-box no-hover-effect mt-30" style={{ display: 'flex' }}>
                                                        <h4 className="title">Third party application</h4>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            {/* <!--====== Open Position Section End ======--> */}
                        </div>
                        <div className="col-lg-5 col-md-9">
                            <div className="contact-img text-lg-right text-center content-mt-md-50">
                                <img src="assets/img/illustrations/about-illustration.png" alt="about-illustration" className="animate-float-bob-y" />
                            </div>
                            <div className="section-heading mb-30 section-gap">
                                <div className="container">
                                    <div className="section-heading mb-30" style={{ marginTop: '-20px', marginBottom: "-20px" }}>
                                        <h2 style={{ color: "whitesmoke" }}>Our Values</h2>
                                    </div>
                                    <div className="row align-items-center justify-content-center" >
                                        <div className="col-lg-12">
                                            <div className="row service-boxes justify-content-center">
                                                <div className="col-md-6 col-sm-8 col-11">
                                                    <div className="iconic-box no-hover-effect mt-30 color-2" style={{ display: 'flex' }}>
                                                        <h4>Work-life Balance</h4>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-8 col-11">
                                                    <div className="iconic-box no-hover-effect mt-30 color-3" style={{ display: 'flex' }}>
                                                        <h4>Growth Oriented</h4>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-8 col-11">
                                                    <div className="iconic-box no-hover-effect mt-30 color-4" style={{ display: 'flex' }}>
                                                        <h4>Teamwork</h4>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Careers Info End ======-->
        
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

            {/*<!--====== Call To Action Start ======--> */}
            <section className="call-to-action bg-color-secondary section-animate-icons" style={{ marginTop: "-30px" }}>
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
                                        483, 3rdFloor, Block.No:18  <br /> Laakini Towers, Vasuki Street, <br />Erode.
                                        </p>
                                        <p>
                                            <Link to="mailto:support@eroedgetechnologies.com">support@eroedgetechnologies.com</Link>
                                            <i className="far fa-phone">  +91 9698143213</i>   
                                        </p>
                                        <img src="assets/img/ero_edge_logo.webp" alt="ero_edge_logo" className="custom_logo_footer_design"/>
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
                                        <li><Link to="/AI">Artificial Intelligence (AI)</Link></li>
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
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12">
                                <div className="widget">
                                    <h4 className="widget-title">Follow</h4>
                                    <ul className="social-links">
                                    <li><Link to="https://www.linkedin.com/company/ero-edge-technologies-private-limited"><i className="fab fa-linkedin"></i></Link></li>
                                        <li><Link to="#"><i className="fab fa-facebook-square"></i></Link></li>
                                        <li><Link to="#"><i className="fab fa-instagram"></i></Link></li>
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

export default Careers;