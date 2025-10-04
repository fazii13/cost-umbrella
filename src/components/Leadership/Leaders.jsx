import React from 'react'
import '../Leadership/Leaders.css'
import '../Leadership/Leaders2.scss'
import { Link } from 'react-router-dom';
import Board1 from '../../assets/Images/Team/Board1.png'
import Board2 from '../../assets/Images/Team/Board2.png'
import Board3 from '../../assets/Images/Team/Board3.png'
import Board4 from '../../assets/Images/Team/Board4.png'
import Team1 from '../../assets/Images/Team/Team1.png'
import Team2 from '../../assets/Images/Team/Team2.png'
import Team3 from '../../assets/Images/Team/Team3.png'
import Team4 from '../../assets/Images/Team/Team4.png'
import Cheif from '../../assets/Images/Team/Cheif.png'
import Banner from '../../assets/Images/Team/Banner-Team1.png'


const Leaders = () => {
    return (

        <>
            <div
                className="page-header costumbrella-page-header"
                style={{
                    overflowX: 'hidden',
                    marginTop: '75px',
                    backgroundImage: `url(${Banner})`,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent dark overlay
                    zIndex: 1, // Places the overlay behind the text
                }}>
                <div className="costumbrella-page-header-container">
                    <h1 id='lato-bold' style={{ textAlign: 'center' }}>Our leadership</h1>
                    <nav aria-label="breadcrumb" style={{ display: 'flex', justifyContent: 'center' }}>
                        <ol className="breadcrumb" style={{ color: 'white' }}>
                            <li className="breadcrumb-item">
                                <Link to="/" style={{ color: 'white' }}>Home</Link>
                            </li>
                            <span style={{ color: 'white', margin: '0 8px' }}>/</span> {/* Slash styled inline */}
                            <li className="breadcrumb-item active" aria-current="page" style={{ color: 'white' }}>leadership</li>
                        </ol>
                    </nav>
                </div>
            </div>

            <div style={{ background: 'white', margin: '0 0 -31px 0' }} className="costumbrella-page-content">
                <>
                    {/* Team 2 - Bootstrap Brain Component */}





                    <section className="py-3 py-md-5 py-xl-8">
                        <div className="container">
                            <div className="row justify-content-md-center">
                                <div className="col-12 col-md-10 col-lg-8 col-xl-11 col-xxl-6">

                                    <p className="display-5 mb-4 mb-md-5 text-center" id='lato-reular'>
                                        With Our Team, you can expect personalized attention and engaging
                                        designs.
                                    </p>

                                </div>
                            </div>
                        </div>
                        <h2 id='lato-bold' style={{ paddingBottom: '15px', color: '#1975B9', textAlign: 'center' }}>
                            Our Chairman
                        </h2>

                        <section style={{ paddingBottom: '10px' }} className="light">
                            <div className="container py-2">

                                <article className="postcard light yellow">
                                    <a className="postcard__img_link" >
                                        <img
                                            className="postcard__img"
                                            src={Cheif}
                                            alt="Image Title"
                                        />
                                    </a>
                                    <div className="postcard__text t-dark">
                                        <h1 className="postcard__title yellow">
                                            <h2 style={{ color: '#68B345' }} className="card-title h4 fw-bold mb-3" id='lato-bold'>Ahmed Althagafi</h2>
                                        </h1>

                                        <div className="postcard__bar" />
                                        <div className="postcard__preview-txt" id='lato-regular'>
                                            Welcome to Cost Umbrella. As we navigate the complexities of today’s financial landscape, our mission remains clear: to provide expert cost consulting and project management that drives value and efficiency for our clients. I believe in the power of collaboration and innovation, and our dedicated team is committed to understanding your unique challenges and delivering tailored solutions. Together, we can achieve sustainable growth and unlock new opportunities. Thank you for trusting us as your partner in success
                                        </div>

                                    </div>
                                </article>
                            </div>
                        </section>



                        <div className="container overflow-hidden">
                            <h2 id='lato-bold' style={{ padding: '50px 0 25px 0', color: '#1975B9', textAlign: 'center' }} >
                                Our Board Members
                            </h2>
                            <div className="row gy-4 gy-lg-0">
                                <div className="col-12 col-lg-3">

                                    <div style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: ' 0 4px 21px -12px rgba(0, 0, 0, 0.66)' }} className="card border-0">

                                        <figure className="card-img-top m-0 overflow-hidden bsb-overlay-hover">
                                            <a href="">
                                                <img
                                                    className="img-fluid bsb-scale bsb-hover-scale-up"
                                                    loading="lazy"
                                                    src={Board1}
                                                    alt="Flora Nyra"
                                                />
                                            </a>
                                            <figcaption>

                                                <h4 className="h6 text-white bsb-hover-fadeInRight mt-2">
                                                </h4>
                                            </figcaption>
                                        </figure>
                                        <div className="card-body border bg-white p-4">
                                            <h2 className="card-title h4 mb-3" id='lato-bold' style={{ color: '#68B345' }}>Abubakar Ilyas</h2>

                                        </div>

                                    </div>

                                </div>
                                <div className="col-12 col-lg-3">
                                    <div style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: ' 0 4px 21px -12px rgba(0, 0, 0, 0.66)' }} className="card border-0">
                                        <figure className="card-img-top m-0 overflow-hidden bsb-overlay-hover">
                                            <a href="">
                                                <img
                                                    className="img-fluid bsb-scale bsb-hover-scale-up"
                                                    loading="lazy"
                                                    src={Board2}
                                                    alt="Flora Nyra"
                                                />
                                            </a>
                                            <figcaption>

                                                <h4 className="h6 text-white bsb-hover-fadeInRight mt-2">

                                                </h4>
                                            </figcaption>
                                        </figure>
                                        <div className="card-body border bg-white p-4">
                                            <h2 className="card-title h4  mb-3" id='lato-bold' style={{ color: '#68B345' }}>Sumera Khaliad</h2>
                                        </div>


                                    </div>


                                </div>
                                <div className="col-12 col-lg-3">
                                    <div style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: ' 0 4px 21px -12px rgba(0, 0, 0, 0.66)' }} className="card border-0">
                                        <figure className="card-img-top m-0 overflow-hidden bsb-overlay-hover">
                                            <a href="">
                                                <img
                                                    className="img-fluid bsb-scale bsb-hover-scale-up"
                                                    loading="lazy"
                                                    src={Board3}
                                                    alt="James Levi"
                                                />
                                            </a>
                                            <figcaption>

                                                <h4 className="h6 text-white bsb-hover-fadeInRight mt-2">

                                                </h4>
                                            </figcaption>
                                        </figure>
                                        <div className="card-body border bg-white p-4">
                                            <h2 className="card-title h4  mb-3" id='lato-bold' style={{ color: '#68B345' }}>Khalid Al Thagafi</h2>
                                        </div>

                                    </div>
                                </div>
                                <div className="col-12 col-lg-3">
                                    <div style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: ' 0 4px 21px -12px rgba(0, 0, 0, 0.66)' }} className="card border-0">
                                        <figure className="card-img-top m-0 overflow-hidden bsb-overlay-hover">
                                            <a>
                                                <img
                                                    className="img-fluid bsb-scale bsb-hover-scale-up"
                                                    loading="lazy"
                                                    src={Board4}
                                                    alt="Taytum Elia"
                                                />
                                            </a>
                                            <figcaption>


                                            </figcaption>
                                        </figure>
                                        <div className="card-body border bg-white p-4">
                                            <h2 className="card-title h4  mb-3" id='lato-bold' style={{ color: '#68B345' }}>Ismail Gultasab</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="py-5 bg-light team1">
                        <div className="container">
                            <div className="row justify-content-center mb-3">
                                <h2 id='lato-bold' style={{ color: '#1975B9', textAlign: 'center' }} >
                                    Our Team
                                </h2>
                            </div>
                            <div className="row">
                                {/* column */}
                                <div className="col-lg-6">
                                    <div style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: ' 0 4px 21px -12px rgba(0, 0, 0, 0.66)' }} className="card card-shadow border-0 mb-4">
                                        {/* Row */}
                                        <div className="row no-gutters">
                                            <div className="col-md-5 pro-pic">
                                                <img
                                                    src={Team1}
                                                    alt="Team Member"
                                                    className="img-fluid"
                                                />
                                            </div>
                                            <div className="col-md-7 bg-white">
                                                <div className="p-4">
                                                    <h6 className="mb-3 font-weight-medium" id='lato-bold' style={{ color: '#68B345' }}>Ahmed Ali Sulaiman Al – Shehri</h6>
                                                    <p style={{ marginTop: '3rem', color: '#6c757d' }}>Regional Director KSA</p>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Row */}
                                    </div>
                                </div>
                                {/* column */}
                                <div className="col-lg-6">
                                    <div style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: ' 0 4px 21px -12px rgba(0, 0, 0, 0.66)' }} className="card card-shadow border-0 mb-4">
                                        {/* Row */}
                                        <div className="row no-gutters card-shadow">
                                            <div className="col-md-5 pro-pic">
                                                <img
                                                    src={Team2}
                                                    alt="Team Member"
                                                    className="img-fluid"
                                                />
                                            </div>
                                            <div className="col-md-7 bg-white">
                                                <div className="p-4">
                                                    <h5 className="mb-3 font-weight-medium" id="lato-bold" style={{ color: '#68B345' }}>Khuram Shahzad</h5>
                                                    <p style={{ marginTop: '4rem', color: '#6c757d' }}>Manager Quantity Surveyor</p>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Row */}
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: ' 0 4px 21px -12px rgba(0, 0, 0, 0.66)' }} className="card card-shadow border-0 mb-4">
                                        {/* Row */}
                                        <div className="row no-gutters card-shadow">
                                            <div className="col-md-5 pro-pic">
                                                <img
                                                    src={Team3}
                                                    alt="Team Member"
                                                    className="img-fluid"
                                                />
                                            </div>
                                            <div className="col-md-7 bg-white">
                                                <div className="p-4">
                                                    <h5 className="mb-3 font-weight-medium" id="lato-bold" style={{ color: '#68B345' }}>Zille Huma</h5>
                                                    <p style={{ marginTop: '4rem', color: '#6c757d' }}>Senior Coordinator</p>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Row */}
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div style={{ borderRadius: '10px', overflow: 'hidden', boxShadow: ' 0 4px 21px -12px rgba(0, 0, 0, 0.66)' }} className="card card-shadow border-0 mb-4">
                                        {/* Row */}
                                        <div className="row no-gutters card-shadow">
                                            <div className="col-md-5 pro-pic">
                                                <img
                                                    src={Team4}
                                                    alt="Team Member"
                                                    className="img-fluid"
                                                />
                                            </div>
                                            <div className="col-md-7 bg-white">
                                                <div className="p-4">
                                                    <h5 className="mb-3 font-weight-medium" id="lato-bold" style={{ color: '#68B345' }}>Shahid Mehmood</h5>
                                                    <p style={{ marginTop: '4rem', color: '#6c757d' }}>Lead Quantity Surveyor</p>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Row */}
                                    </div>
                                </div>
                                {/* column */}
                            </div>


                        </div>
                    </div>

                </>

            </div>
        </>

    )
}

export default Leaders