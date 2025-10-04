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

const BlogDetail3 = () => {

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
                                            <Link to="/blog2" id='lato-regular'>Construction Estimating Software CCS Candy</Link>,{' '}
                                            <Link to="/blog3" id='lato-regular'>Ten 10 Qualities of a Professional Estimator</Link>,{' '}
                                            <Link to="/blog4" id='lato-regular'>Global Construction Market</Link>,{' '}
                                            <Link to="/blog5" id='lato-regular'>Cost Comparison of Different Types of AC Systems</Link>,{' '}
                                            <Link to="/blog6" id='lato-regular'>Cost Planning of Concrete Structure</Link>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="costumbrella-single-post-main-content costumbrella-single-blog-column costumbrella-single-post-main-content ">
                            <h4 style={{ color: '#1975B9'}} id='lato-bold'> <strong >Ten (10) Qualities of a Professional Estimator</strong>&nbsp;</h4>

                            <p>
                                <ol >
                                    <li id='lato-regular'>Studying RFP documents thoroughly i.e., SOW, ITB, Specs, drawings and specially sub-con quotations</li>&nbsp;
                                    <li id='lato-regular'>Owning a comprehensive and well-organized database which is being updated after each project submission</li>&nbsp;
                                    <li id='lato-regular'>Live projects (visiting sites) most often in-order to experience the new construction techniques</li>&nbsp;
                                    <li id='lato-regular'>Embraces and adopts digital revolution, treats MS Excel as a second wife, have good command on estimating software i.e. Candy (CCS), etc.,</li>&nbsp;
                                    <li id='lato-regular'>Efficient procurement skills and persuasive purchasing approach</li>&nbsp;
                                    <li id='lato-regular'>Keeping good relationship with Cost Control office and getting feedback for critical item’s execution</li>&nbsp;
                                    <li id='lato-regular'>Pareto’s Law, 80/20, 80% impact comes from 20% items. Focusing on big ticket items from SCM perspective</li>&nbsp;
                                    <li id='lato-regular'>Behavior: Staying calm, focused during immense pressure, handling multi tasks, excellent level of numeracy, ability to prioritize the tasks, creative and inventive thinker, believer of teamwork, love subordinates.</li>&nbsp;
                                    <li id='lato-regular'>Proofreading, Cross checking, Comparing final figure with similar nature of previously submitted projects before issuing final report</li>&nbsp;
                                    <li id='lato-regular'>Not only producing the persuasive commercial proposals but knowing the art to present it in a self-explaining manner</li>&nbsp;
                                </ol>



                            </p>


                            {/* <div className="costumbrella-custom-block client-quote-block" style={{ marginTop: '30px', marginBottom: '' }}>
                                <p className="client-quote-text">
                                    My academic background and passion for coastal environments motivated me to apply my knowledge in a practical way, leading to a career in consultancy. I was driven by the desire to address significant issues such as climate change and sea level rise and apply my learnings to solve complex problems in what is an ever changing and dynamic environment.
                                </p>
                            </div> */}

                            {/* <figure className="wp-block-gallery has-nested-images columns-default is-cropped">
                                <figure className="wp-block-image size-large">
                                    <img
                                        width="822"
                                        height="1024"
                                        data-id="17523"
                                        src="../wp-content/uploads/2024/08/Coverack_completed-822x1024.jpg"
                                        alt=""
                                        className="wp-image-17523"
                                        srcSet="https://costumbrella.com/blog/wp-content/uploads/2024/08/Coverack_completed-822x1024.jpg 822w, https://costumbrella.com/blog/wp-content/uploads/2024/08/Coverack_completed-241x300.jpg 241w, https://costumbrella.com/blog/wp-content/uploads/2024/08/Coverack_completed.jpg 1125w"
                                        sizes="(max-width: 822px) 100vw, 822px"
                                    />
                                </figure>
                                <figure className="wp-block-image size-large">
                                    <img
                                        loading="lazy"
                                        width="736"
                                        height="552"
                                        data-id="17521"
                                        src="../wp-content/uploads/2024/08/Coverack-4.jpg"
                                        alt=""
                                        className="wp-image-17521"
                                        srcSet="https://costumbrella.com/blog/wp-content/uploads/2024/08/Coverack-4.jpg 736w, https://costumbrella.com/blog/wp-content/uploads/2024/08/Coverack-4-300x225.jpg 300w"
                                        sizes="(max-width: 736px) 100vw, 736px"
                                    />
                                </figure>
                                <figure className="wp-block-image size-large">
                                    <img
                                        loading="lazy"
                                        width="480"
                                        height="612"
                                        data-id="17522"
                                        src="../wp-content/uploads/2024/08/Coverack-5.png"
                                        alt=""
                                        className="wp-image-17522"
                                        srcSet="https://costumbrella.com/blog/wp-content/uploads/2024/08/Coverack-5.png 480w, https://costumbrella.com/blog/wp-content/uploads/2024/08/Coverack-5-235x300.png 235w"
                                        sizes="(max-width: 480px) 100vw, 480px"
                                    />
                                </figure>
                                <figure className="wp-block-image size-large">
                                    <img
                                        loading="lazy"
                                        width="1024"
                                        height="768"
                                        data-id="17520"
                                        src="../wp-content/uploads/2024/08/Coverack-3.jpg"
                                        alt=""
                                        className="wp-image-17520"
                                        srcSet="https://costumbrella.com/blog/wp-content/uploads/2024/08/Coverack-3.jpg 1024w, https://costumbrella.com/blog/wp-content/uploads/2024/08/Coverack-3-300x225.jpg 300w"
                                        sizes="(max-width: 1024px) 100vw, 1024px"
                                    />
                                </figure>
                                <figcaption className="blocks-gallery-caption">The Coverack Coastal Protection Project in Cornwall, United Kingdom.</figcaption>
                            </figure> */}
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
                                            <Link to="blog2" className="tag-link"><span>Construction Software</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article4})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="blog4" className="tag-link"><span>Global Market</span></Link>

                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="blog-suggestion"
                                    style={{ backgroundImage: `url(${Article5})` }}
                                >
                                    <div className="blog-suggestion-container">
                                        <div className="blog-suggestion-description-container">
                                            <Link to="/blog5" className="tag-link"><span>AC Systems</span></Link>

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

export default BlogDetail3;