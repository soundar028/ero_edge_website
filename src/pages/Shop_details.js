import React from "react";
import { Link } from "react-router-dom";




function Shop_details() {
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
                                        <li><Link to="/Index">Home One</Link></li>
                                        <li><Link to="/Index_2">Home Two</Link></li>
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
                            <h2 className="page-title">Shop Details</h2>
                        </div>
                        <div className="col-md-6">
                            <ul className="breadcrumb-nav">
                                <li><Link to="/Index">Home</Link></li>
                                <li>Shop Details</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Page Title Area End ======-->
        
            <!--====== Shop Area Start ======--> */}
            <section className="shop-area section-gap">
                <div className="container">
                    <div className="product-details-wrapper">
                        <div className="product-summary-area">
                            <div className="row">
                                <div className="col-lg-5">
                                    <div className="product-gallery-wrapper">
                                        <div className="product-main-gallery">
                                            <div className="single-thumbnail">
                                                <img src="assets/img/shop/shop-gallery-01.jpg" alt="Gallery" />
                                            </div>
                                            <div className="single-thumbnail">
                                                <img src="assets/img/shop/shop-gallery-01.jpg" alt="Gallery" />
                                            </div>
                                            <div className="single-thumbnail">
                                                <img src="assets/img/shop/shop-gallery-01.jpg" alt="Gallery" />
                                            </div>
                                        </div>
                                        <div className="product-thumb-gallery row">
                                            <div className="col">
                                                <div className="single-thumb">
                                                    <img src="assets/img/shop/shop-gallery-thumb-01.jpg" alt="shop-gallery-thumb-01" />
                                                </div>
                                            </div>
                                            <div className="col">
                                                <div className="single-thumb">
                                                    <img src="assets/img/shop/shop-gallery-thumb-02.jpg" alt="shop-gallery-thumb-02" />
                                                </div>
                                            </div>
                                            <div className="col">
                                                <div className="single-thumb">
                                                    <img src="assets/img/shop/shop-gallery-thumb-03.jpg" alt="shop-gallery-thumb-03" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-7">
                                    <div className="product-summery-wrapper">
                                        <div className="summery-top-wrap">
                                            <div className="summery-top-left">
                                                <h3 className="title">Green Table Light </h3>
                                                <span className="subtitle">Feature flexible, Cotton-covered</span>
                                            </div>
                                            <div className="summery-top-right">
                                                <span className="price">$75</span>
                                                <ul className="rating">
                                                    <li><i className="fas fa-star"></i></li>
                                                    <li><i className="fas fa-star"></i></li>
                                                    <li><i className="fas fa-star"></i></li>
                                                    <li><i className="fas fa-star"></i></li>
                                                    <li><i className="far fa-star"></i></li>
                                                    <li><span>(12)</span></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="product-short-descriptions">
                                            <p>
                                                A collection of textile samples lay spread out on the table - Samosa was travelling salesman - and above it there hung a picture that he had recently cut out of an illustrated magazine and housed in a nice, gilded frame. It showed a lady fitted out with a fur hat and fur boa who sat upright, raising a heavy.
                                            </p>
                                        </div>
                                        <div className="product-meta">
                                            <ul className="product-categories">
                                                <li><span>Categories:</span></li>
                                                <li><Link to="#">Essentials,</Link></li>
                                                <li><Link to="#">Lights</Link></li>
                                            </ul>
                                            <ul className="product-tags">
                                                <li><span>Tags:</span></li>
                                                <li><Link to="#">Decor,</Link></li>
                                                <li><Link to="#">Interior</Link></li>
                                            </ul>
                                        </div>
                                        <div className="product-cart-form">
                                            <form action="#">
                                                <div className="quantity">
                                                    <input type="number" value="01" min="1" />
                                                </div>
                                                <div className="submit-btn">
                                                    <button type="submit" className="template-btn">Add to Cart</button>
                                                </div>
                                                <div className="wishlist">
                                                    <Link to="#"><i className="far fa-heart"></i></Link>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="product-details-tab">
                            <ul className="nav nav-tabs" id="productTab" role="tablist">
                                <li className="nav-item">
                                    <Link to="#descriptions" className="nav-link active" data-toggle="tab">Descriptions</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="#information" className="nav-link" data-toggle="tab" role="tab">Information</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="#reviews" className="nav-link" data-toggle="tab" role="tab">Reviews(5k)</Link>
                                </li>
                            </ul>
                            <div className="tab-content" id="productTabContent">
                                <div className="tab-pane fade show active" id="descriptions" role="tabpanel">
                                    <h3 className="tab-title">About Product</h3>
                                    <p>
                                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore verit atis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum
                                    </p>
                                </div>
                                <div className="tab-pane fade" id="information" role="tabpanel">
                                    <h3 className="tab-title">Information</h3>
                                </div>
                                <div className="tab-pane fade" id="reviews" role="tabpanel">
                                    <h3 className="tab-title">Reviews</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="related-product-wrap">
                        <h2 className="related-product-title">Related Products</h2>
                        <div className="product-loop row related-product-slider">
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="single-product">
                                    <div className="product-thumb">
                                        <img src="assets/img/shop/01.jpg" alt="shop-01" />

                                        <ul className="product-action">
                                            <li>
                                                <Link to="#"><i className="far fa-shopping-cart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-heart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-expand"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-info">
                                        <ul className="rating">
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                        </ul>
                                        <h6 className="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                        <span className="price">$23.97</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="single-product">
                                    <div className="product-thumb">
                                        <img src="assets/img/shop/02.jpg" alt="shop-02" />

                                        <ul className="product-action">
                                            <li>
                                                <Link to="#"><i className="far fa-shopping-cart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-heart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-expand"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-info">
                                        <ul className="rating">
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                        </ul>
                                        <h6 className="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                        <span className="price">$23.97</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="single-product">
                                    <div className="product-thumb">
                                        <img src="assets/img/shop/03.jpg" alt="shop-03" />

                                        <ul className="product-action">
                                            <li>
                                                <Link to="#"><i className="far fa-shopping-cart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-heart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-expand"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-info">
                                        <ul className="rating">
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                        </ul>
                                        <h6 className="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                        <span className="price">$23.97</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="single-product">
                                    <div className="product-thumb">
                                        <img src="assets/img/shop/04.jpg" alt="shop-04" />

                                        <ul className="product-action">
                                            <li>
                                                <Link to="#"><i className="far fa-shopping-cart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-heart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-expand"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-info">
                                        <ul className="rating">
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                        </ul>
                                        <h6 className="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                        <span className="price">$23.97</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="single-product">
                                    <div className="product-thumb">
                                        <img src="assets/img/shop/05.jpg" alt="shop-05" />

                                        <ul className="product-action">
                                            <li>
                                                <Link to="#"><i className="far fa-shopping-cart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-heart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-expand"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-info">
                                        <ul className="rating">
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                        </ul>
                                        <h6 className="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                        <span className="price">$23.97</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="single-product">
                                    <div className="product-thumb">
                                        <img src="assets/img/shop/06.jpg" alt="shop-06" />

                                        <ul className="product-action">
                                            <li>
                                                <Link to="#"><i className="far fa-shopping-cart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-heart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-expand"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-info">
                                        <ul className="rating">
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                        </ul>
                                        <h6 className="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                        <span className="price">$23.97</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="single-product">
                                    <div className="product-thumb">
                                        <img src="assets/img/shop/07.jpg" alt="shop-07" />

                                        <ul className="product-action">
                                            <li>
                                                <Link to="#"><i className="far fa-shopping-cart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-heart"></i></Link>
                                            </li>
                                            <li>
                                                <Link to="#"><i className="far fa-expand"></i></Link>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="product-info">
                                        <ul className="rating">
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                            <li><i className="fas fa-star"></i></li>
                                        </ul>
                                        <h6 className="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                        <span className="price">$23.97</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Shop Area End ======-->
        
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
                                <Link to="#" className="template-btn">Let’s Talk SEO Expertise <i
                                    className="far fa-long-arrow-right"></i></Link>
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
                        Copyright @2021 <Link to="#">Tilke</Link> All Right Reserve
                    </div>
                </div>
            </footer>
            {/* <!--====== Template Footer End ======--> */}

        </div>

    );
}

export default Shop_details;