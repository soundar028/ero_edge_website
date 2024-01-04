import React from "react";
import { Link } from "react-router-dom";




function Shop() {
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
                            <nav class="nav-menu d-none d-xl-block">
                                <ul class="primary-menu">
                                    <li>
                                        <Link to="/Index">Home</Link>
                                        <ul class="submenu">
                                            <li><Link to="/Index">SEO Agency</Link></li>
                                            <li><Link to="/Index_2">Digital Agency</Link></li>
                                            <li><Link to="/Index_3">Marketing Agency</Link></li>
                                            <li><Link to="/Index_4">Digital Agency Dark</Link></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link to="/Marketing_services">Services</Link>
                                        <ul class="submenu">
                                            <li><Link to="/Marketing_services">Marketing Services</Link></li>
                                            <li><Link to="/Agency_services">Agency Services</Link></li>
                                            <li><Link to="/Service_details">Services Details</Link></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link to="/Portfolio">Works</Link>
                                        <ul class="submenu">
                                            <li><Link to="/portfolio">Works One</Link></li>
                                            <li><Link to="/portfolio_2">Works Two</Link></li>
                                            <li><Link to="/portfolio_details">Works Details</Link></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link to="/Blog_standard">Blog</Link>
                                        <ul class="submenu">
                                            <li><Link to="/Blog_standard">Blog Standard</Link></li>
                                            <li><Link to="/Blog_details">Blog Details</Link></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <Link to="#" class="active">Pages</Link>
                                        <ul class="submenu">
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
                        <div class="header-right">
                            <ul class="header-extra">
                                <li class="header-btns d-none d-sm-block">
                                    <Link to="#" class="template-btn">
                                        Let’s Talk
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
                        <nav class="mobile-menu">
                            <ul class="primary-menu">
                                <li>
                                    <Link to="/Index">Home</Link>
                                    <ul class="submenu">
                                        <li><Link to="/Index">SEO Agency</Link></li>
                                        <li><Link to="/Index_2">Digital Agency</Link></li>
                                        <li><Link to="/Index_3">Marketing Agency</Link></li>
                                        <li><Link to="/Index_4">Digital Agency Dark</Link></li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="/Marketing_services">Services</Link>
                                    <ul class="submenu">
                                        <li><Link to="/Marketing_services">Marketing Services</Link></li>
                                        <li><Link to="/Agency_services">Agency Services</Link></li>
                                        <li><Link to="/Service_details">Services Details</Link></li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="/Portfolio">Works</Link>
                                    <ul class="submenu">
                                        <li><Link to="/Portfolio">Works One</Link></li>
                                        <li><Link to="/Portfolio_2">Works Two</Link></li>
                                        <li><Link to="/Portfolio_details">Works Details</Link></li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="/Blog_standard">Blog</Link>
                                    <ul class="submenu">
                                        <li><Link to="/Blog_standard">Blog Standard</Link></li>
                                        <li><Link to="/Blog_details">Blog Details</Link></li>
                                    </ul>
                                </li>
                                <li>
                                    <Link to="#" class="active">Pages</Link>
                                    <ul class="submenu">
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
                            <h2 class="page-title">Shop</h2>
                        </div>
                        <div class="col-md-6">
                            <ul class="breadcrumb-nav">
                                <li><Link to="/Index">Home</Link></li>
                                <li>Shop</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* <!--====== Page Title Area End ======-->
        
            <!--====== Shop Area Start ======--> */}
            <section class="shop-area section-gap">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-9 order-lg-last">
                            <div class="product-loop-topbar">
                                <div class="row justify-content-between align-items-center">
                                    <div class="col-sm-6">
                                        <p class="product-count">Showing 1 - 5 of 12 Results</p>
                                    </div>
                                    <div class="col-md-4 col-sm-6">
                                        <div class="product-ordering">
                                            <select name="#">
                                                <option value="1">Default Sorting</option>
                                                <option value="2">Sort by Latest</option>
                                                <option value="2">Sort by Rating</option>
                                                <option value="2">Sort by Popularity</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="product-loop row">
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/01.jpg" alt="shop-01" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/02.jpg" alt="shop-02" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/03.jpg" alt="shop-03" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/04.jpg" alt="shop-04" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/05.jpg" alt="shop-05" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/06.jpg" alt="shop-06" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/07.jpg" alt="shop-07" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/08.jpg" alt="shop-08" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link tof="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/09.jpg" alt="shop-09" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/10.jpg" alt="shop-10" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/11.jpg" alt="shop-11" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-lg-4 col-md-6 col-sm-6">
                                    <div class="single-product">
                                        <div class="product-thumb">
                                            <img src="assets/img/shop/12.jpg" alt="shop-12" />

                                            <ul class="product-action">
                                                <li>
                                                    <Link to="#"><i class="far fa-shopping-cart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-heart"></i></Link>
                                                </li>
                                                <li>
                                                    <Link to="#"><i class="far fa-expand"></i></Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div class="product-info">
                                            <ul class="rating">
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                                <li><i class="fas fa-star"></i></li>
                                            </ul>
                                            <h6 class="title"><Link to="/Shop_details">Wood Home Decor</Link></h6>
                                            <span class="price">$23.97</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <ul class="product-pagination">
                                <li><Link to=""><i class="far fa-angle-left"></i></Link></li>
                                <li><Link to="#" class="active">01</Link></li>
                                <li><Link to="#">02</Link></li>
                                <li><Link to="#">03</Link></li>
                                <li><Link to=""><i class="far fa-angle-right"></i></Link></li>
                            </ul>
                        </div>
                        <div class="col-lg-3 order-lg-first">
                            <div class="shop-sidebar">
                                <div class="widget product-search-widget">
                                    <form action="#">
                                        <input type="search" placeholder="Search Food" />
                                        <button type="submit"><i class="far fa-search"></i></button>
                                    </form>
                                </div>
                                <div class="widget product-category-widget">
                                    <h4 class="widget-title">Category</h4>
                                    <ul>
                                        <li><Link to="#">Canvas Basket</Link></li>
                                        <li><Link to="#">Home Decoration</Link></li>
                                        <li><Link to="#">Wood Essentials</Link></li>
                                        <li><Link to="#">Home/Furniture</Link></li>
                                        <li><Link to="#">Interior Office</Link></li>
                                        <li><Link to="#">House Lights</Link></li>
                                    </ul>
                                </div>
                                <div class="widget product-list-widget">
                                    <h4 class="widget-title">Sale Product</h4>
                                    <ul>
                                        <li>
                                            <div class="product-thumb">
                                                <img src="assets/img/shop/product-list-01.jpg" alt="product-list-01" />
                                            </div>
                                            <div class="product-desc">
                                                <h6 class="title"><Link to="#">Home Decor</Link></h6>
                                                <span class="category">Smart Watch</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="product-thumb">
                                                <img src="assets/img/shop/product-list-02.jpg" alt="product-list-02" />
                                            </div>
                                            <div class="product-desc">
                                                <h6 class="title"><Link to="#">Home Decore</Link></h6>
                                                <span class="category">Table Lamp</span>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="product-thumb">
                                                <img src="assets/img/shop/product-list-03.jpg" alt="product-list-03" />
                                            </div>
                                            <div class="product-desc">
                                                <h6 class="title"><Link to="#">Shoe Collection</Link></h6>
                                                <span class="category">Men Shoe</span>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                                <div class="widget product-filter-widget">
                                    <h4 class="widget-title">Filter By Price</h4>
                                    <input type="range" min="5" max="500" value="300" class="range-slider" />
                                    <span>$5-$5000</span>
                                </div>
                                <div class="widget product-tags-widget">
                                    <h4 class="widget-title">Popular Tags</h4>
                                    <ul>
                                        <li><Link to="#">Pasta</Link></li>
                                        <li><Link to="#">Burger</Link></li>
                                        <li><Link to="#">Coffee</Link></li>
                                        <li><Link t0="#">Pizza Pasta</Link></li>
                                        <li><Link to="#">Organic</Link></li>
                                        <li><Link to="#">Sea Fish</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!--====== Call To Action Start ======--> */}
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
                                <h2 class="title">Ready To Get Our Professional SEO Service Solutions ? </h2>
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
                                        <li><Link to="#">SEO Optimization</Link></li>
                                        <li><Link to="#">Digital Marketing</Link></li>
                                        <li><Link to="#">IT Consulting</Link></li>
                                        <li><Link to="#">Product Design</Link></li>
                                        <li><Link to="#">Web Development</Link></li>
                                        <li><Link to="#">Email Marketing</Link></li>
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
                                        <li><Link to="#">Faqs</Link></li>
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
                        Copyright @ 2021 All Right Reserve, Share By <Link to="https://nullphpscript.com">Nulled PHP Scripts</Link>
                    </div>
                </div>
            </footer>
            {/* <!--====== Template Footer End ======--> */}

        </div>



    );
}

export default Shop;