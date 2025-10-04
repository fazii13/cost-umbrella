import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';
import '../../styles/blog-css/csss/style4dc99.css'
import '../../styles/blog-css/settingsdd22.css'
import '../../styles/blog-css/style4dc9.css'
import '../../styles/blog-css/main-style4dc9.css'
import '../../styles/blog-css/blog-text.css'
import Article1 from '../../assets/Images/Blogs/SugArticle1.png';
import Article2 from '../../assets/Images/Blogs/SugArticle2.png';
import Article3 from '../../assets/Images/Blogs/SugArticle3.png';
import Article4 from '../../assets/Images/Blogs/SugArticle4.png';
import Article5 from '../../assets/Images/Blogs/SugArticle5.png';
import Article6 from '../../assets/Images/Blogs/SugArticle6.png';

const BlogDetail4 = () => {

    useEffect(() => {
        // Scroll to top when the component mounts
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <main id="main" className="site-main" role="main">
                <div className="costumbrella-single-blog-post-wrapper ">
                    <div className="costumbrella-single-blog-post-container">
                        <div className="costumbrella-single-post-left-sidebar costumbrella-single-blog-column ">
                            <div className="costumbrella-single-post-left-slide costumbrella-single-post-side-slide">
                                <div className="costumbrella-single-post-share-wrapper">
                                    <div className="costumbrella-single-post-share-container">
                                        <label>SHARE</label>
                                        <a
                                            target="_blank"
                                            href="https://www.facebook.com/costumbrella"
                                            title="Facebook"
                                        >
                                            <i className="fab fa-facebook-f"></i>
                                        </a>
                                        <a
                                            target="_blank"
                                            href="https://twitter.com/costumbrella"
                                            title="Twitter"
                                        >
                                            <i className="fab fa-x-twitter"></i>
                                        </a>
                                        <a
                                            target="_blank"
                                            href="https://www.linkedin.com/company/costumbrella/"
                                            title="Linkedin"
                                        >
                                            <i className="fab fa-linkedin-in"></i>
                                        </a>
                                        <a target="_self" href="#" title="Email">
                                            <i className="email"></i>
                                        </a>
                                    </div>
                                </div>
                                {/* <div className="costumbrella-single-post-related-tag-wrapper">
                                    <div className="costumbrella-single-post-related-tag-container">
                                        <label>RELATED TAGS</label>
                                        <p>
                                            <Link to="../tags/coastal-management/index.html">Coastal Management</Link>,{' '}
                                            <Link to="../tags/coastal-resilience/index.html">Coastal Resilience</Link>,{' '}
                                            <Link to="../tags/environment/index.html">Environment</Link>,{' '}
                                            <Link to="../tags/people-spotlight/index.html">People Spotlight</Link>,{' '}
                                            <Link to="../tags/sustainability/index.html">Sustainability</Link>,{' '}
                                            <Link to="../tags/water/index.html">Water</Link>
                                        </p>
                                    </div>
                                </div> */}
                                <div className="costumbrella-single-post-related-tag-wrapper">
                                    <div className="costumbrella-single-post-related-tag-container">
                                        <label>RELATED Blogs</label>
                                        <p>
                                            <Link to="/blog1" id='lato-regular'>Unbalanced Bidding in Gulf Construction Industry</Link>,{' '}
                                            <Link to="/blog2" id='lato-regular'>Construction Estimating Software CCS Candy</Link>,{' '}
                                            <Link to="/blog3" id='lato-regular'>Ten 10 Qualities of a Professional Estimator</Link>,{' '}
                                            <Link to="/blog5" id='lato-regular'>Cost Comparison of Different Types of AC Systems</Link>,{' '}
                                            <Link to="/blog6" id='lato-regular'>Cost Planning of Concrete Structure</Link>

                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="costumbrella-single-post-main-content costumbrella-single-blog-column costumbrella-single-post-main-content ">


                            <p style={{ color: '#1975B9'}} id='lato-bold'><strong>Global Construction Market Value = 17.5 tr$</strong></p>

                            <p id='lato-regular'>The global construction market has reached an impressive value of $17.5 trillion, with Asia Pacific leading the pack at 45%, followed by Europe at 20%. The Middle East and Africa contribute 16%, while North America and South America each hold 16% and 4% respectively. In 2021, the market experienced a 4% decline due to the impact of the pandemic, but it bounced back in 2023 with a robust 12% increase.</p>

                            <ul>
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} Asia-Pacific -------------- 45%</strong></li>&nbsp;
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} Europe ------------------- 20%</strong></li>&nbsp;
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} Middle East & Africa ---- 16%</strong></li>&nbsp;
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} North America ----------- 16%</strong></li>&nbsp;
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} South America ----------- 4%</strong></li>&nbsp;
                            </ul>

                            <p style={{ color: '#1975B9'}} id='lato-bold'><strong>GCC Construction Market Value = 1.7 tr$</strong></p>

                            <p id='lato-regular'>The GCC construction market is experiencing a notable upswing, largely due to Kingdom's mega developments aimed at enhancing the tourism and entertainment sectors. The total value of the GCC market stands at $1.7 trillion, with the Kingdom leading the charge at 63%, followed by the UAE at 24%. Over the past four years, the Kingdom's construction market has seen an average growth rate of 7-10%, indicating sustained momentum in the industry.</p>

                            <ul>
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} Saudi Arabia -------------- 63%</strong></li>&nbsp;
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} UAE ----------------------- 23%</strong></li>&nbsp;
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} Qatar --------------------- 5%</strong></li>&nbsp;
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} Kuwait -------------------- 3%</strong></li>&nbsp;
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} Oman -------------------- 3%</strong></li>&nbsp;
                                <li style={{ color: '#68b345'}} id='lato-bold'><strong>-{'>'} Bahrain ------------------ 2%</strong></li>&nbsp;
                            </ul>



                            {/* <div className="costumbrella-custom-block client-quote-block" style={{ marginTop: '30px', marginBottom: '' }}>
                                <p className="client-quote-text">
                                    My academic background and passion for coastal environments motivated me to apply my knowledge in a practical way, leading to a career in consultancy. I was driven by the desire to address significant issues such as climate change and sea level rise and apply my learnings to solve complex problems in what is an ever changing and dynamic environment.
                                </p>
                            </div> */}

                        </div>
                        <div className="costumbrella-single-post-right-sidebar costumbrella-single-blog-column">
                            <style>
                                {`
                @media only screen and (max-width: 768px) {
                    .costumbrella-single-post-right-sidebar {
                        display: none;
                    }
                }
                `}
                            </style>
                            <div
                                style={{
                                    height: '1200px',
                                    position: 'absolute',
                                    width: '255px',
                                    bottom: '0px',
                                    top: '0',


                                }}
                                className="multiple-blogs-navigation-link costumbrella-single-post-side-slide-right"
                            >
                                <label style={{ color: '#1975B9'}} id='lato-bold'>Related blogs</label>

                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article1})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="/blog1" className="tag-link"><span>Unbalanced Bidding</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article2})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="/blog2" className="tag-link"><span>Construction Software</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article3})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="/blog3" className="tag-link"><span>Professional Estimator</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article5})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="blog5" className="tag-link"><span>AC Systems</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article6})` }}


                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="blog6" className="tag-link"><span>Cost Planning</span></Link>


                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
};

export default BlogDetail4;