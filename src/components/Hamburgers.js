import React from "react";
import { useState } from 'react';
import { Link } from "react-router-dom"


function Hamburgers() {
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

    return (
        <div>
            {/* <Menu></Menu> */}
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
                                {/* <ul className="custom-menu"> </ul>*/}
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

        </div>
    );
}

export default Hamburgers;










