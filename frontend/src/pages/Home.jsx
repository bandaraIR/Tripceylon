import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../styles/Home.css'


const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('destinations');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery, 'Type:', searchType);
    // Add search functionality here
  };

  return (
    <div className="home">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Discover Sri Lanka's Hidden Treasures</h1>
          <p className="hero-subtitle">
            Book attractions, hotels, transport, and experiences all in one place
          </p>

          {/* Search Bar */}
          <div className="search-container">
            <form className="search-form" onSubmit={handleSearch}>
              <div className="search-input-container">
                <input
                  type="text"
                  className="search-input"
                  placeholder={`Search for ${searchType}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="stat-item">
              <h3>200+</h3>
              <p>Destinations</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Attractions</p>
            </div>
            <div className="stat-item">
              <h3>100+</h3>
              <p>Hotels</p>
            </div>
            <div className="stat-item">
              <h3>50K+</h3>
              <p>Happy Travelers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="featured-section">
        <div className="section-container">
          <h2 className="section-title">Where To Next ?</h2>
          <p className="section-subtitle">Explore the most popular places in Sri Lanka</p>

          <div className="destinations-grid">
            <Link to="/destination/sigiriya" className="destination-card">
             <img src="https://www.onthegotours.com/repository/Sigiriya-857311721645472.jpg" alt="Sigiriya" />
             <div className="destination-overlay">
             <h3>Sigiriya</h3>
             <p>Ancient Rock Fortress</p>
           </div>
            </Link>

            <div className="destination-card">
              <img src="https://www.lovesrilanka.org/wp-content/uploads/2020/04/LS_Ella_Main_Mob_800x1000.jpg" alt="Ella" />
              <div className="destination-overlay">
                <h3>Ella</h3>
                <p>Hill Country Beauty</p>
              </div>
            </div>

            <div className="destination-card">
              <img src="https://www.bluelankatours.com/wp-content/uploads/2023/08/Galle-Town.jpg" alt="Galle" />
              <div className="destination-overlay">
                <h3>Galle</h3>
                <p>Historic Fort City</p>
              </div>
            </div>

            <div className="destination-card">
              <img src="https://pix10.agoda.net/hotelImages/66616/0/cee199dc41afb6dd8f18382188520850.jpg?ce=2&s=702x392" alt="Kandy" />
              <div className="destination-overlay">
                <h3>Kandy</h3>
                <p>Cultural Capital</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-container">
          <h2 className="section-title">Plan Your Perfect Trip</h2>
          <p className="section-subtitle">Everything you need for an unforgettable journey</p>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🏨</div>
              <h3>Accommodation</h3>
              <p>Find the perfect place to stay from luxury hotels to cozy guesthouses</p>
              <a href="/accommodation" className="service-link">Explore →</a>
            </div>

            <div className="service-card">
              <div className="service-icon">🚌</div>
              <h3>Transport</h3>
              <p>Book buses, trains, vans, and taxis for seamless travel across the island</p>
              <a href="/transport" className="service-link">Explore →</a>
            </div>

            <div className="service-card">
              <div className="service-icon">🎯</div>
              <h3>Things to Do</h3>
              <p>Discover attractions, activities, and unique experiences throughout Sri Lanka</p>
              <a href="/things-to-do" className="service-link">Explore →</a>
            </div>

            <div className="service-card">
              <div className="service-icon">🎫</div>
              <h3>Easy Booking</h3>
              <p>Secure online payments with instant QR-code tickets sent to your device</p>
              <a href="/how-it-works" className="service-link">Learn More →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-column">
              <h3>TripCeylon</h3>
              <p>Your trusted travel companion for exploring Sri Lanka</p>
            </div>

            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="/about">About Us</a></li>
                <li><a href="/destinations">Destinations</a></li>
                <li><a href="/contact">Contact</a></li>
                <li><a href="/help">Help Center</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Legal</h4>
              <ul>
                <li><a href="/terms">Terms of Service</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
                <li><a href="/cancellation">Cancellation Policy</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Contact</h4>
              <ul>
                <li>Email: info@tripceylon.lk</li>
                <li>Phone: +94 11 234 5678</li>
                <li>Colombo, Sri Lanka</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 TripCeylon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;