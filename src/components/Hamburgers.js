import React from "react";
import { useState } from 'react';
import { Link } from "react-router-dom"


//     const [isSubMenuOpen, setSubMenuOpen] = useState(false);
//     const toggleMenu = () => {
//         setMenuOpen(!isMenuOpen);

//         setSubMenuOpen(false);
//     };

//     const toggleSubMenu = () => {
//         setSubMenuOpen(!isSubMenuOpen);
//     };

//     return (
//         <div>
//             <div className="mobile-slide-panel" onClick={toggleMenu}>
//                 <div className="navbar-toggler">
//                     <span></span>
//                     <span></span>
//                     <span></span>
//                 </div>
//                 <div className="panel-overlay"></div>
//                 {isMenuOpen && (
//                     <div className="panel-inner">
//                         <div className="panel-logo">
//                             <img src="assets/img/logo.png" alt="" />
//                         </div>
//                         <nav className="mobile-menu">
//                             <ul className="primary-menu">
//                                 <li>
//                                     <Link to="/Home">Home</Link>
//                                 </li>
//                                 <li>
//                                     {/* <div onClick={toggleSubMenu}>Services</div>
//                                     {isSubMenuOpen && (
//                                         <ul className="submenu">
//                                             <li><Link to="/Software">Software Development</Link></li>
//                                             <li><Link to="/Web_app">Web Application Development</Link></li>
//                                             <li><Link to="/Mobile_app">Mobile Application Development</Link></li>
//                                             <li><Link to="/AI">Artificial Intelligence(AI)</Link></li>
//                                             <li><Link to="/ML">Machine Learning (ML)</Link></li>
//                                             <li><Link to="/Digital">Digital Marketing</Link></li>
//                                         </ul>
//                                     )} */}
//                                 </li>
//                                 <li>
//                                     <Link to="/Careers">Careers</Link>

//                                 </li>
//                                 <li>
//                                     <Link to="/About" className="active">About us</Link>
//                                 </li>
//                                 <li>
//                                     <Link to="/Contact" className="template-btn">
//                                         Contact Us
//                                         <i className="far fa-long-arrow-right"></i>
//                                     </Link>
//                                 </li>
//                             </ul>
//                         </nav>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// import React, { useState } from 'react';
// import './App.css'; // Include your styles in a separate CSS file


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
            <div className="#" onClick={toggleMenu}>
                <div className="navbar-toggler">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
            {isMenuOpen && (
                <div className=" mobile-slide-panel-1 slide-panel-1 hamburger-menu">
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
                                <li>
                                    <Link to="/Contact" className="template-btn">
                                        Contact Us
                                        <i className="far fa-long-arrow-right"></i>
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Hamburgers;




