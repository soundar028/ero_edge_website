import React from "react";
import { Link } from "react-router-dom"




function Blog_details() {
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
                                        <Link to="/Blog_standard" className="active">Blog</Link>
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
                                    <Link to="/Blog_standard" className="active">Blog</Link>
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
        
            <!--====== Page Title Area Start ======--> */}
            <section className="page-title-area">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <h2 className="page-title">Blog Details</h2>
                        </div>
                        <div className="col-md-6">
                            <ul className="breadcrumb-nav">
                                <li><Link to="/Index">Home</Link></li>
                                <li>Blog Details</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Page Title Area End ======-->
        
            <!--====== Blog Area Started ======--> */}
            <section className="blog-area section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="single-blog-post blog-details-content pr-xl-5">
                                <div className="post-thumbnail">
                                    <img src="assets/img/blog/01.jpg" alt="01" />
                                </div>
                                <div className="post-content">
                                    <div className="post-categories">
                                        <Link to="#">Marketing</Link>
                                    </div>
                                    <ul className="post-meta">
                                        <li>
                                            <Link to="#"><i className="far fa-user-circle"></i> David D. Ansley</Link>
                                        </li>
                                        <li>
                                            <Link to="#"><i className="far fa-calendar-alt"></i> 25 Sep 2021</Link>
                                        </li>
                                    </ul>
                                    <h3 className="post-title">
                                        <Link to="/Blog_details">Front-End Performance Checklist 2021 PDF,  Apple Pages, MS Word</Link>
                                    </h3>
                                    <p>
                                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium dolor emque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam vluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni lores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui doloem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur
                                    </p>
                                    <blockquote>
                                        <p>Smashing Podcast Episode Pauloag Conve Optimization Inspired Decisions</p>
                                        <cite>Rasalina Willamson</cite>
                                    </blockquote>
                                    <p>
                                        Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae
                                    </p>

                                    <div className="content-footer">
                                        <ul className="related-tags">
                                            <li className="title">Tags:</li>
                                            <li><Link to="#">Agency</Link></li>
                                            <li><Link to="#">Cosmetics</Link></li>
                                            <li><Link to="#">Beauty</Link></li>
                                        </ul>
                                        <ul className="post-share">
                                            <li className="title">Share:</li>
                                            <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                            <li><Link to="#"><i className="fab fa-instagram"></i></Link></li>
                                        </ul>
                                        <div className="post-author">
                                            <div className="author-photo">
                                                <img src="assets/img/blog/author.jpg" alt="author" />
                                            </div>
                                            <div className="author-content">
                                                <h4 className="name">Rasalina Wilimson</h4>
                                                <p>
                                                    Quis autem eum reprehenderit voluptate esse quam molestiae consequatu dolorem voluptas nulla pariano rejects
                                                </p>

                                                <ul className="share-links">
                                                    <li><Link to="#"><i className="fab fa-facebook-f"></i></Link></li>
                                                    <li><Link to="#"><i className="fab fa-twitter"></i></Link></li>
                                                    <li><Link to="#"><i className="fab fa-instagram"></i></Link></li>
                                                    <li><Link to="#"><i className="fab fa-behance"></i></Link></li>
                                                    <li><Link to="#"><i className="fab fa-dribbble"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="post-nav">
                                            <div className="prev-post">
                                                <div className="post-thumb">
                                                    <img src="assets/img/blog/post-nav-prev.jpg" alt="previous" />
                                                </div>
                                                <div className="content">
                                                    <h6>How Deal With Back During Pregn</h6>
                                                    <span>25 May 2021</span>
                                                </div>
                                            </div>
                                            <div className="next-post">
                                                <div className="post-thumb">
                                                    <img src="assets/img/blog/post-nav-next.jpg" alt="next" />
                                                </div>
                                                <div className="content">
                                                    <h6>Online Environme Work Older See</h6>
                                                    <span>25 May 2021</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="comment-template">
                                        <h4 className="template-title">Peopel Comments</h4>

                                        <ul className="comment-list">
                                            <li>
                                                <div className="comment-body">
                                                    <div className="author-thumb">
                                                        <img src="assets/img/blog/comment-author-01.jpg" alt="comment-author-01" />
                                                    </div>
                                                    <div className="comment-content">
                                                        <h6 className="name">
                                                            John F. Medina
                                                            <span className="comment-date">25 May 2021</span>
                                                        </h6>
                                                        <p>
                                                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium totam rem aperiam
                                                        </p>

                                                        <Link to="#" className="reply-link">Reply <i className="far fa-long-arrow-right"></i></Link>
                                                    </div>
                                                </div>
                                                <ul className="children">
                                                    <li>
                                                        <div className="comment-body">
                                                            <div className="author-thumb">
                                                                <img src="assets/img/blog/comment-author-02.jpg" alt="comment-author-02" />
                                                            </div>
                                                            <div className="comment-content">
                                                                <h6 className="name">
                                                                    Jeffrey T. Kelly
                                                                    <span className="comment-date">25 May 2021</span>
                                                                </h6>
                                                                <p>
                                                                    Perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium
                                                                </p>

                                                                <Link to="#" className="reply-link">Reply <i className="far fa-long-arrow-right"></i></Link>
                                                            </div>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li>
                                                <div className="comment-body">
                                                    <div className="author-thumb">
                                                        <img src="assets/img/blog/comment-author-03.jpg" alt="comment-author-03" />
                                                    </div>
                                                    <div className="comment-content">
                                                        <h6 className="name">
                                                            Richard B. Zellmer
                                                            <span className="comment-date">25 May 2021</span>
                                                        </h6>
                                                        <p>
                                                            Unde omnis iste natus error sit voluptate accusantium dolore mque laudantium totam rem aperiam
                                                        </p>

                                                        <Link to="#" className="reply-link">Reply <i className="far fa-long-arrow-right"></i></Link>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                        <div className="comment-form">
                                            <h4 className="template-title">Leave A Message</h4>

                                            <form action="#">
                                                <div className="row">
                                                    <div className="col-lg-6">
                                                        <div className="input-field mb-30">
                                                            <input type="text" placeholder="Name" />
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-6">
                                                        <div className="input-field mb-30">
                                                            <input type="email" placeholder="Email" />
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-12">
                                                        <div className="input-field mb-30">
                                                            <textarea placeholder="Write Comment"></textarea>
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-12">
                                                        <div className="input-field">
                                                            <button type="submit" className="template-btn">Leave a Comments <i className="far fa-long-arrow-right"></i></button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="primary-sidebar">
                                <div className="widget search-widget">
                                    <h4 className="search-title">Search Here</h4>
                                    <form>
                                        <input type="search" placeholder="Keywords" />
                                        <button className="search-btn"><i className="far fa-search"></i></button>
                                    </form>
                                </div>
                                <div className="widget category-widget">
                                    <h4 className="widget-title">Category</h4>

                                    <ul className="category-link">
                                        <li><Link to="#">Web Development</Link></li>
                                        <li><Link to="#">Email Marketing</Link></li>
                                        <li><Link to="#">IT Consultancy</Link></li>
                                        <li><Link to="#">Business Consulting</Link></li>
                                        <li><Link to="#">Apps Development</Link></li>
                                        <li><Link to="#">Media Marketing</Link></li>
                                        <li><Link to="#">SEO Optimizations</Link></li>
                                    </ul>
                                </div>
                                <div className="widget latest-post-widget">
                                    <h4 className="widget-title">Latest News</h4>
                                    <div className="popular-posts-wrapper">
                                        <div className="popular-posts-item">
                                            <div className="popular-posts-thumbnail">
                                                <Link to="/Blog_details">
                                                    <img src="assets/img/blog/latest-post-thumbnail-1.jpg"
                                                        alt="latest post one" />
                                                </Link>
                                            </div>
                                            <div className="popular-posts-item-content">
                                                <h5 className="popular-posts-title"><Link to="/Blog_details">Build Seamless
                                                    Spreadshet Import Experience</Link></h5>
                                                <Link to="#" className="posts-date"><i className="far fa-calendar-alt"></i> 25 May
                                                    2021</Link>
                                            </div>
                                        </div>
                                        <div className="popular-posts-item">
                                            <div className="popular-posts-thumbnail">
                                                <Link to="/Blog_details">
                                                    <img src="assets/img/blog/latest-post-thumbnail-2.jpg"
                                                        alt="latest post two" />
                                                </Link>
                                            </div>
                                            <div className="popular-posts-item-content">
                                                <h5 className="popular-posts-title"><Link to="/Blog_details">Creating Online
                                                    Environment Work Well Older</Link></h5>
                                                <Link to="#" className="posts-date"><i className="far fa-calendar-alt"></i> 25 May
                                                    2021</Link>
                                            </div>
                                        </div>
                                        <div className="popular-posts-item">
                                            <div className="popular-posts-thumbnail">
                                                <Link to="/Blog_details">
                                                    <img src="assets/img/blog/latest-post-thumbnail-3.jpg"
                                                        alt="latest post three" />
                                                </Link>
                                            </div>
                                            <div className="popular-posts-item-content">
                                                <h5 className="popular-posts-title"><Link to="/Blog_details">Signs Website Feels
                                                    More Haunted House</Link></h5>
                                                <Link to="#" className="posts-date"><i className="far fa-calendar-alt"></i> 25 May
                                                    2021</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="widget cta-widget" styles="background-image: url(assets/img/blog/cta-widget.jpg);">
                                    <h4 className="cta-title">Get Free  Consultations</h4>
                                    <span className="subtitle">Special advisors</span>
                                    <p>Quis autem vel eum iure repreh ende lorem</p>

                                    <Link to="#" className="cta-btn">Let’s Talk SEO <i className="far fa-long-arrow-right"></i></Link>
                                </div>
                                <div className="widget widget-tag-cloud">
                                    <h4 className="widget-title">Popular Tags</h4>
                                    <div className="tags">
                                        <Link to="#">Marketing</Link>
                                        <Link to="#">Strategy</Link>
                                        <Link to="#">Development</Link>
                                        <Link to="#">Consultancy</Link>
                                        <Link to="#">Law farms</Link>
                                        <Link to="#">Farms</Link>
                                        <Link to="#">Management</Link>
                                        <Link to="#">Planning</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Blog Area End ======-->
        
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
                        Copyright @2021 <Link to="#">Tilke</Link> All Right Reserve
                    </div>
                </div>
            </footer>

            {/* <!--====== Template Footer End ======--> */}

        </div>

    );
}

export default Blog_details;