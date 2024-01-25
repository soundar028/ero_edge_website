import React from "react";
import Slick from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';

function Testimonial() {

    const settings = {

        infinite: true,
        // dots: true,
        arrows: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,

    };
    return (

        <div>
            {/*  <!--====== Testimonial Section Start ======--> */}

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
                                <Slick {...settings}>
                                    {/* <div className="testimonial-slider-one">     */}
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
                                    {/* </div> */}
                                </Slick>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!--====== Testimonial Section End ======--> */}
        </div>
    );

};

export default Testimonial;