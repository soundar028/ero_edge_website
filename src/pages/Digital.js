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
                        {/* <!--======End Preloader Before the div and colon(:) ======-->*/}

                        {/*<!--====== Start Header ======--> */}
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
                                                <Link to="/About">About US</Link>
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
                                        <h2 className="page-title">Digital Marketing</h2>
                                    </div>
                                    <div className="col-md-6">
                                        <ul className="breadcrumb-nav">
                                            <li><Link to="/Home">Home</Link></li>
                                            <li>Digital Marketing</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Page Title Area End ======-->

    <!--====== About Area Start ======--> */}
                        <section className="about-section section-gap overflow-hidden">
                            <div className="custom-container-fluid">
                                <div className="row align-items-center justify-content-xl-start justify-content-center">
                                    <div className="col-xl-4 col-lg-8 col-sm-10">
                                        <div className="about-contant content-mb-lg-80">
                                            <div className="section-heading mb-20">
                                                <h2 className="title">Improve Your Business By Digital Solutions</h2>
                                                <span className="tagline">Best Digital Agency Solutions</span>
                                            </div>
                                            <p>
                                            Welcome to Ero Edge Technologies, your gateway to results-driven Digital Marketing solutions. Transform your online presence, connect with your audience, and drive measurable success with our comprehensive suite of digital marketing services.
                                            </p>
                                            <ul className="circle-list mb-40 mt-30 wow fadeInUp">
                    
                                                <li>Our Approach:</li>
                                                <p>At Ero Edge, we take a holistic approach to digital marketing, integrating strategies that resonate with your brand and goals. From enhancing your online visibility to maximizing engagement, we tailor our solutions to ensure you stand out in the digital landscape</p>
                                                <br></br>
                                                <li>Technological Expertise:</li>
                                                <p className="tagline">Our digital marketing experts are well-versed in the latest tools and trends, ensuring that your campaigns are not only effective but also ahead of the curve.</p>
                                                <br></br>
                                                <li>Industries We Serve:</li>
                                                <p className="tagline">Our digital marketing strategies have proven success across various industries, including healthcare, e-commerce, technology, and more. We understand the unique challenges each sector faces and tailor our services accordingly.</p>
                                            </ul>
                                            <Link to="#" className="template-btn bordered-btn">Start  a Project <i className="fas fa-long-arrow-right"></i></Link>
                                        </div>
                                    </div>
                                    <div className="col-xl-6 offset-xl-1 col-lg-10 col-md-10">
                                        <div className="fancy-image-gallery-two">
                                            <div className="row align-items-center">
                                                <div className="col-sm-6 wow fadeInUp">
                                                    <img className="mb-30" src="assets/img/fancy-gallery/05.jpg" alt="fancy-gallery-05" />
                                                </div>
                                                <div className="col-sm-6 wow fadeInUp">
                                                    <img className="mb-30" src="assets/img/fancy-gallery/06.jpg" alt="fancy-gallery-06" />
                                                    <img className="mb-30" src="assets/img/fancy-gallery/07.jpg" alt="fancy-gallery-07" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== About Area End ======-->

    <!--====== Service Section Start ======--> */}
                        <section className="service-section section-gap bg-color-primary-7 bg-cover-center" styles="background-image: url(assets/img/service-bg.jpg);">
                            <div className="container">
                                <div className="section-heading mb-30 text-center">
                                    <h2 className="title">Services We Offered</h2>
                                </div>
                                <div className="row service-boxes justify-content-center">
                                    <div className="col-lg-5 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.1s" style={{display:"flex"}}>
                                        <div className="fancy-iconic-box mt-30 color-3">
                                            <div className="icon">
                                                <i className="flaticon-seo-2"></i>
                                            </div>
                                            <h4 className="title">Search Engine Optimization (SEO)</h4>
                                            <p>Boost your website's visibility and climb the search engine ranks for increased organic traffic.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-5 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.2s" style={{display:"flex"}}>
                                        <div className="fancy-iconic-box mt-30 color-2">
                                            <div className="icon">
                                                <i className="flaticon-startup"></i>
                                            </div>
                                            <h4 className="title">Social Media Marketing</h4>
                                            <p>Connect with your audience on platforms that matter most, building a vibrant online community.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-5 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.3s" style={{display:"flex"}}>
                                        <div className="fancy-iconic-box mt-30 color-1">
                                            <div className="icon">
                                                <i className="flaticon-click"></i>
                                            </div>
                                            <h4 className="title">Pay-Per-Click (PPC) Advertising</h4>
                                            <p>Drive targeted traffic and achieve instant visibility through strategically crafted PPC campaigns.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <br></br>
                            <div className="container">
                                <div className="section-heading mb-30 text-center">
                                    <h2 className="title">Key Features</h2>
                                </div>
                                <div className="row service-boxes justify-content-center">
                                    <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.1s" style={{display:"flex"}}>
                                        <div className="fancy-iconic-box mt-30 color-3">
                                            <div className="icon">
                                                <i className="flaticon-seo-2"></i>
                                            </div>
                                            <h4 className="title">Data-Driven Strategies</h4>
                                            <p>Utilize analytics to refine your digital marketing approach for optimal results.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.2s" style={{display:"flex"}}>
                                        <div className="fancy-iconic-box mt-30 color-1">
                                            <div className="icon">
                                                <i className="flaticon-startup"></i>
                                            </div>
                                            <h4 className="title">Content Marketing</h4>
                                            <p>Engage your audience with compelling content that establishes your brand as an industry authority.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-3 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.3s" style={{display:"flex"}}>
                                        <div className="fancy-iconic-box mt-30 color-2">
                                            <div className="icon">
                                                <i className="flaticon-click"></i>
                                            </div>
                                            <h4 className="title">Conversion Optimization</h4>
                                            <p>Maximize the value of your traffic by optimizing for conversions and lead generation.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <br></br>
                            <div className="container">
                                <div className="section-heading mb-30 text-center">
                                    <h2 className="title">Why Choose Ero Edge for Digital Marketing</h2>
                                </div>
                                <div className="row service-boxes justify-content-center">
                                    <div className="col-lg-5 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.1s" style={{display:"flex"}}>
                                        <div className="fancy-iconic-box mt-30 color-3">
                                            <div className="icon">
                                                <i className="flaticon-seo-2"></i>
                                            </div>
                                            <h4 className="title">Customized Solutions</h4>
                                            <p>Tailored strategies that align with your brand, goals, and target audience.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-5 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.2s" style={{display:"flex"}}>
                                        <div className="fancy-iconic-box mt-30 color-2">
                                            <div className="icon">
                                                <i className="flaticon-startup"></i>
                                            </div>
                                            <h4 className="title">Measurable Results</h4>
                                            <p>Track and measure the success of your campaigns with transparent and insightful reporting.</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-5 col-md-6 col-sm-8 col-11 wow fadeInUp" data-wow-delay="0.3s" style={{display:"flex"}}>
                                        <div className="fancy-iconic-box mt-30 color-1">
                                            <div className="icon">
                                                <i className="flaticon-click"></i>
                                            </div>
                                            <h4 className="title">Adaptability</h4>
                                            <p>Stay ahead of the digital curve with a marketing team that adapts to evolving trends and technologies.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* <!--====== Service Section End ======--> */}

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
                                            <h2 className="title">Ready to Amplify Your Online Presence ?  </h2>
                                            <p className="subtitle">Contact us today to discuss your digital marketing needs and discover how our expertise can elevate your brand, increase visibility, and drive measurable success in the digital realm.</p>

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
                                    Copyright @ 2023 All Right Reserve, Share By   <Link to="https://eroedgetechnologies.com/">EroEdge</Link>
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