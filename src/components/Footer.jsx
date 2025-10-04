import React from 'react';
import logo from '../assets/Images/logo-02.png'
import { Link } from 'react-router-dom';

function Footer() {

  return (
    <footer className="global-footer" style={{ marginTop: '2rem' }} id='lato-regular'>
      <div className="container">
        <div className="footer-rows">
          <div className="footer-links">
            <div className="footer-column">
              <div className="menu-footer-1-container">
                <ul id="menu-footer-1" className="menu">
                  <li
                    id="menu-item-33194"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33194"
                  >
                    <Link to="/about-us">About Us</Link>
                  </li>
                  <li
                    id="menu-item-33195"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33195"
                  >
                    <Link to="/projects">Projects</Link>
                  </li>
                  <li
                    id="menu-item-33196"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33196"
                  >
                    <Link to="/services">Services</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-column">
              <div className="menu-footer-2-container">
                <ul id="menu-footer-2" className="menu">
                  <li
                    id="menu-item-33198"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33198"
                  >
                    <Link to="/careers">Careers</Link>
                  </li>
                  <li
                    id="menu-item-33199"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33199"
                  >
                    <Link to="/offices">Offices</Link>
                  </li>
                  <li
                    id="menu-item-33204"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33204"
                  >
                    <Link to="/">Standards</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-column">
              <div className="menu-footer-3-container">
                <ul id="menu-footer-3" className="menu">
                  <li
                    id="menu-item-33203"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33203"
                  >
                    <Link to="/events">Events</Link>
                  </li>
                  <li
                    id="menu-item-33204"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33204"
                  >
                    <Link to="/blogs">Blogs</Link>
                  </li>
                  <li
                    id="menu-item-33200"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33200"
                  >
                    <Link to="/contact-us">Contact Us</Link>
                  </li>
                </ul>
              </div>
            </div>
            {/* <div className="footer-column">
              <div className="menu-footer-4-container">
                <ul id="menu-footer-4" className="menu">
                  <li
                    id="menu-item-33205"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33205"
                  >
                    <a href="contract-vehicles/index.html">Contract Vehicles</a>
                  </li>
                  <li
                    id="menu-item-33206"
                    className="menu-item menu-item-type-custom menu-item-object-custom menu-item-33206"
                  >
                    <a href="our-supply-chain/index.html">Suppliers</a>
                  </li>
                </ul>
              </div>
            </div> */}
          </div>
          <div className="social-links">
            <div className="logo-container">
              <img
                src={logo}
                alt="Cost Umbrella Logo"
              />
            </div>
            <div className="social-container">
              <div className="costumbrella-social-list">
                <ul className="soc-list">
                  <li className="soc-facebook">
                    <Link
                      to="https://www.facebook.com/costumbrella"
                      target="_blank"
                      aria-label="Visit our Facebook page"
                    >

                    </Link>
                  </li>
                  <li className="soc-instagram">
                    <Link
                      to="https://www.instagram.com/invites/contact/?igsh=zve4hn8mlv7d&utm_content=v9z0hah"
                      target="_blank"
                      aria-label="View our Instagram profile"
                    >

                    </Link>
                  </li>
                  <li className="soc-linkedin">

                    <Link
                      to="https://www.linkedin.com/company/costumbrella/"
                      target="_blank"
                      aria-label="Connect with us on LinkedIn"
                    >
                    </Link>
                  </li>
                  <li className="soc-twitter">
                    <Link
                      to="https://twitter.com/costumbrella"
                      target="_blank"
                      aria-label="Follow us on Twitter"
                    >

                    </Link>
                  </li>
                  <li className="soc-youtube">
                    <Link
                      to="https://youtube.com/@costumbrella?si=IfuA3d5_qgNsKW3l"
                      target="_blank"
                      aria-label="Watch our videos on YouTube"
                    >
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div
          className="footer-legal"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div>
            <p className="all-rights-reserved" id='lato-regular-italic'>
              <span>© 2024 Cost Umbrella. All Rights Reserved.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>

  );
}

export default Footer;