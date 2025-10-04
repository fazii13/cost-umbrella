import React, { useState, useEffect } from 'react';
import { initJQueryFunctions } from '../scripts/main.js';
import { initJQueryFunctions2 } from '../scripts/maxmegamenueed8.js';
import { initJQueryFunctions3 } from '../scripts/hoverIntent.min3e5a.js';
import { initJQueryFunctions4 } from '../scripts/ae-panelsd829.js';
import { initJQueryFunctions5 } from '../scripts/costumbrella-functions-main4dc9.js';
import { initJQueryFunctions6 } from '../scripts/costumbrella-widgets-front4dc9.js';
import { initJQueryFunctions7 } from '../scripts/aesf-main4dc9.js';
import { initJQueryFunctions8 } from '../scripts/blocks-main4dc9.js';
import { initJQueryFunctions9 } from '../scripts/components-main4dc9.js';
import { initJQueryFunctions10 } from '../scripts/cyclyd829.js';
// import { initJQueryFunctions11 } from '../scripts/jquery.hammerd829.js';
import { initJQueryFunctions12 } from '../scripts/jquery.minaf6c.js';
import { initJQueryFunctions13 } from '../scripts/jquery-migrate.mind617.js';
// import { initJQueryFunctions14 } from '../scripts/mouse.min0028.js';
// import { initJQueryFunctions15 } from '../scripts/resizable.min0028.js';
import { initJQueryFunctions16 } from '../scripts/chart.min4dc9.js';
import logo from '../assets/Images/logo.png'
import Img from '../assets/Images/AboutUs-Nav.jpg'
import Img1 from '../assets/Images/OurWork-Nav.jpg'
import Img2 from '../assets/Images/Insights-Nav.jpg'
import Img3 from '../assets/Images/Offices-Nav.jpg'
import { Link } from 'react-router-dom';

function NavBar() {

  useEffect(() => {
    // Delay the initialization to ensure the DOM is fully ready
    const timer = setTimeout(() => {
      initJQueryFunctions();
      initJQueryFunctions2();
      initJQueryFunctions3();
      initJQueryFunctions4();
      initJQueryFunctions5();
      initJQueryFunctions6();
      initJQueryFunctions7();
      initJQueryFunctions8();
      initJQueryFunctions9();
      initJQueryFunctions10();
      // initJQueryFunctions11();
      initJQueryFunctions12();
      initJQueryFunctions13();
      // initJQueryFunctions14();
      // initJQueryFunctions15();
      initJQueryFunctions16();

    }, 10); // Adjust the delay as necessary

    return () => clearTimeout(timer); // Cleanup the timer on unmount
  }, []);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);
  };



  return (
    <>
      <div className="home page-template page-template-page-home page-home page page-id-33192 mega-menu-mega-menu app-data index-data singular-data page-data page-33192-data page-costumbrella-2021-data page-home-data front-page-data">

        {/* Google Tag Manager (noscript) */}
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W8L8LC" height="0" width="0"
          style={{ display: 'none', visibility: 'hidden' }}></iframe></noscript>
        {/* End Google Tag Manager (noscript) */}

        <div id="costumbrella-main-menu" home-url="/costumbrella.com/" theme-language="" site-url="/costumbrella.com/" site-alias="none"
          translations="$$single-page$$https://costumbrella.com/home-2019/">
          <div className="menu-container">
            <div id="mega-menu-wrap-mega-menu" className="mega-menu-wrap">
              <div class="mega-menu-toggle">
                <Link to="/" className="logo-container" > <img src={logo} alt="COST UMBRELLA" style={{ width: '80px', height: 'auto' }} /> </Link>
                <div class="mega-toggle-blocks-left"></div>

                <div class="mega-toggle-blocks-center"></div>
                <div onClick={toggleDropdown} class="mega-toggle-blocks-right">

                  <div class='mega-toggle-block mega-menu-toggle-block mega-toggle-block-1'

                    id='mega-toggle-block-1' tabindex='0'><span class='mega-toggle-label' role='button'
                      aria-expanded='false'><span class='mega-toggle-label-closed'></span><span
                        class='mega-toggle-label-open'></span></span></div>
                </div>
              </div>


              <ul id="mega-menu-mega-menu" className="mega-menu max-mega-menu mega-menu-horizontal mega-no-js"

                data-event="hover_intent" data-effect="fade_up" data-effect-speed="200"
                data-effect-mobile="disabled" data-effect-speed-mobile="0" data-mobile-force-width="false"
                data-second-click="go" data-document-click="collapse" data-vertical-behaviour="standard"
                data-breakpoint="1200" data-unbind="true">

                <Link to="/" className="logo-container">
                  <img src={logo} alt="COST UMBRELLA" style={{ width: '150px', height: 'auto' }} className="hide-on-mobile" />
                </Link>

                <li className='mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-menu-item-has-children mega-menu-megamenu mega-align-bottom-left mega-menu-grid mega-disable-link mega-menu-item-33186'
                  id='mega-menu-item-33186'>
                  <a id='lato-bold' className="mega-menu-link" tabIndex="0" aria-haspopup="true" aria-expanded="false" role="button">
                    About Us
                    <span className="mega-indicator"></span>
                  </a>
                  <ul className="mega-sub-menu">
                    <li className='mega-menu-row' id='mega-menu-33186-0'>
                      <ul className="mega-sub-menu">
                        <li className='mega-menu-column mega-menu-columns-3-of-12 mega-hide-on-mobile' id='mega-menu-33186-0-0'>
                          <ul className="mega-sub-menu">
                            <li className='mega-menu-item mega-menu-item-type-widget widget_custom_html mega-menu-item-custom_html-38'
                              id='mega-menu-item-custom_html-38'>
                              <div className="textwidget custom-html-widget">
                                <div className="megamenu-item-img-bg"
                                  style={{ backgroundImage: `url(${Img})` }}
                                  tabIndex="0">
                                </div>
                              </div>
                            </li>
                          </ul>
                        </li>
                        <li className='mega-menu-column mega-menu-columns-9-of-12 mega-hide-on-mobile' id='mega-menu-33186-0-1'>
                          <ul className="mega-sub-menu">
                            <li className='mega-menu-item mega-menu-item-type-widget widget_custom_html mega-menu-item-custom_html-39'
                              id='mega-menu-item-custom_html-39'>
                              <div className="textwidget custom-html-widget">
                                <style>
                                  {`
                                    .megamenu-msp-col a {
                                        color: white;
                                    }
                                    `}
                                </style>
                                <div className="megamenu-item">
                                  <div className="megamenu-msp-container">
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 id='lato-bold'>About Us</h3>
                                      <p style={{ color: 'white' }} id='lato-regular'>Cost Umbrella offer accurate, creative cost <br /> control services for effective, successful construction project.</p>
                                      <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          id='lato-bold'
                                          to="/about-us"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          Read More
                                        </Link>
                                      </div>
                                    </div>
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 id='lato-bold'>Leadership</h3>
                                      <p style={{ color: 'white' }} id='lato-regular'>Our leadership inspires innovation and <br /> excellence in cost estimation and project management.</p>
                                      <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          id='lato-bold'
                                          to="/our-leadership"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          Read More
                                        </Link>
                                      </div>
                                    </div>
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 id='lato-bold'>Vision & Mission </h3>
                                      <p style={{ color: 'white' }} id='lato-regular'>Innovating Cost Management for Construction Excellence: Streamlining processes, optimizing resources.</p>
                                      <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          id='lato-bold'
                                          to="/vision"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          Read More
                                        </Link>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </li>
                        <li className='mega-menu-column mega-menu-columns-12-of-12 mega-hide-on-desktop' id='mega-menu-33186-0-2'>

                          {isDropdownOpen && (
                            <ul className="mega-sub-menu">
                              <li className='mega-menu-item mega-menu-item-type-widget widget_nav_menu mega-menu-item-nav_menu-27'
                                id='mega-menu-item-nav_menu-27'>
                                <div className="menu-our-work-mobile-dropdown-container">
                                  <ul id="menu-our-work-mobile-dropdown" className="menu">
                                    <li id="menu-item-33294" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33294">
                                      <Link to="/about-us" id='lato-regular' onClick={closeDropdown}>About Us</Link>
                                    </li>
                                    <li id="menu-item-33295" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33295">
                                      <Link to="/our-leadership" id='lato-regular' onClick={closeDropdown}>Leadership</Link>
                                    </li>
                                    <li id="menu-item-33296" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33296">
                                      <Link to="/vision" id='lato-regular' onClick={closeDropdown}>Vision & Mission</Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                            </ul>
                          )}
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>



                <li className='mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-menu-item-has-children mega-menu-megamenu mega-align-bottom-left mega-menu-grid mega-disable-link mega-menu-item-33186'
                  id='mega-menu-item-33186'>
                  <a id='lato-bold' className="mega-menu-link" tabIndex="0" aria-haspopup="true" aria-expanded="false" role="button">
                    Our Work
                    <span className="mega-indicator"></span>
                  </a>
                  <ul className="mega-sub-menu">
                    <li className='mega-menu-row' id='mega-menu-33186-0'>
                      <ul className="mega-sub-menu">
                        <li className='mega-menu-column mega-menu-columns-3-of-12 mega-hide-on-mobile' id='mega-menu-33186-0-0'>
                          <ul className="mega-sub-menu">
                            <li className='mega-menu-item mega-menu-item-type-widget widget_custom_html mega-menu-item-custom_html-38'
                              id='mega-menu-item-custom_html-38'>
                              <div className="textwidget custom-html-widget">
                                <div className="megamenu-item-img-bg"
                                  style={{ backgroundImage: `url(${Img1})` }}
                                  tabIndex="0">
                                </div>
                              </div>
                            </li>
                          </ul>
                        </li>
                        <li className='mega-menu-column mega-menu-columns-9-of-12 mega-hide-on-mobile' id='mega-menu-33186-0-1'>
                          <ul className="mega-sub-menu">
                            <li className='mega-menu-item mega-menu-item-type-widget widget_custom_html mega-menu-item-custom_html-39'
                              id='mega-menu-item-custom_html-39'>
                              <div className="textwidget custom-html-widget">
                                <style>
                                  {`.megamenu-msp-col a { 
                                  color: white;
                                  `}
                                </style>
                                <div className="megamenu-item">
                                  <div className="megamenu-msp-container">
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 id='lato-bold'>Services</h3>
                                      <p><Link to="/services-details/program/project-management" id='lato-regular'>Program / Project Management</Link></p>
                                      <p><Link to="/services-details/feasibility" id='lato-regular'>Feasibility and Financial Modelling</Link></p>
                                      <p><Link to="/services-details/quantity-surveying" id='lato-regular'>Quantity Surveying</Link></p>
                                      <p><Link to="/services-details/cost-management" id='lato-regular'>Cost Management</Link></p>
                                      {/* <p style={{ color: 'white' }}>
                                        Expert cost estimation services tailored to the unique needs of each construction project.
                                      </p> */}
                                      <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          to="/services"
                                          id='lato-bold'
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          View all services
                                        </Link>
                                      </div>
                                    </div>
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 id='lato-bold'>Projects</h3>
                                      <p><Link to="/project8" id='lato-regular'>Life Style Hotel Yanbu</Link></p>
                                      <p><Link to="/project14" id='lato-regular'>MASAR PK A-Makkah</Link></p>
                                      <p><Link to="/project22" id='lato-regular'>Zayed National Museum Abu Dhabi</Link></p>
                                      <p><Link to="/project43" id='lato-regular'>NUST University Islamabad</Link></p>
                                      <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          id='lato-bold'
                                          to="/projects"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          View all projects
                                        </Link>
                                      </div>
                                    </div>
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 id='lato-bold'>Markets</h3>
                                      <p style={{ color: 'white' }} id='lato-regular'>
                                        Custom cost solutions for diverse construction and infrastructure markets.
                                      </p>
                                      <div className="bottom-btn" style={{ marginTop: '142px', position: 'unset' }}>
                                        <Link
                                          id='lato-bold'
                                          to="/markets"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          View all projects
                                        </Link>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </li>
                        <li className='mega-menu-column mega-menu-columns-12-of-12 mega-hide-on-desktop' id='mega-menu-33186-0-2'>
                          {isDropdownOpen && (
                            <ul className="mega-sub-menu">
                              <li className='mega-menu-item mega-menu-item-type-widget widget_nav_menu mega-menu-item-nav_menu-27'
                                id='mega-menu-item-nav_menu-27'>
                                <div className="menu-our-work-mobile-dropdown-container">
                                  <ul id="menu-our-work-mobile-dropdown" className="menu">
                                    <li id="menu-item-33294" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33294">
                                      <Link to="/services" onClick={closeDropdown}>Services</Link>
                                    </li>
                                    <li id="menu-item-33295" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33295">
                                      <Link to="/projects" >Projects</Link>
                                    </li>
                                    <li id="menu-item-33296" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33296">
                                      <Link to="/" onClick={closeDropdown}>Markets</Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                            </ul>
                          )}
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className='mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-menu-item-has-children mega-menu-megamenu mega-align-bottom-left mega-menu-grid mega-disable-link mega-menu-item-33186'
                  id='mega-menu-item-33186'>
                  <a id='lato-bold' className="mega-menu-link" tabIndex="0" aria-haspopup="true" aria-expanded="false" role="button">
                    Insights
                    <span className="mega-indicator"></span>
                  </a>
                  <ul className="mega-sub-menu">
                    <li className='mega-menu-row' id='mega-menu-33186-0'>
                      <ul className="mega-sub-menu">
                        <li className='mega-menu-column mega-menu-columns-3-of-12 mega-hide-on-mobile' id='mega-menu-33186-0-0'>
                          <ul className="mega-sub-menu">
                            <li className='mega-menu-item mega-menu-item-type-widget widget_custom_html mega-menu-item-custom_html-38'
                              id='mega-menu-item-custom_html-38'>
                              <div className="textwidget custom-html-widget">
                                <div className="megamenu-item-img-bg"
                                  style={{ backgroundImage: `url(${Img2})` }}
                                  tabIndex="0">
                                </div>
                              </div>
                            </li>
                          </ul>
                        </li>
                        <li className='mega-menu-column mega-menu-columns-9-of-12 mega-hide-on-mobile' id='mega-menu-33186-0-1'>
                          <ul className="mega-sub-menu">
                            <li className='mega-menu-item mega-menu-item-type-widget widget_custom_html mega-menu-item-custom_html-39'
                              id='mega-menu-item-custom_html-39'>
                              <div className="textwidget custom-html-widget">
                                <style>
                                  {`
                                    .megamenu-msp-col a {
                                        color:white;
                                    }
                                    `}
                                </style>
                                <div className="megamenu-item">
                                  <div className="megamenu-msp-container">
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 id='lato-bold'>Blogs</h3>
                                      <p style={{ color: 'white' }} id='lato-regular'>
                                        Stay informed with expert insights and <br /> industry updates in cost estimation.
                                      </p>
                                      <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          id='lato-bold'
                                          to="/blogs"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          Click to View
                                        </Link>
                                      </div>
                                    </div>
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 id='lato-bold'>CPD</h3>
                                      <p style={{ color: 'white' }} id='lato-regular'>
                                        Fostering professional growth through <br /> continuous learning in cost management
                                      </p>

                                      <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          id='lato-bold'
                                          to="/CPD"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          Click to View
                                        </Link>
                                      </div>
                                    </div>
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 id='lato-bold'>Event</h3>
                                      <p style={{ color: 'white' }} id='lato-regular'>
                                        Collaboration and knowledge-sharing events in cost estimation.
                                      </p>
                                      <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          id='lato-bold'
                                          to="/events"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          Click to View
                                        </Link>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </li>
                        <li className='mega-menu-column mega-menu-columns-12-of-12 mega-hide-on-desktop' id='mega-menu-33186-0-2'>
                          {isDropdownOpen && (
                            <ul className="mega-sub-menu">
                              <li className='mega-menu-item mega-menu-item-type-widget widget_nav_menu mega-menu-item-nav_menu-27'
                                id='mega-menu-item-nav_menu-27'>
                                <div className="menu-our-work-mobile-dropdown-container">
                                  <ul id="menu-our-work-mobile-dropdown" className="menu">
                                    <li id="menu-item-33294" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33294">
                                      <Link to="/blogs" id='lato-regular' onClick={closeDropdown}>Blogs</Link>
                                    </li>
                                    <li id="menu-item-33295" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33295">
                                      <Link to="/CPD" id='lato-regular' onClick={closeDropdown}>CPD</Link>
                                    </li>
                                    <li id="menu-item-33296" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33296">
                                      <Link to="/events" id='lato-regular' onClick={closeDropdown}>Events</Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                            </ul>
                          )}
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li
                  className="mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-align-bottom-left mega-menu-flyout mega-menu-item-33188"
                  id="mega-menu-item-33188"
                >
                  <Link className="mega-menu-link" to="/careers" tabIndex="0" id='lato-bold'>
                    Careers
                  </Link>
                </li>
                <li
                  className="mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-align-bottom-left mega-menu-flyout mega-menu-item-33189"
                  id="mega-menu-item-33189"
                >
                  <Link className="mega-menu-link" to="/clients" tabIndex="0" id='lato-bold'>
                    Clients
                  </Link>
                </li>
                <li
                  className="mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-menu-item-has-children mega-menu-megamenu mega-align-bottom-left mega-menu-grid mega-disable-link mega-menu-item-33191"
                  id="mega-menu-item-33191"
                >
                  <a
                    id='lato-bold'
                    className="mega-menu-link"
                    tabIndex="0"
                    aria-haspopup="true"
                    aria-expanded="false"
                    role="button"
                  >
                    Locations
                    <span className="mega-indicator"></span>
                  </a>
                  <ul className="mega-sub-menu">
                    <li className='mega-menu-row' id='mega-menu-33186-0'>
                      <ul className="mega-sub-menu">
                        <li
                          className="mega-menu-column mega-menu-columns-3-of-12 mega-hide-on-mobile"
                          id="mega-menu-33191-0-0"
                        >
                          <ul className="mega-sub-menu">
                            <li
                              className="mega-menu-item mega-menu-item-type-widget widget_custom_html mega-menu-item-custom_html-42"
                              id="mega-menu-item-custom_html-42"
                            >
                              <div className="textwidget custom-html-widget">
                                <div className="megamenu-item-img-bg"
                                  style={{ backgroundImage: `url(${Img3})` }}
                                  tabIndex="0">
                                  {/* <h3 style={{ color: 'white' }}>Our offices</h3>
                                  <p style={{ color: 'white' }}>We have offices around the country. Find one near you.</p> */}
                                  <div className="bottom-btn">
                                    <Link
                                      id='lato-bold'
                                      style={{ color: 'white' }}
                                      to="/offices"
                                      className="costumbrella-global-cta costumbrella-global-cta-bold costumbrella-global-cta-xs costumbrella-global-cta-green-solid costumbrella-global-cta"
                                    >
                                      Our offices
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </li>
                        <li className='mega-menu-column mega-menu-columns-9-of-12 mega-hide-on-mobile' id='mega-menu-33186-0-1'>
                          <ul className="mega-sub-menu">
                            <li className='mega-menu-item mega-menu-item-type-widget widget_custom_html mega-menu-item-custom_html-39'
                              id='mega-menu-item-custom_html-39'>
                              <div className="textwidget custom-html-widget">
                                <style>
                                  {`
                                    .megamenu-msp-col a {
                                        color: white;
                                    }
                                    `}
                                </style>
                                <div className="megamenu-item">
                                  <div className="megamenu-msp-container">
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 style={{ color: '#68B345' }} id='lato-bold'>Head Office</h3>
                                      <Link to='/offices'>
                                        <p style={{ color: 'white' }} id='lato-regular'>United Arab Emirates</p>

                                      </Link>
                                      <Link to='/offices'>
                                        <p style={{ color: 'white' }} id='lato-regular'>
                                          00971-55-503 5210
                                        </p>
                                      </Link>
                                      <Link to='/offices'>
                                        <p style={{ color: 'white' }} id='lato-regular'>00971-42-36 4855</p>
                                      </Link>
                                      {/* <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          to="/projects"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          View all projects
                                        </Link>
                                      </div> */}
                                    </div>
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 style={{ color: '#68B345' }} id='lato-bold'>Regional Office</h3>
                                      <Link to='/offices'>
                                        <p style={{ color: 'white' }} id='lato-regular'>Kingdome of Saudi Arabia</p>
                                      </Link>
                                      <Link to='/offices'>
                                        <p style={{ color: 'white' }} id='lato-regular'>
                                          +966 (0)12 6070017
                                        </p>
                                      </Link>
                                      <Link to='/offices'>
                                        <p style={{ color: 'white' }} id='lato-regular'>+966 (0)58 1695129</p>
                                      </Link>
                                      {/* <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          to="/projects"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          View all projects
                                        </Link>
                                      </div> */}
                                    </div>
                                    <div className="megamenu-msp-col" tabIndex="0">
                                      <h3 style={{ color: '#68B345' }} id='lato-bold'>Regional Office</h3>
                                      <Link to='/offices'>
                                        <p style={{ color: 'white' }} id='lato-regular'>Pakistan</p>
                                      </Link>
                                      <Link to='/offices'>
                                        <p style={{ color: 'white' }} id='lato-regular'>
                                          0092-51 5915900
                                        </p>
                                      </Link>
                                      <Link to='/offices'>
                                        <p style={{ color: 'white' }} id='lato-regular'>0092-3355965900 </p>
                                      </Link>
                                      {/* <div className="bottom-btn" style={{ marginTop: '70px', position: 'unset' }}>
                                        <Link
                                          to="/"
                                          className="costumbrella-global-cta costumbrella-global-cta-xs costumbrella-global-cta-green-transparent"
                                          onClick={(e) => {
                                            // If the middle mouse button is clicked (button === 1), do nothing and let the browser handle it
                                            if (e.button === 1) {
                                              return;
                                            }
                                          }}
                                        >
                                          View all events
                                        </Link>
                                      </div> */}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </li>
                        <li className='mega-menu-column mega-menu-columns-12-of-12 mega-hide-on-desktop' id='mega-menu-33186-0-2'>
                          {isDropdownOpen && (
                            <ul className="mega-sub-menu">
                              <li className='mega-menu-item mega-menu-item-type-widget widget_nav_menu mega-menu-item-nav_menu-27'
                                id='mega-menu-item-nav_menu-27'>
                                <div className="menu-our-work-mobile-dropdown-container">
                                  <ul id="menu-our-work-mobile-dropdown" className="menu">
                                    <li id="menu-item-33294" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33294">
                                      <Link to="/offices" onClick={closeDropdown}>United Arab Emirates</Link>
                                    </li>
                                    <li id="menu-item-33295" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33295">
                                      <Link to="/offices" onClick={closeDropdown}>Kingdome of Saudi Arabia</Link>
                                    </li>
                                    <li id="menu-item-33296" className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33296">
                                      <Link to="/offices" onClick={closeDropdown}>Pakistan</Link>
                                    </li>
                                  </ul>
                                </div>
                              </li>
                            </ul>
                          )}
                        </li>
                      </ul>
                    </li>
                  </ul>
                </li>


                {/* Additional menu items... */}
              </ul>
            </div>
          </div>
        </div >

      </div >
    </>
  )
}

export default NavBar

