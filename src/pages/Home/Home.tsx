import React from 'react';
import bg5 from '../../assets/images/bg_5.jpg';
import Footer from '../../components/Footer/Footer';
import Testimonial from '../../components/Testimonial/Testimonial';
import Blog from '../../components/Blog/Blog';
import BookingSection from '../../components/BookingSection/BookingSection';
import HeroSection from '../../components/HeroSection/HeroSection';
import Desitnation from '../../components/Destination/Desitnation';
import DestinationTour from '../../components/DestinationTour/DestinationTour';
import Navbar from '../../components/Navbar/Navbar';
import AboutUs from '../../components/AboutUs/AboutUs';
import QuoteSection from '../../components/QuoteSection/QuoteSection';

const Home: React.FC = () => {
return (
  <div>
    <Navbar />
    {/* END nav */}
    <div className="hero-wrap js-fullheight" style={{backgroundImage: `url(${bg5})`}}>
      <div className="overlay" />
      <div className="container">
        <div className="row no-gutters slider-text js-fullheight align-items-center" data-scrollax-parent="true">
          <div className="col-md-7 ftco-animate">
            <span className="subheading">Welcome to Pacific</span>
            <h1 className="mb-4">Discover Your Favorite Place with Us</h1>
            <p className="caps">Travel to the any corner of the world, without going around in circles</p>
          </div>
          <a href="https://vimeo.com/45830194" className="icon-video popup-vimeo d-flex align-items-center justify-content-center mb-4">
            <span className="fa fa-play" />
          </a>
        </div>
      </div>
    </div>
     <BookingSection />
     <HeroSection />
    < DestinationTour />
    <Desitnation />
    <AboutUs/>
   <Testimonial />
   <Blog />
    <QuoteSection />
    <Footer />
    {/* <div id="ftco-loader" className="show fullscreen"><svg className="circular" width="48px" height="48px"><circle className="path-bg" cx={24} cy={24} r={22} fill="none" strokeWidth={4} stroke="#eeeeee" /><circle className="path" cx={24} cy={24} r={22} fill="none" strokeWidth={4} strokeMiterlimit={10} stroke="#F96D00" /></svg></div> */}
  </div>
  )
}

  export default Home
