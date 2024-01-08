import React from "react";
import { Link } from "react-router-dom";


function Home() {
    return (
        <div>    {/* <!--====== Start Preloader ======--> */}

            {/* <div id="preloader">
          <div id="loading-center">
            <div id="object"></div>
          </div>
        </div> */}
            {/* 
              <!--====== End Preloader ======--> */}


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
                                        <Link to="/Home" className="active">Home</Link>
                                    </li>
                                    <li>
                                        <Link to="#">Services</Link>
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
                                <li className="header-btns d-none d-md-block">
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
                                    <Link to="/Home" className="active">Home</Link>
                                </li>
                                <li>
                                    <Link to="#">Services</Link>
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

    <!--====== Start Hero Area ======--> */}

            <section className="hero-area-one">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 col-md-10">
                            <div className="hero-content">
                                <h1 className="hero-title wow fadeInDown" data-wow-delay="0.3s">
                                    Best SEO  Optimization Agency
                                </h1>
                                <Link to="#" className="template-btn wow fadeInUp" data-wow-delay="0.4s">
                                    Let’s Talk About SEO <i className="far fa-long-arrow-right"></i>
                                </Link>
                                <p className="wow fadeInUp" data-wow-delay="0.5s">
                                    Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hero-img d-none d-lg-block wow fadeInRight" data-wow-delay="0.3s">
                    <img src="assets/img/hero/hero-illustration-one.png" alt="Illustration" />
                </div>
            </section>

            {/* <!--====== End Hero Area ======-->

    <!--====== About Area Start ======--> */}

            <section className="about-section section-gap bg-color-secondary section-animate-icons">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-lg-6 col-md-10">
                            <div className="about-img content-mb-md-50 wow fadeInUp">
                                <img src="assets/img/illustrations/about-illustration.png" alt="about-illustration" className="animate-float-bob-y" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-8">
                            <div className="about-text color-white-70 content-x-spacing">
                                <p>
                                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremq dantium, totam rem aperiam, eaque ipsa quae  inventore veritatis et quasi architecto beatae
                                </p>
                                <div className="simple-icon-box icon-left mt-30 mb-40">
                                    <div className="icon color-tertiary">
                                        <i className="flaticon-stats"></i>
                                    </div>
                                    <div className="content">
                                        <p>Sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut dolore magna aliqua ipsum suspendisse ultrices </p>
                                    </div>
                                </div>

                                <Link to="#" className="template-btn btn-hover-white-bg">Learn More Us <i className="far fa-long-arrow-right"></i></Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <!-- Animate Icons --> */}

                <div className="animate-icons">
                    <img src="assets/img/shape/line-rectangle.png" alt="Icon" className="line-rectangle" />
                    <img src="assets/img/shape/dots-circle.png" alt="Icon" className="dots-circle animate-zoom-fade" />
                    <img src="assets/img/shape/dots-square.png" alt="Icon" className="dots-square" />
                    <img src="assets/img/shape/wave-line-white.png" alt="Icon" className="wave-line" />
                </div>
            </section>

            {/* <!--====== About Area End ======-->

    <!--====== Service Section Start ======--> */}

            <section className="service-section section-gap">
                <div className="container">
                    <div className="section-heading text-center mb-30">
                        <h2 className="title">Services We Offer</h2>
                        <span className="tagline">Best SEO Optimization Agency</span>
                    </div>
                    <div className="row align-items-center justify-content-center">
                        <div className="col-lg-6">
                            <div className="row service-boxes justify-content-center">
                                <div className="col-md-6 col-sm-8 col-11">
                                    <div className="fancy-iconic-box no-hover-effect mt-30 color-1">
                                        <div className="icon">
                                            <i className="flaticon-analysis"></i>
                                        </div>
                                        <h4 className="title"><Link to="/Service_details">Data Analysis</Link></h4>
                                        <p>Quis autem reprehenderit quiinea volup tate</p>
                                    </div>
                                </div>
                                <div className="col-md-6 col-sm-8 col-11">
                                    <div className="fancy-iconic-box no-hover-effect mt-30 color-2">
                                        <div className="icon">
                                            <i className="flaticon-seo"></i>
                                        </div>
                                        <h4 className="title"><Link to="/Service_details">Optimization</Link></h4>
                                        <p>Quis autem reprehenderit quiinea volup tate</p>
                                    </div>
                                </div>
                                <div className="col-md-6 col-sm-8 col-11">
                                    <div className="fancy-iconic-box no-hover-effect mt-30 color-3">
                                        <div className="icon">
                                            <i className="flaticon-startup"></i>
                                        </div>
                                        <h4 className="title"><Link to="/Service_details">Marketing</Link></h4>
                                        <p>Quis autem reprehenderit quiinea volup tate</p>
                                    </div>
                                </div>
                                <div className="col-md-6 col-sm-8 col-11">
                                    <div className="fancy-iconic-box no-hover-effect mt-30 color-4">
                                        <div className="icon">
                                            <i className="flaticon-analytics"></i>
                                        </div>
                                        <h4 className="title"><Link to="/Service_details">Development</Link></h4>
                                        <p>Quis autem reprehenderit quiinea volup tate</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-8 wow fadeInRight">
                            <div className="service-img text-center text-lg-right pl-xl-3 content-mt-md-50">
                                <img src="assets/img/illustrations/service-illustration.png" alt="service-illustration" className="animate-float-bob-y" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!--====== Service Section End ======-->

    <!--====== Case & Work Process Section Start ======--> */}

            <section className="case-section bg-color-off-white section-gap overflow-hidden">
                <div className="container">
                    <div className="section-heading text-center mb-30">
                        <h2 className="title">Working Process</h2>
                        <span className="tagline">Best SEO Optimization Agency</span>
                    </div>
                    <div className="fancy-step-boxes">
                        <div className="single-step-box wow fadeInUp" data-wow-delay="0.3s">
                            <div className="step-box-inner">
                                <div className="content">
                                    <div className="icon">
                                        <i className="flaticon-support"></i>
                                    </div>
                                    <h5 className="title">Welcome To Tilke</h5>
                                </div>
                                <span className="step-count">01</span>
                            </div>
                        </div>
                        <div className="single-step-box wow fadeInUp" data-wow-delay="0.4s">
                            <div className="step-box-inner">
                                <div className="content">
                                    <div className="icon">
                                        <i className="flaticon-target"></i>
                                    </div>
                                    <h5 className="title">Choose Your Services</h5>
                                </div>
                                <span className="step-count">02</span>
                            </div>
                        </div>
                        <div className="single-step-box wow fadeInUp" data-wow-delay="0.5s">
                            <div className="step-box-inner">
                                <div className="content">
                                    <div className="icon">
                                        <i className="flaticon-diagnostic"></i>
                                    </div>
                                    <h5 className="title">Your Project  Analysis</h5>
                                </div>
                                <span className="step-count">03</span>
                            </div>
                        </div>
                        <div className="single-step-box wow fadeInUp" data-wow-delay="0.6s">
                            <div className="step-box-inner">
                                <div className="content">
                                    <div className="icon">
                                        <i className="flaticon-badge"></i>
                                    </div>
                                    <h5 className="title">Get Final Results</h5>
                                </div>
                                <span className="step-count">04</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!--======= Work Process Section End ======-->

    <!--====== Testimonial Section Start ======--> */}

            <section className="testimonial-section section-gap">
                <div className="container">
                    <div className="row align-items-center justify-content-lg-start justify-content-center">
                        <div className="col-lg-5">
                            <div className="section-thumb text-lg-left text-center content-mb-md-50">
                                <img src="assets/img/testimonial-image-one.jpg" alt="" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-10">
                            <div className="testimonial-area content-l-spacing">
                                <div className="section-heading mb-50">
                                    <h2 className="title">What’s Clients Say</h2>
                                    <span className="tagline">Best SEO Optimization Agency</span>
                                </div>

                                <div className="testimonial-slider-one">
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
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!--====== Testimonial Section End ======-->

    <!--====== Call To Action Start ======--> */}

            <section className="call-to-action bg-color-secondary section-animate-icons">
                <div className="container">
                    <div className="row align-items-center justify-content-center">
                        <div className="col-lg-5 order-lg-last">
                            <div className="cta-illustrations text-center text-lg-right content-mb-md-50">
                                <img src="assets/img/cta-illustrations.png" alt="cta-illustrations" />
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
                    <img src="assets/img/shape/dots-circle.png" alt="Icon" className="dots-circle animate-float-bob-x" />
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
                        Copyright @ 2023 All Right Reserve, Share By   <Link to="https://eroedgetechnologies.com/">EroEdge</Link>
                    </div>
                </div>
            </footer>

            {/* <!--====== Template Footer End ======--> */}

        </div>
    )
}

export default Home;

