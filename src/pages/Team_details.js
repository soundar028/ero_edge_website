import React from "react";
import { Link } from "react-router-dom";



function Team_details() {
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
                            <h2 className="page-title">Team Details</h2>
                        </div>
                        <div className="col-md-6">
                            <ul className="breadcrumb-nav">
                                <li><Link to="/Index">Team Details</Link></li>
                                <li>Team</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Page Title Area End ======-->

    <!--====== Team Section Start ======--> */}
            <section className="team-section section-gap">
                <div className="container">
                    <div className="team-details-box wow fadeInUp">
                        <div className="row align-items-center">
                            <div className="col-lg-5">
                                <div className="member-photo text-lg-left text-center">
                                    <img src="assets/img/team-member/member-details.jpg" alt="member-details" />
                                </div>
                            </div>
                            <div className="col-lg-7">
                                <div className="member-information">
                                    <h3 className="member-name"><Link to="#">Geraldo M. Lundy</Link></h3>
                                    <span className="member-title">Senior Manager</span>
                                    <p className="mb-20">
                                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia
                                    </p>
                                    <p>
                                        Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesunt. Neque porro quisquam est, qui dolorem ipsum quia
                                    </p>
                                    <div className="counter-items row">
                                        <div className="col-md-4 col-sm-6">
                                            <div className="counter-item mt-40">
                                                <div className="counter-wrap">
                                                    <span className="counter">156</span>
                                                    <span className="suffix">+</span>
                                                </div>
                                                <h6 className="title">Happy Clients</h6>
                                            </div>
                                        </div>
                                        <div className="col-md-4 col-sm-6">
                                            <div className="counter-item mt-40">
                                                <div className="counter-wrap">
                                                    <span className="counter">720</span>
                                                    <span className="suffix">+</span>
                                                </div>
                                                <h6 className="title">Project Complate</h6>
                                            </div>
                                        </div>
                                        <div className="col-md-4 col-sm-6">
                                            <div className="counter-item mt-40">
                                                <div className="counter-wrap">
                                                    <span className="counter">15</span>
                                                    <span className="suffix">+</span>
                                                </div>
                                                <h6 className="title">Years Of Experience</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="contact-from section-gap-top">
                        <div className="section-heading text-center mb-60">
                            <h2 className="title">Feel Free To Message Me</h2>
                            <span className="tagline">Best Digital Agency Solutions</span>
                        </div>
                        <form action="#">
                            <div className="row">
                                <div className="col-md-4 col-sm-6">
                                    <div className="input-field">
                                        <input type="text" placeholder="Your Full Name" />
                                    </div>
                                </div>
                                <div className="col-md-4 col-sm-6">
                                    <div className="input-field">
                                        <input type="text" placeholder="Phone Number" />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="input-field">
                                        <input type="email" placeholder="Email Address" />
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="input-field">
                                        <input type="text" placeholder="Website" />
                                    </div>
                                </div>
                                <div className="col-sm-6">
                                    <div className="input-field">
                                        <input type="text" placeholder="Subject" />
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="input-field">
                                        <textarea placeholder="Message"></textarea>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <button className="template-btn w-100">Send Message</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
            {/* <!--====== Team Section End ======-->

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
                {/* 
        <!-- Animate Icons --> */}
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
                        Copyright @2021 <Link to="#">Tilke</Link> All Right Reserve
                    </div>
                </div>
            </footer>
            {/* <!--====== Template Footer End ======--> */}

        </div>

    );
}

export default Team_details;