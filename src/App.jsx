import { useRef, useEffect } from "react"
import './App.css'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

import { FaLinkedin, FaStar } from "react-icons/fa";
import {  FaFacebook } from "react-icons/fa";
import { FaPhone } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { ImQuotesLeft } from "react-icons/im";


import { RiMenu3Fill } from "react-icons/ri";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FaClock } from "react-icons/fa";
import { GoDash } from "react-icons/go";

import { FaInstagram } from "react-icons/fa";

function App() {

  useEffect(() => {

    AOS.init({
      duration:1500,
      once:false
    })
  }, [])
  

  const showRef = useRef(null);

  const showNav = () => {
    showRef.current.classList.toggle('responsive')
  }




  return (
    <>
          <header>
      <nav>
        <label className='logo' htmlFor="">Madiva</label>
        <ul ref={showRef}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#testimonial">Testimonial</a></li>
          <li><a href="#contact">Contact</a></li>
                  <button className='nav-button'>Contact Us</button>

        </ul>
        <RiMenu3Fill onClick={showNav} className='menu' />
      </nav>
    </header>

    <section id="home">

      <div data-aos = "fade-right" data-aos-duration = "3000 "className="home-intro">
        <h4>Professional & Affordable Cleaning Services</h4>
        <h1>A Cleaner Space for a Better You</h1>
        <p>Experience spotless perfection with eco-friendly cleaning services — fresh, affordable, and reliable every time.</p>
        <button>View Our Gallery</button>

      </div>

    </section>

    <section id="about">
      <div className="about-grid">
        <div data-aos = "fade-right" className="about-img">
          <img src="about-img.png" alt="about-us-image" loading = "lazy" />
        </div>
        <div data-aos = "fade-left" className="about-text">
          <h4 className="sub-head"><GoDash className="dash" /> Who We Are <GoDash /></h4>
          <h3>Dedicated to a <span>Cleaner</span>, Healthier Environment</h3>
          <p>At Mendos Cleaning Limited, we combine skill, consistency, and eco-friendly products to bring freshness into every space we touch.
Our team is committed to delivering quality service that ensures a spotless and comfortable environment for homes and offices alike.</p>

<div className="mission-vission">
  <div className="mision">
    <h4>Mission Statement</h4>
    <p>Our mission is to provide reliable, eco-friendly, and affordable cleaning solutions that create safe, refreshing, and comfortable spaces for every client — one room at a time.</p>
  </div>

  <div className="vision">
    <h4>Vision Statement</h4>
    <p>Our vision is to be the most trusted cleaning brand known for redefining hygiene standards across homes and businesses in Nigeria and beyond.</p>
  </div>

</div>





        </div>

      </div>

    </section>

    <section data-aos = "fade-up" id="services">
      <div data-aos = "fade-up" className="services-intro">
        <h4 className="sub-head"><GoDash /> What We Offer <GoDash /> </h4>
        <h3>Complete <span>Cleaning</span> Solutions for Every Space</h3>
        <p>From homes to offices, we handle every mess with precision and care.</p>
      </div>

      <div className="services-grid">
        <div data-aos = "fade-right" className="services-card">
          <div className="image-div">
          <img src="https://cdn-icons-png.flaticon.com/128/3740/3740900.png" alt="" />
          </div>
          <div className="service-content">
            <h4>Residential Cleaning</h4>
            <p>Deep cleaning, regular maintenance, and move-in/move-out cleaning.</p>
          </div>


        </div>
                <div data-aos = "fade-right" className="services-card">
          <div className="image-div">
          <img src="https://cdn-icons-png.flaticon.com/128/4529/4529292.png" alt="" />
          </div>
          <div className="service-content">
            <h4>Office Cleaning</h4>
            <p>Keep your workspace neat, organized, and productive.</p>
          </div>

        </div>
        <div data-aos = "fade-right" className="services-card">
          <div className="image-div">
          <img src="https://cdn-icons-png.flaticon.com/128/9619/9619857.png" alt="" />
          </div>
          <div className="service-content">
            <h4>Laundry & Fabric Care</h4>
            <p>Gentle and professional fabric treatment.</p>
          </div>

        </div>
        <div data-aos = "fade-right" className="services-card">
          <div className="image-div">
          <img src="https://cdn-icons-png.flaticon.com/128/18311/18311871.png" alt="" />
          </div>
          <div className="service-content">
            <h4>Window & Glass Cleaning</h4>
            <p>Streak-free shine for clearer views.</p>
          </div>

        </div>
        <div data-aos = "fade-right" className="services-card">
          <div className="image-div">
          <img src="https://cdn-icons-png.flaticon.com/128/7899/7899490.png" alt="" />
          </div>
          <div className="service-content">
            <h4>Post-Construction Cleaning</h4>
            <p>We handle the heavy cleanup after renovation or construction work.</p>
          </div>


        </div>


      </div>

    </section>

    <section id="gallery">
      <div className="gallery-intro">
      <h4 className="sub-head"><GoDash /> Our Work Speaks for Itself <GoDash /></h4>
      <h3>See the <span>Difference</span> We Make</h3>
      <p>Explore some of our recent cleaning projects — from spotless homes to polished offices. Every picture tells a story of care, detail, and professionalism.</p>
      </div>

       <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 4000,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]}
      className="mySwiper h-[500px] w-full rounded-2xl overflow-hidden"
    >
      <SwiperSlide>
        <img
          src="room.jpg"
          alt="Professional cleaning"
          className="w-full h-full object-cover"
          loading = "lazy"
        />
      </SwiperSlide>
      <SwiperSlide>
        <img
          src="office.jpg"
          alt="Office cleaning"
          className="w-full h-full object-cover"
          loading = "lazy"
        />
      </SwiperSlide>
      <SwiperSlide>
        <img
          src="window.jpg"
          alt="Home cleaning"
          className="w-full h-full object-cover"
          loading = "lazy"
        />
      </SwiperSlide>
    </Swiper>

    </section>

        <section id='testimonial'>
      <div className='testimonial-text'>
        <h4 className="sub-head"><GoDash /> What Our Clients Say <GoDash /></h4>
        <h3>Trusted by Homes and <span>Businesses</span> Alike</h3>
      </div>

      <div className='testimonial-grid'>
        <div data-aos = "fade-up" className='testimonial-card'>
          <div className='image-div'>
           <img src="/white-man.jpg" alt="" loading = "lazy" />
          </div>
          <div className='content'>
          <p><FaStar className='star'/> <FaStar className='star'/> <FaStar className='star' /> <FaStar className='star' /> <FaStar className='star'/></p>
          <h4>Michael Jones</h4>
          <div className='quote'>
            <ImQuotesLeft className='quotation'/>
          </div>
          <div className='text'>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Numquam ipsa exercitationem veniam nisi esse vel id illo corporis qui? Expedita esse recusandae fugit vitae, iste hic! Rem, consequuntur assumenda! Mollitia!</p>

          </div>


          </div>
        </div>
         <div data-aos = "fade-up" className='testimonial-card middle'>
          <div className='image-div'>
          <img src="/black-man.jpg" alt="" loading = "lazy" />
          </div>
          <div className='content'>
          <p><FaStar className='star'/> <FaStar className='star' /> <FaStar className='star'/> <FaStar className='star'/> <FaStar className='star'/></p>
          <h4>Huey Blackson</h4>
          <div className='quote'>
            <ImQuotesLeft className='quotation'/>
          </div>
          <div className='text'>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, alias? Sunt, perferendis! Expedita aperiam labore at officia voluptatum illo neque, cum non deserunt, ea veniam, facere sapiente. Minima, similique nulla?</p>

          </div>


          </div>
        </div> 
        <div data-aos = "fade-up" className='testimonial-card'>
          <div className='image-div'>
          <img src="/woman.jpg" alt="" loading = "lazy" />

          </div>
          <div className='content'>
          <p><FaStar className='star'/> <FaStar className='star'/> <FaStar className='star'/> <FaStar className='star' /> <FaStar className='star'/></p>
          
          <h4>Jennifer Lawrence</h4>
          <div className='quote'>
            <ImQuotesLeft className='quotation'/>
          </div>
          <div className='text'>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deserunt, quam molestias, excepturi odit ullam eveniet aliquid distinctio dicta vitae non repudiandae neque ea, veritatis amet quaerat totam provident similique nemo!</p>

          </div>

          </div>

        </div>

      </div>


    </section>

    <section id="contact">
      <div className="contact-intro">
        <h3>Connect With Our <span>Team</span></h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi quasi et eius perspiciatis unde dolore.</p>
      </div>

      <div className="contact-grid">
        <div data-aos = "fade-right" className="contact-form">
          <div className="form-intro">
            <h4>Get In Touch with Us</h4> 

          </div>
          <div className="name">
          <input placeholder="First Name" type="text" />
          <input placeholder="Last Name" type="text" />
          </div>
          <input placeholder="Pick A Date" type="date" />
          <input placeholder="Email" type="email" />
          <textarea cols={15} rows={10} placeholder="Send Us A Message" name="" id=""></textarea>
          <input className="submit" type="submit" />

        </div>

        <div data-aos = "fade-left" className="contact-details">
          <div className="contact-details-intro">
          <h4>Contact Details</h4>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque ipsam aperiam dignissimos cupiditate provident doloribus. Doloribus quas deleniti laudantium, a commodi harum ullam excepturi. Cumque sapiente aliquam ad numquam nemo! </p>

          </div>

          <div className="contact-details-icons">
            <div className="icon-details-div">
              <div className="icon-div">
               <FaLocationDot className="icons"/>

              </div>
               <div className="contact-details-content">
               <h4>Address</h4>
               <p>61z Abimbola Awoliyi Estate,lagos</p>

               </div>

            </div>
                        <div className="icon-details-div">
              <div className="icon-div">
               <FaPhone className="icons"/>

              </div>
               <div className="contact-details-content">
               <h4>Phone</h4>
               <p>09113097228</p>

               </div>

            </div>
            <div className="icon-details-div">
              <div className="icon-div">
               <FaClock className="icons"/>

              </div>
               <div className="contact-details-content">
               <h4>Availability</h4>
               <p>Mon-Fri 8:00am - 5:30pm</p>

               </div>

            </div>
            <div className="icon-details-div">
              <div className="icon-div">
               <MdEmail className="icons"/>

              </div>
              <div className="contact-details-content">
               <h4>Email</h4>
               <p>chukwuwetaluprayet@hmail.com</p>

              </div>


            </div>


          </div>
        </div>



      </div>

    </section>

    <footer class="footer">
  <div class="footer-container">
    <div class="footer-col">
      <h2 class="footer-logo">Mendos Cleaning Limited</h2>
      <p>
        Delivering spotless spaces with care, precision, and eco-friendly cleaning
        solutions. Trusted by homes and businesses across the city.
      </p>
    </div>

    <div class="footer-col">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="#about">About Us</a></li>
        <li><a href="#services">Our Services</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h3>Contact Us</h3>
      <ul>
        <li>📞 +234 812 345 6789</li>
        <li>📧 support@mendoscleaning.com</li>
        <li>📍 Lagos, Nigeria</li>
      </ul>
    </div>

    <div class="footer-col">
      <h3>Follow Us</h3>
      <div class="socials">
        <a href="#"><FaFacebook /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaLinkedin /></a>
      </div>
    </div>
  </div>

  <div class="footer-bottom">
    © <span id="year"></span> Mendos Cleaning Limited. All rights reserved.
  </div>
</footer>




    </>
  )
}

export default App
