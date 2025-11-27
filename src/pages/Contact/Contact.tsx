import React from 'react';
import bg1 from '../../assets/images/bg_1.jpg';
import bg2 from '../../assets/images/bg_2.jpg';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

const Contact: React.FC = () => {
    return (
        <div>
            <Navbar />
            <section className="hero-wrap hero-wrap-2 js-fullheight" style={{ backgroundImage: `url(${bg1})` }}>
                <div className="overlay" />
                <div className="container">
                    <div className="row no-gutters slider-text js-fullheight align-items-end justify-content-center">
                        <div className="col-md-9 ftco-animate pb-5 text-center">
                            <p className="breadcrumbs"><span className="mr-2"><a href="index.html">Home <i className="fa fa-chevron-right" /></a></span> <span>Blog <i className="fa fa-chevron-right" /></span></p>
                            <h1 className="mb-0 bread"> Blog</h1>
                        </div>
                    </div>
                </div>
            </section>

            <div>
                <section className="ftco-section ftco-no-pb contact-section mb-4">
                    <div className="container">
                        <div className="row d-flex contact-info">
                            <div className="col-md-3 d-flex">
                                <div className="align-self-stretch box p-4 text-center">
                                    <div className="icon d-flex align-items-center justify-content-center">
                                        <span className="fa fa-map-marker" />
                                    </div>
                                    <h3 className="mb-2">Address</h3>
                                    <p>198 West 21th Street, Suite 721 New York NY 10016</p>
                                </div>
                            </div>
                            <div className="col-md-3 d-flex">
                                <div className="align-self-stretch box p-4 text-center">
                                    <div className="icon d-flex align-items-center justify-content-center">
                                        <span className="fa fa-phone" />
                                    </div>
                                    <h3 className="mb-2">Contact Number</h3>
                                    <p><a href="tel://1234567920">+ 1235 2355 98</a></p>
                                </div>
                            </div>
                            <div className="col-md-3 d-flex">
                                <div className="align-self-stretch box p-4 text-center">
                                    <div className="icon d-flex align-items-center justify-content-center">
                                        <span className="fa fa-paper-plane" />
                                    </div>
                                    <h3 className="mb-2">Email Address</h3>
                                    <p><a href="mailto:info@yoursite.com">info@yoursite.com</a></p>
                                </div>
                            </div>
                            <div className="col-md-3 d-flex">
                                <div className="align-self-stretch box p-4 text-center">
                                    <div className="icon d-flex align-items-center justify-content-center">
                                        <span className="fa fa-globe" />
                                    </div>
                                    <h3 className="mb-2">Website</h3>
                                    <p><a href="#">yoursite.com</a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="ftco-section contact-section ftco-no-pt">
                    <div className="container">
                        <div className="row block-9">
                            <div className="col-md-6 order-md-last d-flex">
                                <form action="#" className="bg-light p-5 contact-form">
                                    <div className="form-group">
                                        <input type="text" className="form-control" placeholder="Your Name" />
                                    </div>
                                    <div className="form-group">
                                        <input type="text" className="form-control" placeholder="Your Email" />
                                    </div>
                                    <div className="form-group">
                                        <input type="text" className="form-control" placeholder="Subject" />
                                    </div>
                                    <div className="form-group">
                                        <textarea cols={30} rows={7} className="form-control" placeholder="Message" defaultValue={""} />
                                    </div>
                                    <div className="form-group">
                                        <input type="submit" defaultValue="Send Message" className="btn btn-primary py-3 px-5" />
                                    </div>
                                </form>
                            </div>
                            <div className="col-md-6 d-flex">
                                <div id="map" className="bg-white" />
                            </div>
                        </div>
                    </div>
                </section>
                <section className="ftco-intro ftco-section ftco-no-pt">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-md-12 text-center">
                                <div className="img" style={{ backgroundImage: `url(${bg2})` }}>
                                    <div className="overlay" />
                                    <h2>We Are Pacific A Travel Agency</h2>
                                    <p>We can manage your dream building A small river named Duden flows by their place</p>
                                    <p className="mb-0"><a href="#" className="btn btn-primary px-4 py-3">Ask For A Quote</a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </div>
            <Footer />

        </div>
    );
};

export default Contact;
