import React, { useEffect } from 'react';
import Contact from '../../assets/Images/contact-us.png';
import { Link } from 'react-router-dom';

const ContactUs = () => {

  useEffect(() => {
    // Scroll to top when the component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <div className="wrap" role="document">
        <div className="content">
          <main className="main" style={{ textAlign: 'justify' }}>
            <div
              className="page-header costumbrella-page-header"
              style={{
                backgroundImage: `url(${Contact})`,
                backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent dark overlay
                zIndex: 1, // Places the overlay behind the text
              }}
            >
              <div className="costumbrella-page-header-container">
                <h1 id='lato-bold' style={{ textAlign: 'center' }}>Contact Us</h1>
                <nav aria-label="breadcrumb" style={{ display: 'flex', justifyContent: 'center' }}>
                  <ol className="breadcrumb" style={{ color: 'white' }}>
                    <li className="breadcrumb-item">
                      <Link to="/" style={{ color: 'white' }}>Home</Link>
                    </li>
                    <span style={{ color: 'white', margin: '0 8px' }}>/</span> {/* Slash styled inline */}
                    <li className="breadcrumb-item active" aria-current="page" style={{ color: 'white' }}>Contact</li>
                  </ol>
                </nav>
              </div>
            </div>
            <div className="costumbrella-page-content">
              <div className="costumbrella-content-container costumbrella-content-container-narrow">
                <div className="costumbrella-main-content">
                  <h5 style={{ textTransform: 'none' }} id='lato-regular'>At <strong style={{ color: '#0175A6' }}>Cost Umbrella,</strong> we believe that effective communication is key to a successful partnership. Whether you have questions about our services, wish to discuss your project needs, or need further assistance, we’re here to help!</h5>


                  <h2 id='lato-regular' style={{ color: '#68B345', marginTop: '2rem' }}>Send Us a Message</h2>
                  <p id='lato-regular'>
                    We’d love to hear from you! Please fill out the form below, and a member of our team will respond to your inquiry promptly.
                  </p>
                  <h2 id='lato-regular' style={{ color: '#68B345', marginTop: '2rem' }}>Frequently Asked Questions</h2>

                  {/* <h3 style={{ fontSize: 28 }}>
                    Questions and answers for current and previous employees
                  </h3> */}
                  <div
                    id="faq-1"
                    className="costumbrella-custom-block block-accordion accordion costumbrella-accordion"
                    style={{ marginTop: 40, marginBottom: 40 }}
                  >
                    <div className="card" style={{ borderRadius: '30px' }}>
                      <div className="card-header" style={{ background: '#1975B9' }} id="faq-1-title-0">
                        <h2>
                          <button
                            id='lato-regular'
                            className="btn btn-link btn-block text-left"
                            type="button"
                            data-toggle="collapse"
                            data-target="#faq-1-content-0"
                            aria-expanded="false"
                            aria-controls="faq-1-content-0"
                          >
                            What services does Cost Umbrella offer?
                            <i className="fas fa-chevron-down" />
                          </button>
                        </h2>
                      </div>
                      <div
                        id="faq-1-content-0"
                        className="collapse "
                        aria-labelledby="faq-1-title-0"
                        data-parent="#faq-1"
                      >
                        <div className="card-body">
                          <h4 id='lato-regular'
                            style={{
                              boxSizing: "border-box",
                              overflowWrap: "break-word",
                              fontFamily: '"costumbrella Sans", sans-serif',
                              fontSize: 16,
                              lineHeight: "1.7",
                              margin: "0.5em 0px"
                            }}
                          >
                            We provide a comprehensive range of services, including:
                          </h4>
                          <p>
                            <strong style={{ color: '#68B345' }}>Cost Estimation:</strong> Accurate and detailed cost analyses tailored to your project needs.
                          </p>
                          <p>
                            <strong style={{ color: '#68B345' }}>Project Management Solutions:</strong> End-to-end project management ensuring timelines and budgets are met.
                          </p>
                          <p>
                            <strong style={{ color: '#68B345' }}>Value Engineering:</strong> Identifying opportunities to enhance the project value without compromising quality.
                          </p>
                          <p>
                            <strong style={{ color: '#68B345' }}>Strategic Planning:</strong> Consulting services to help guide project development effectively.
                          </p>
                          <p>&nbsp;</p>
                        </div>
                      </div>
                    </div>
                    <div className="card" style={{ borderRadius: '30px' }}>
                      <div className="card-header" style={{ background: '#1975B9' }} id="faq-1-title-1">
                        <h2>
                          <button
                            id='lato-regular'
                            className="btn btn-link btn-block text-left"
                            type="button"
                            data-toggle="collapse"
                            data-target="#faq-1-content-1"
                            aria-expanded="false"
                            aria-controls="faq-1-content-1"
                          >
                            How can I request a quote for my project? <i className="fas fa-chevron-down" />
                          </button>
                        </h2>
                      </div>
                      <div
                        id="faq-1-content-1"
                        className="collapse "
                        aria-labelledby="faq-1-title-1"
                        data-parent="#faq-1"
                      >
                        <div className="card-body">
                          <h4 id='lato-regular'
                            style={{
                              boxSizing: "border-box",
                              overflowWrap: "break-word",
                              fontFamily: '"costumbrella Sans", sans-serif',
                              fontSize: 16,
                              lineHeight: "1.7",
                              margin: "0.5em 0px"
                            }}
                          >
                            To request a quote, you can fill out the contact form above with your project details. Alternatively, you can reach out directly via phone or email. Providing specific information about your project will help us offer a more accurate estimate.
                          </h4>
                        </div>
                      </div>
                    </div>
                    <div className="card" style={{ borderRadius: '30px' }}>
                      <div className="card-header" style={{ background: '#1975B9' }} id="faq-1-title-2">
                        <h2>
                          <button
                            id='lato-regular'
                            className="btn btn-link btn-block text-left"
                            type="button"
                            data-toggle="collapse"
                            data-target="#faq-1-content-2"
                            aria-expanded="false"
                            aria-controls="faq-1-content-2"
                          >
                            Typical turnaround time for receiving a response?
                            <i className="fas fa-chevron-down" />
                          </button>
                        </h2>
                      </div>
                      <div
                        id="faq-1-content-2"
                        className="collapse "
                        aria-labelledby="faq-1-title-2"
                        data-parent="#faq-1"
                      >
                        <div className="card-body">
                          <p id='lato-regular'>
                            We aim to respond to all inquiries within 24 hours. If you have an urgent matter, please call us directly for immediate assistance.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card" style={{ borderRadius: '30px' }}>
                      <div className="card-header" style={{ background: '#1975B9' }} id="faq-1-title-3">
                        <h2>
                          <button
                            id='lato-regular'
                            className="btn btn-link btn-block text-left"
                            type="button"
                            data-toggle="collapse"
                            data-target="#faq-1-content-3"
                            aria-expanded="false"
                            aria-controls="faq-1-content-3"
                          >
                            Can I meet with your team to discuss my project in detail? <i className="fas fa-chevron-down" />
                          </button>
                        </h2>
                      </div>
                      <div
                        id="faq-1-content-3"
                        className="collapse "
                        aria-labelledby="faq-1-title-3"
                        data-parent="#faq-1"
                      >
                        <div className="card-body">
                          <p id='lato-regular'>
                            Certainly! We encourage in-person or virtual meetings to understand your project requirements better. Please contact us to schedule a convenient time for a discussion.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card" style={{ borderRadius: '30px' }}>
                      <div className="card-header" style={{ background: '#1975B9' }} id="faq-1-title-4">
                        <h2>
                          <button
                            id='lato-regular'
                            className="btn btn-link btn-block text-left"
                            type="button"
                            data-toggle="collapse"
                            data-target="#faq-1-content-4"
                            aria-expanded="false"
                            aria-controls="faq-1-content-4"
                          >
                            Do you work with clients outside of your local area?
                            <i className="fas fa-chevron-down" />
                          </button>
                        </h2>
                      </div>
                      <div
                        id="faq-1-content-4"
                        className="collapse "
                        aria-labelledby="faq-1-title-4"
                        data-parent="#faq-1"
                      >
                        <div className="card-body">
                          <p id='lato-regular'>
                            Yes, we proudly serve a diverse range of clients, both locally and internationally. Our team is equipped to handle projects in various locations and is knowledgeable about local regulations and standards.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card" style={{ borderRadius: '30px' }}>
                      <div className="card-header" style={{ background: '#1975B9' }} id="faq-1-title-5">
                        <h2>
                          <button
                            id='lato-regular'
                            className="btn btn-link btn-block text-left"
                            type="button"
                            data-toggle="collapse"
                            data-target="#faq-1-content-5"
                            aria-expanded="false"
                            aria-controls="faq-1-content-5"
                          >
                            What industries do you typically work with?
                            <i className="fas fa-chevron-down" />
                          </button>
                        </h2>
                      </div>
                      <div
                        id="faq-1-content-5"
                        className="collapse "
                        aria-labelledby="faq-1-title-5"
                        data-parent="#faq-1"
                      >
                        <div className="card-body">
                          <p id='lato-regular'>
                            We have extensive experience across a variety of sectors, including:
                          </p>
                          <p id='lato-regular'>
                            <strong style={{ color: '#68B345' }}>Infrastructure Development</strong>
                          </p>
                          <p id='lato-regular'>
                            <strong style={{ color: '#68B345' }}>Commercial and Residential Construction</strong>
                          </p>
                          <p id='lato-regular'>
                            <strong style={{ color: '#68B345' }}>Public Sector Projects</strong>
                          </p>
                          <p id='lato-regular'>
                            <strong style={{ color: '#68B345' }}>Industrial Projects</strong>
                          </p>
                          <p id='lato-regular'>
                            <strong style={{ color: '#68B345' }}>Healthcare etc</strong>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="card" style={{ borderRadius: '30px' }}>
                      <div className="card-header" style={{ background: '#1975B9' }} id="faq-1-title-6">
                        <h2>
                          <button
                            id='lato-regular'
                            className="btn btn-link btn-block text-left"
                            type="button"
                            data-toggle="collapse"
                            data-target="#faq-1-content-6"
                            aria-expanded="false"
                            aria-controls="faq-1-content-6"
                          >
                            How can I provide feedback about your services?
                            <i className="fas fa-chevron-down" />
                          </button>
                        </h2>
                      </div>
                      <div
                        id="faq-1-content-6"
                        className="collapse "
                        aria-labelledby="faq-1-title-6"
                        data-parent="#faq-1"
                      >
                        <div className="card-body">
                          <p id='lato-regular'>
                            We value your feedback and continuously strive to improve our services. You can share your thoughts by contacting us through the form above, or you can reach us directly via phone or email.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h2 id='lato-regular' style={{ color: '#68B345', marginTop: '2rem' }}>
                    Send Us a Message
                    <p id='lato-regular' style={{ color: 'black' }}>
                      We’d love to hear from you! Please fill out the form below, and a member of our team will respond to your inquiry promptly.
                    </p>
                  </h2>
                  <h2 style={{ color: '#68B345', marginTop: '2rem' }}>Get in touch</h2>
                  <div className="gf_browser_chrome gform_wrapper contact-form_wrapper contact-form-shortcode">
                    <form
                      method="post"
                      className="contact-form"
                      action="#"
                      id="global-contact-form"
                    >
                      <div style={{ background: 'transparent', boxShadow: 'rgba(0, 0, 0, 0.66) 0px 4px 21px -12px', borderRadius: '10px', }} className="gform_body">
                        <ul className="gform_fields top_label form_sublabel_below description_below">
                          <li className="gfield contact-small gfield_contains_required field_sublabel_below field_description_above gfield_visibility_visible">
                            <label className="gfield_label">
                              First name<span className="gfield_required">*</span>
                            </label>
                            <p id='lato-regular' />
                            <div className="ginput_container ginput_container_text">
                              <input
                                id="mail"
                                defaultValue=""
                                className="medium"
                                tabIndex={1}
                                aria-required="true"
                                aria-invalid="false"
                                required=""
                                type="text"
                              />
                            </div>
                          </li>
                          <li className="gfield contact-small gfield_contains_required field_sublabel_below field_description_below gfield_visibility_visible">
                            <label className="gfield_label">
                              Last name<span className="gfield_required">*</span>
                            </label>
                            <p id='lato-regular' />
                            <div className="ginput_container ginput_container_text">
                              <input
                                id="lastName"
                                defaultValue=""
                                className="medium"
                                tabIndex={2}
                                aria-required="true"
                                aria-invalid="false"
                                required=""
                                type="text"
                              />
                            </div>
                          </li>
                          <li className="gfield contact-small gfield_contains_required field_sublabel_below field_description_below gfield_visibility_visible">
                            <label className="gfield_label">
                              Email<span className="gfield_required">*</span>
                            </label>
                            <p id='lato-regular' />
                            <div className="ginput_container ginput_container_text">
                              <input
                                id="firstName"
                                defaultValue=""
                                className="medium"
                                tabIndex={3}
                                aria-required="true"
                                aria-invalid="false"
                                required=""
                                type="text"
                              />
                            </div>
                          </li>
                          <li className="gfield contact-small field_sublabel_below field_description_below gfield_visibility_visible">
                            <label className="gfield_label">Phone</label>
                            <p id='lato-regular' />
                            <div className="ginput_container ginput_container_text">
                              <input
                                id="phone"
                                defaultValue=""
                                className="medium"
                                tabIndex={4}
                                aria-invalid="false"
                                type="text"
                              />
                            </div>
                          </li>
                          <li className="gfield contact-small field_sublabel_below field_description_below gfield_visibility_visible">
                            <label className="gfield_label">Company</label>
                            <p id='lato-regular' />
                            <div className="ginput_container ginput_container_text">
                              <input
                                id="company"
                                defaultValue=""
                                className="medium"
                                tabIndex={5}
                                aria-invalid="false"
                                type="text"
                              />
                            </div>
                          </li>
                          <li
                            id="contactInterestContainer"
                            className="gfield interest contact-small gfield_contains_required field_sublabel_below field_description_below gfield_visibility_visible"
                          >
                            <label className="gfield_label">
                              Interest<span className="gfield_required">*</span>
                            </label>
                            <p id='lato-regular' />
                            <div className="ginput_container ginput_container_select">
                              <select
                                id="type"
                                className="medium gfield_select"
                                tabIndex={7}
                                aria-required="true"
                                aria-invalid="false"
                                required=""
                              >
                                <option
                                  value=""
                                  selected="selected"
                                  className="gf_placeholder"
                                >
                                  Please select
                                </option>
                                <option value="Business Inquiries">
                                  Business Inquiries
                                </option>
                                <option value="Careers">Careers</option>
                                <option value="Investor Relations">
                                  Investor Relations
                                </option>
                                <option value="Media Inquiries">
                                  Media Inquiries
                                </option>
                                <option value="General Inquiries">
                                  General Inquiries
                                </option>
                              </select>
                            </div>
                          </li>
                          <li
                            id="contactRegionContainer"
                            className="gfield region field_sublabel_below field_description_below gfield_visibility_visible"
                            style={{ clear: "both" }}
                          >
                            <label className="gfield_label">Global region</label>
                            <p id='lato-regular' />
                            <div className="ginput_container ginput_container_select">
                              <select
                                id="region"
                                className="medium gfield_select"
                                aria-required="true"
                                aria-invalid="false"
                              >
                                <option
                                  value=""
                                  selected="selected"
                                  className="gf_placeholder"
                                >
                                  Please select
                                </option>
                                <option value="Americas">Americas</option>
                                <option value="Europe, Middle East, India & Africa">
                                  Europe, Middle East, India &amp; Africa
                                </option>
                                <option value="Australia/New Zealand">
                                  Australia/New Zealand
                                </option>
                                <option value="Greater China">Greater China</option>
                                <option value="Southeast Asia">Southeast Asia</option>
                                <option value="Not region-specific or relevant">
                                  Not region-specific or relevant
                                </option>
                              </select>
                            </div>
                          </li>
                          <li className="gfield contact-textarea gfield_contains_required field_sublabel_below field_description_below gfield_visibility_visible">
                            <label className="gfield_label">
                              Comments<span className="gfield_required">*</span>
                            </label>
                            <p id='lato-regular' />
                            <div className="ginput_container ginput_container_textarea">
                              <textarea
                                id="comments"
                                className="textarea medium"
                                tabIndex={9}
                                aria-required="true"
                                aria-invalid="false"
                                rows={10}
                                cols={50}
                                required=""
                                defaultValue={""}
                              />
                            </div>
                          </li>

                          <li className="gfield gfield_contains_required">
                            <div
                              className="g-recaptcha"
                              data-sitekey="6LdDqZQUAAAAAPvFBxTLnuySB9mzpQ3ON8d_He5F"
                            />
                          </li>
                        </ul>
                        <div
                          style={{
                            position: "absolute",
                            left: "-9999px",
                            top: "-9999px"
                          }}
                        >
                          <label>email</label>
                          <input type="text" id="email" />
                        </div>
                      </div>
                      <div className="gform_footer top_label" style={{ marginTop: '-50px', marginRight: '18px' }} >
                        <input
                          className="gform_button button"
                          defaultValue="Submit"
                          tabIndex={10}
                          type="submit"
                        />
                      </div>
                    </form>
                  </div>
                  <div
                    style={{ height: 20 }}
                    aria-hidden="true"
                    className="wp-block-spacer"
                  />
                  <hr className="wp-block-separator has-text-color has-background has-cyan-bluish-gray-background-color has-cyan-bluish-gray-color is-style-wide" />
                  <div
                    style={{ height: 12 }}
                    aria-hidden="true"
                    className="wp-block-spacer"
                  />
                  <p id='lato-regular'>
                    We invite you to reach out for <strong style={{ color: '#0175A6' }}>expert consultation</strong> to discuss your project requirements and receive tailored professional advice. If you have inquiries about our extensive range of services, we are here to assist you in achieving your project goals. We also value your feedback and encourage you to share your thoughts and suggestions to enhance our offerings and customer experience.
                  </p>
                  <p id='lato-regular'>
                    Thank you for considering <strong style={{ color: '#0175A6' }}>Cost Umbrella.</strong> We look forward to connecting with you soon!
                  </p>
                </div>
                <div className="costumbrella-sidebar">
                  <div className="sidebar-item">
                    <p style={{ color: 'gray' }} id='lato-bold'>
                      <h4 id='lato-bold' style={{ color: '#0175A6' }}>United Arab Emirates <br />Head Office</h4>
                      Abu Hail
                      <br />
                      {/* Dallas, Texas 75240
                      <br /> */}
                      Dubai
                      <br />00971-55-503 5210
                      <br />00971-42-36 4855
                    </p>
                    <p style={{ color: '#68B345' }} id='lato-regular'>
                      <Link to="/offices">Regional offices</Link>
                    </p>
                  </div>
                  <div className="sidebar-item">
                    <p style={{ color: '#68B345' }} id='lato-bold'>
                      <h4 id='lato-bold' style={{ color: '#0175A6' }}>
                        Email
                        <p style={{ color: 'gray' }}>
                          info@costumbrella.com
                        </p>
                      </h4>
                    </p>
                  </div>
                  <div className="sidebar-item">
                    <p style={{ color: '#68B345' }} id='lato-bold'>
                      <h4 id='lato-bold' style={{ color: '#0175A6' }}>
                        Social Media
                        <p style={{ color: 'gray' }}>
                          <div className="press-releases-landing-body-sidebar" style={{ marginTop: '1rem' }}>
                            <li
                              id="custom_html-16"
                              className="widget_text widget widget_custom_html"
                            >
                              <div className="textwidget custom-html-widget">
                                <ul className="soc-list">
                                  <li className="soc-facebook" style={{ marginRight: '5px' }}>
                                    <a
                                      href="https://www.facebook.com/costumbrella"
                                      target="_blank"
                                      rel="noopener"

                                    >
                                      <i className="fab fa-facebook-f" />

                                    </a>
                                  </li>
                                  <li className="soc-instagram" style={{ marginRight: '5px' }}>
                                    <a
                                      href="https://www.instagram.com/invites/contact/?igsh=zve4hn8mlv7d&utm_content=v9z0hah"
                                      target="_blank"
                                      rel="noopener"
                                    >
                                      <i className="fab fa-instagram" />
                                    </a>
                                  </li>
                                  <li className="soc-linkedin" style={{ marginRight: '5px' }}>
                                    <a
                                      href="https://www.linkedin.com/company/costumbrella/"
                                      target="_blank"
                                      rel="noopener"
                                    >
                                      <i className="fab fa-linkedin-in" />
                                    </a>
                                  </li>
                                  <li className="soc-twitter" style={{ marginRight: '5px' }}>
                                    <a
                                      href="https://twitter.com/costumbrella"
                                      target="_blank"
                                      rel="noopener"
                                    >
                                      <i className="fa-brands fa-x-twitter" />
                                    </a>
                                  </li>
                                  <li className="soc-youtube" style={{ marginRight: '5px' }}>
                                    <a
                                      href="https://youtube.com/@costumbrella?si=IfuA3d5_qgNsKW3l"
                                      target="_blank"
                                      rel="noopener"
                                    >
                                      <i className="fab fa-youtube" />
                                    </a>
                                  </li>
                                </ul>
                              </div>
                            </li>

                          </div>
                        </p>
                      </h4>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div >

    </div >
  )
}

export default ContactUs