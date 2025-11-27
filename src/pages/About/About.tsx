import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import bg1 from '../../assets/images/bg_1.jpg';
import HeroSection from '../../components/HeroSection/HeroSection';
import AboutUs from '../../components/AboutUs/AboutUs';
import Testimonial from '../../components/Testimonial/Testimonial';
import QuoteSection from '../../components/QuoteSection/QuoteSection';
import Footer from '../../components/Footer/Footer';


const About: React.FC = () => {
	return (
		<div>
			<div>
                <Navbar />
                <section className="hero-wrap hero-wrap-2 js-fullheight" style={{ backgroundImage: `url(${bg1})` }}>
                    <div className="overlay" />
                    <div className="container">
                        <div className="row no-gutters slider-text js-fullheight align-items-end justify-content-center">
                            <div className="col-md-9 ftco-animate pb-5 text-center">
                                <p className="breadcrumbs"><span className="mr-2"><a href="index.html">Home <i className="fa fa-chevron-right" /></a></span> <span>About us <i className="fa fa-chevron-right" /></span></p>
                                <h1 className="mb-0 bread">About Us</h1>
                            </div>
                        </div>
                    </div>
                </section>
                
                <HeroSection />
                <AboutUs />
                <Testimonial />
                <QuoteSection />
                <Footer />
            </div>
		</div>
	);
};

export default About;
