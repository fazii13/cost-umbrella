import React, { useEffect } from 'react';
import Banner from '../../assets/Images/Office-Banner.png'
import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineMailOpen } from "react-icons/hi";
import { IoLocationOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';

const Offices = () => {

    useEffect(() => {
        // Scroll to top when the component mounts
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <div className="office-accordion-container lato-bold" style={{ marginTop: '6rem' }}>
                <h4 id='lato-bold' style={{ color: '#68B345', textTransform: 'none', textAlign: 'center' }}>
                    Strengthening Partnerships Across the UAE, KSA, and Pakistan to Drive Excellence
                </h4>
                <div
                    id="office-accordion-map"
                    style={{
                        marginTop: '5rem',
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap' // To ensure wrapping on smaller screens
                    }}
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d8105.377874609872!2d55.270493417133146!3d25.185163247376792!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f696ce5acb235%3A0x76ef71dc2ae7677a!2sInvox%20Business%20Center%20(Business%20Bay%20Branch)!5e0!3m2!1sen!2s!4v1728735158826!5m2!1sen!2s"
                        width="100%" // This will take full width on smaller screens
                        height="300"
                        allowFullScreen=""
                        loading="lazy"
                        style={{ flex: '1 1 300px', marginRight: '2rem', minWidth: '300px' }}
                    ></iframe>
                    <div style={{ flex: '1 1 300px', minWidth: '300px', justifyContent: 'flex-end' }}>
                        <h4
                            className='lato-bold'
                            style={{
                                color: '#1975B9',
                            }}
                        >
                            United Arab Emirates (Head Office)
                        </h4>


                        <h6 className='lato-regular' style={{ marginTop: '2rem' }}>
                            <FaWhatsapp style={{ color: 'black', marginRight: '0.5rem', justifyContent: 'flex-end' }} /> 00971-55-503 5210
                        </h6>
                        <h6 className='lato-regular'>
                            <FiPhone style={{ color: 'black', marginRight: '0.5rem', justifyContent: 'flex-end' }} /> 00971-42-36 4855
                        </h6>
                        <h6 className='lato-regular' style={{ textTransform: 'none' }}>
                            <HiOutlineMailOpen style={{ color: 'black', marginRight: '0.5rem', justifyContent: 'flex-end' }} /> info@costumbrella.com
                        </h6>

                        <p style={{ textAlign: 'left', display: 'flex', alignItems: 'center' }}>
                            <IoLocationOutline style={{ color: 'black', marginRight: '0.5rem', fontSize: '1.5rem' }} />
                            <span className='lato-regular'>
                                West Burry Tower 3rd Floor opposite to Opal Tower Business Bay Dubai
                            </span>
                        </p>
                        <Link to="https://wa.me/971555035210" target="_blank" rel="noopener noreferrer">
                            {/* <button
                                id='lato-regular'
                                className="form-submit-btn costumbrella-global-cta costumbrella-global-cta-bold costumbrella-global-cta-sml costumbrella-global-cta-l-green-transparent costumbrella-global-cta"
                                type="submit"
                                onClick={() => Navigate("/contact-us")}
                                style={{ fontWeight: 'normal', color: '#1975B9', borderColor: '#68B345', marginTop: '3rem', marginBottom: '2rem' }}
                            >
                                Chat on WhatsApp
                            </button> */}
                            <button type="button" class="btn" style={{ color: 'white', backgroundColor: '#1975B9', marginTop: '1.5rem', marginBottom: '2rem', textEmphasis: 'none' }}><FaWhatsapp style={{ color: '#25d366', fontSize: '1.5rem', marginRight: '3px' }} /> Chat on WhatsApp</button>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="office-accordion-container" style={{ marginTop: '6rem' }}>
                <div
                    id="office-accordion-map"
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap' // To ensure wrapping on smaller screens
                    }}
                >
                    <div style={{ flex: '1 1 300px', minWidth: '300px', justifyContent: 'flex-end' }}>
                        <h4
                            className='lato-bold'
                            style={{
                                color: '#1975B9',
                                marginTop: window.innerWidth <= 770 ? '2rem' : '0'
                            }}
                        >
                            Kingdome of Saudi Arabia
                        </h4>
                        <h6 className='lato-regular' style={{ marginTop: '2rem' }}>
                            <FaWhatsapp style={{ color: 'black', marginRight: '0.5rem', justifyContent: 'flex-end', textAlign: 'righ' }} /> +966 (0)12 6070017
                        </h6>
                        <h6 className='lato-regular'>
                            <FiPhone style={{ color: 'black', marginRight: '0.5rem', justifyContent: 'flex-end' }} /> +966 (0)58 1695129
                        </h6>
                        <h6 className='lato-regular' style={{ textTransform: 'none' }}>
                            <HiOutlineMailOpen style={{ color: 'black', marginRight: '0.5rem', justifyContent: 'flex-end' }} /> info@costumbrella.com
                        </h6>
                        <p style={{ textAlign: 'left', display: 'flex', alignItems: 'center' }}>
                            <IoLocationOutline style={{ color: 'black', marginRight: '0.5rem', fontSize: '1.2rem' }} />
                            <span className='lato-regular'>
                                Al-Faysaleyah District, Building 7411, P.O Box 23442, Jeddah
                            </span>
                        </p>
                        {/* <a href="https://wa.me/9660126070017" target="_blank" rel="noopener noreferrer">
                            <button>Chat on WhatsApp</button>
                        </a> */}
                        <Link to="https://wa.me/966581695129" target="_blank" rel="noopener noreferrer">
                            <button type="button" class="btn" style={{ color: 'white', backgroundColor: '#1975B9', marginTop: '3rem', marginBottom: '2rem', textEmphasis: 'none' }}><FaWhatsapp style={{ color: '#25d366', fontSize: '1.5rem', marginRight: '3px' }} /> Chat on WhatsApp</button>
                        </Link>

                    </div>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d29683.411391480066!2d39.15810135665846!3d21.569271899999993!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x15c3d0428d472395%3A0x9958370f3ee81ace!2zSkRCRjMxNDEsIDMxNDEgQWwgUmFhcywgNzQ0MNiMINit2Yog2KfZhNmB2YrYtdmE2YrYqdiMINis2K_YqSAyMzQ0MiwgU2F1ZGkgQXJhYmlh!5e0!3m2!1sen!2s!4v1727469309730!5m2!1sen!2s"
                        width="100%" // This will take full width on smaller screens
                        height="300"
                        allowFullScreen=""
                        loading="lazy"
                        style={{ flex: '1 1 300px', marginRight: '2rem', minWidth: '300px' }}
                    ></iframe>
                </div>
            </div>

            <div className="office-accordion-container" style={{ marginTop: '6rem' }}>
                <div
                    id="office-accordion-map"
                    style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap' // To ensure wrapping on smaller screens
                    }}
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53161.499519493445!2d73.12859179283957!3d33.615844499999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfeb0050cf5e05%3A0xb4dc7a723cb4f66a!2sCost%20Umbrella!5e0!3m2!1sen!2s!4v1727469366673!5m2!1sen!2s"
                        width="100%" // This will take full width on smaller screens
                        height="300"
                        allowFullScreen=""
                        loading="lazy"
                        style={{ flex: '1 1 300px', marginRight: '2rem', minWidth: '300px' }}
                    ></iframe>
                    <div style={{ flex: '1 1 300px', minWidth: '300px', justifyContent: 'flex-end' }}>
                        <h4
                            className='lato-bold'
                            style={{
                                color: '#1975B9',
                                marginTop: window.innerWidth <= 770 ? '2rem' : '0'
                            }}
                        >
                            Pakistan
                        </h4>


                        <h6 className='lato-regular' style={{ marginTop: '2rem' }}>
                            <FaWhatsapp style={{ color: 'black', marginRight: '0.5rem', justifyContent: 'flex-end' }} /> 0092-301-4144478
                        </h6>
                        <h6 className='lato-regular'>
                            <FiPhone style={{ color: 'black', marginRight: '0.5rem', justifyContent: 'flex-end' }} /> 0092-(3)42-580 5308
                        </h6>
                        <h6 className='lato-regular' style={{ textTransform: 'none' }}>
                            <HiOutlineMailOpen style={{ color: 'black', marginRight: '0.5rem', justifyContent: 'flex-end' }} /> info@costumbrella.com
                        </h6>
                        <p style={{ textAlign: 'left', display: 'flex', alignItems: 'center' }}>
                            <IoLocationOutline style={{ color: 'black', marginRight: '0.5rem', fontSize: '2rem' }} />
                            <span className='lato-regular'>
                                Manchester Royal , Plot 39 ,40 & 46 ,Second Floor , Block Business Square , Gulberg Green Islamabad, Pakistan
                            </span>
                        </p>
                        <Link to="https://wa.me/923355965900" target="_blank" rel="noopener noreferrer">
                            <button type="button" class="btn" style={{ color: 'white', backgroundColor: '#1975B9', marginTop: '2rem', marginBottom: '2rem', textEmphasis: 'none' }}><FaWhatsapp style={{ color: '#25d366', fontSize: '1.5rem', marginRight: '3px' }} /> Chat on WhatsApp</button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Offices