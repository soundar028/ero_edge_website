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

        <div className="contact-info-section section-gap bg-cover-center" style={{ backgroundColor: "whiteSmoke" }}>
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
                                    <img src="assets/img/ero_edge_logo.webp" alt="ero_edge_logo" className="custom_logo_design" />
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
                                    <div className="navbar-toggler" style={{ width: '50px', height: '40px' }}>
                                            <span style={{ marginTop: '-2px' }}></span>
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
                                                    <img src="assets/img/ero_edge_logo.webp" alt="ero_edge_logo" className="custom_logo_menu_design" />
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
            <section className="contact-info-section section-gap" >
                <div className="container">
                    <div className="row justify-content-lg-between justify-content-center">
                        <div className="col-xl-5 col-lg-6 col-md-10">
                            <div className="section-heading mb-30" style={{ marginBottom: '-20px' }}>
                                <h2 className="title">Learn and Grow As A Ero Edge!</h2>
                                <br></br>
                                <h4 style={{ color: '#2667ff'}}>Unleash your full potential at Ero Edge Technologies in the company
                                    of an impeccably talented team, and with the constant support of our experienced leadership.</h4>
                            </div>
                            {/* <!--====== Open position Section Start ======--> */}
                        </div>
                        <div className="col-lg-6 col-md-9" style={{ marginBottom: '-50px' }}>
                            <div className="contact-img text-lg-right text-center content-mt-md-50">
                                <img src="assets/img/service_images/careers.png" alt="careers"/>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Careers Info End ======--> */}

            {/* <!--====== Openings Started ======--> */}
            <div>
                <div className="section-heading mb-30 container" >
                    <h2 className="title"> Explore Open Positions ! </h2>
                </div>
                <div className="custom_grid_container justify-content-center">
                    <div className="col-lg-5 col-md-10" style={{ backgroundColor: '#0b1460'}}>
                        <ul className="custom-icon-bordered-list">
                            <li className="wow fadeInUp" data-wow-delay="0.3s">
                                <div className="content" >
                                    <h5 className="title" style={{ color: 'white', paddingBottom: '10px' }}>Artificial Intelligence</h5>
                                    <div style={{ color: 'white', paddingBottom: '10px' }}>
                                        <i className="fal fa-map-marker-alt"> Erode</i> 
                                        <i className="fal fa-briefcase" style={{paddingLeft: '20px'}}> 1 +Years</i>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <p style={{ borderTop: '3px solid #bbb', paddingBottom: '10px', marginTop: '-30px'}}></p>
                        <Link to="mailto:support@hr@eroedgetechnologies.com" className="template-btn btn-hover-white-bg" style={{padding : '15px', marginLeft: '20px'}}>
                                Apply Now
                                <i className="far fa-long-arrow-right"></i>
                         </Link>
                    </div>
                    <div className="col-lg-5 col-md-10" style={{ backgroundColor: '#0b1460',  paddingBottom:'10px' }}>
                        <ul className="custom-icon-bordered-list">
                            <li className="wow fadeInUp" data-wow-delay="0.3s">
                                <div className="content" >
                                    <h5 className="title" style={{ color: 'white', paddingBottom: '10px' }}>Machine Learning</h5>
                                    <div style={{ color: 'white', paddingBottom: '10px' }}>
                                        <i className="fal fa-map-marker-alt"> Erode</i> 
                                        <i className="fal fa-briefcase" style={{paddingLeft: '20px'}}> 1 +Years</i>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <p style={{ borderTop: '3px solid #bbb', paddingBottom: '10px', marginTop: '-30px'}}></p>
                        <Link to="mailto:support@hr@eroedgetechnologies.com" className="template-btn btn-hover-white-bg" style={{padding : '15px', marginLeft: '20px'}}>
                                Apply Now
                                <i className="far fa-long-arrow-right"></i>
                         </Link>
                    </div>
                    <div className="col-lg-5 col-md-10" style={{ backgroundColor: '#0b1460',  paddingBottom:'10px' }}>
                        <ul className="custom-icon-bordered-list">
                            <li className="wow fadeInUp" data-wow-delay="0.3s">
                                <div className="content" >
                                    <h5 className="title" style={{ color: 'white', paddingBottom: '10px' }}>Mobile Application Development</h5>
                                    <div style={{ color: 'white', paddingBottom: '10px' }}>
                                        <i className="fal fa-map-marker-alt"> Erode</i> 
                                        <i className="fal fa-briefcase" style={{paddingLeft: '20px'}}> 1 +Years</i>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <p style={{ borderTop: '3px solid #bbb', paddingBottom: '10px', marginTop: '-30px'}}></p>
                        <Link to="mailto:support@hr@eroedgetechnologies.com" className="template-btn btn-hover-white-bg" style={{padding : '15px', marginLeft: '20px'}}>
                                Apply Now
                                <i className="far fa-long-arrow-right"></i>
                         </Link>
                    </div>
                    <div className="col-lg-5 col-md-10" style={{ backgroundColor: '#0b1460', paddingBottom:'10px'}}>
                        <ul className="custom-icon-bordered-list">
                            <li className="wow fadeInUp" data-wow-delay="0.3s">
                                <div className="content" >
                                    <h5 className="title" style={{ color: 'white', paddingBottom: '10px' }}>Web Application Development</h5>
                                    <div style={{ color: 'white', paddingBottom: '10px' }}>
                                        <i className="fal fa-map-marker-alt"> Erode</i> 
                                        <i className="fal fa-briefcase" style={{paddingLeft: '20px'}}> 1 +Years</i>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <p style={{ borderTop: '3px solid #bbb', paddingBottom: '10px', marginTop: '-30px'}}></p>
                        <Link to="mailto:support@hr@eroedgetechnologies.com" className="template-btn btn-hover-white-bg" style={{padding : '15px', marginLeft: '20px'}}>
                                Apply Now
                                <i className="far fa-long-arrow-right"></i>
                         </Link>
                    </div>
                    <div className="col-xl-5 col-lg-4 col-md-10" style={{ backgroundColor: '#0b1460', paddingBottom:'10px'}}>
                        <ul className="custom-icon-bordered-list">
                            <li className="wow fadeInUp" data-wow-delay="0.3s">
                                <div className="content" >
                                    <h5 className="title" style={{ color: 'white', paddingBottom: '10px' }}>Third Party Aplication</h5>
                                    <div style={{ color: 'white', paddingBottom: '10px' }}>
                                        <i className="fal fa-map-marker-alt"> Erode</i> 
                                        <i className="fal fa-briefcase" style={{paddingLeft: '20px'}}> 1 +Years</i>
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <p style={{ borderTop: '3px solid #bbb', paddingBottom: '10px', marginTop: '-30px'}}></p>
                        <Link to="mailto:support@hr@eroedgetechnologies.com" className="template-btn btn-hover-white-bg" style={{padding : '15px', marginLeft: '20px'}}>
                                Apply Now
                                <i className="far fa-long-arrow-right"></i>
                         </Link>
                    </div>
                </div>

            </div>
            {/* <!--====== Openings Position End ======-->

             {/* <!--====== Core Value Section Start ======--> */}
            <div>
                <div className="section-heading mb-30 container">
                    <h2 className="title">Our Core Values</h2>
                </div>
                <section className="counter-section counter-boxed bg-cover-center" style={{ backgroundColor: "whiteSmoke"}}>
                    <div className="container bg-color-primary section-wave-bg">
                        <div className="counter-items row justify-content-lg-between justify-content-center">
                            <div className="col-xl-4 col-lg-3 col-sm-5">
                                <div className="counter-item counter-white mt-40">
                                    <h2 style={{ color: 'white' }}>Transparency</h2>
                                    <h6>Foster customer loyality and confidence</h6>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-3 col-sm-5">
                                <div className="counter-item counter-white mt-40">
                                    <h2 style={{ color: 'white' }}>Togetherness</h2>
                                    <h6>Binds the team and give us strength</h6>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-3 col-sm-5">
                                <div className="counter-item counter-white mt-40">
                                    <h2 style={{ color: 'white' }}>Trust</h2>
                                    <h6>Foundation to nurture meaningful relationships</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            {/* <!--====== Core Value Section End ======--> */}

            {/*<!--====== Call To Action Start ======--> */}
            <section className="call-to-action bg-color-secondary section-animate-icons">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-lg-5 order-lg-last">
                            <div className="cta-illustrations text-center text-lg-right content-mb-md-50">
                                <img src="assets/img/illustrations/cta-illustrations.png" alt="cta-illustrations" />
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-10">
                            <div className="cta-content">
                            <h2 className="title">Explore our customized development service solutions for professional results. Are you prepared to enhance your online presence ? </h2>
                                <Link to="/About" className="template-btn">Get in Touch ! <i className="far fa-long-arrow-right"></i></Link>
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
                                            <div className="icon">
                                                <i className="fal fa-map-marker-alt"> 483, 3rdFloor, Block.No:18  <br /> Laakini Towers, Vasuki Street, <br />Erode.
                                                </i>
                                            </div>
                                            <div className="icon">
                                                <Link to="mailto:support@eroedgetechnologies.com">
                                                    <i className="fal fa-envelope-open"> support@eroedgetechnologies.com
                                                    </i>
                                                </Link>
                                            </div>
                                            <div className="icon">
                                                <i className="fal fa-phone"> +91 9698143213
                                                </i>
                                            </div>
                                        <img src="assets/img/ero_edge_logo.webp" alt="ero_edge_logo" className="custom_logo_footer_design" />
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
                                        <li><Link to="/Privacy">Privacy & Policy</Link></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12">
                                <div className="widget">
                                    <h4 className="widget-title">Follow</h4>
                                    <ul className="social-links">
                                        <li><Link to="https://www.linkedin.com/company/ero-edge-technologies-private-limited"><i className="fab fa-linkedin"></i></Link></li>
                                        <li><Link to="https://www.facebook.com/p/Ero-Edge-Technologies-Private-Limited-61556438934930/"><i className="fab fa-facebook-square"></i></Link></li>
                                        <li><Link to="https://www.instagram.com/ero_edge_technologies/"><i className="fab fa-instagram"></i></Link></li>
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