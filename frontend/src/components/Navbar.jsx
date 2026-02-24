import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [exploreDropdown, setExploreDropdown] = useState(false);
  const [destinationsDropdown, setDestinationsDropdown] = useState(false);
  const [landmarksDropdown, setLandmarksDropdown] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const exploreRef = useRef(null);
  const exploreTriggerRef = useRef(null);
  const destinationsRef = useRef(null);
  const destinationsTriggerRef = useRef(null);
  const landmarksRef = useRef(null);
  const landmarksTriggerRef = useRef(null);
  const userMenuRef = useRef(null);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  // Close all dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (exploreRef.current &&
          !exploreRef.current.contains(event.target) &&
          exploreTriggerRef.current &&
          !exploreTriggerRef.current.contains(event.target)) {
        setExploreDropdown(false);
      }

      if (destinationsRef.current &&
          !destinationsRef.current.contains(event.target) &&
          destinationsTriggerRef.current &&
          !destinationsTriggerRef.current.contains(event.target)) {
        setDestinationsDropdown(false);
      }

      if (landmarksRef.current &&
          !landmarksRef.current.contains(event.target) &&
          landmarksTriggerRef.current &&
          !landmarksTriggerRef.current.contains(event.target)) {
        setLandmarksDropdown(false);
      }

      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Destinations data
  const destinations = [
    {
      name: 'Sigiriya',
      desc: 'Ancient Rock Fortress',
      img: 'https://www.onthegotours.com/repository/Sigiriya-857311721645472.jpg',
      link: '/destination/sigiriya'
    },
    {
      name: 'Yala National Park',
      desc: 'Wildlife Safari',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDk54RkC8yi7Ak5CUU0KVkvcD1g1YGpMNHyA&s',
      link: '/destination/yala'
    },
    {
      name: 'Dambulla Cave Temple',
      desc: 'Historic Cave Temple',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsjfyN88nPzhpqFMXw2xBL19a096m_9kUcRg&s',
      link: '/destination/dambulla-cave-temple'
    },
    {
      name: 'Horton Plains',
      desc: 'Cultural Capital',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgTpx1cF0kx0N77mGc6ZKHV2VBmNPt-HWb3A&s',
      link: '/destination/horton-plains'
    },
    {
      name: 'Mirissa Whale Watching',
      desc: 'Beach Paradise',
      img: 'https://www.lovesrilanka.org/wp-content/uploads/2020/04/LS_Ella_Main_Mob_800x1000.jpg',
      link: '/destination/mirissa-whale-watching'
    },
    {
      name: 'Ella',
      desc: 'Hill Country',
      img: 'https://www.lovesrilanka.org/wp-content/uploads/2020/04/LS_Ella_Main_Mob_800x1000.jpg',
      link: '/destination/ella'
    },
  ];

  // Landmarks data
  const landmarks = [
    {
      name: 'Lotus Tower',
      desc: 'Iconic Colombo Tower',
      img: 'data:image/jpeg;base64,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',
      link: '/landmark/lotus-tower'
    },
    {
      name: 'Hakgala Botanical Garden',
      desc: 'Beautiful Garden',
      img: 'https://media.joinup.travel/storage/hotel/25653/photos/698822637.jpg',
      link: '/landmark/hakgala-botanical-garden'
    },
    {
      name: 'Ambuluwawa Tower',
      desc: 'Scenic Viewpoint',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE2pRMyoOVRKlxjuYa3P00YFUqCKZUGs7A-Q&s',
      link: '/landmark/ambuluwawa-tower'
    },
    {
      name: 'Pidurangala Rock',
      desc: 'Stunning Rock Formation',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE2pRMyoOVRKlxjuYa3P00YFUqCKZUGs7A-Q&s',
      link: '/landmark/pidurangala-rock'
    },
    {
      name: 'Moon Plains',
      desc: 'Ancient Ruins',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1uugzbPBknRQPnsnKawBRnm4BNgwdU2pJFQ&s',
      link: '/landmark/moon-plains'
    },
    {
      name: 'Colombo Museum',
      desc: 'National Museum',
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1uugzbPBknRQPnsnKawBRnm4BNgwdU2pJFQ&s',
      link: '/landmark/colombo-museum'
    }
  ];

  // Explore options data
  const exploreCategories = [
    {
      name: 'Accommodation',
      icon: '🏨',
      subcategories: [
        { name: 'Hotels', link: '/hotels' }
      ]
    },
    {
      name: 'Transport',
      icon: '🚌',
      subcategories: [
        { name: 'Trains', link: '/transport/trains' },
        { name: 'Rent a Car', link: '/transport/rent-car' },
      ]
    },
    {
      name: 'Things to Do',
      icon: '🎯',
      subcategories: [
        { name: 'Events', link: '/things-to-do/events' },
        { name: 'Activities', link: '/things-to-do/activities' },
      ]
    }
  ];

  // Get initials for avatar
  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <h2>TripCeylon</h2>
        </div>

        {/* Navigation Links */}
        <ul className="navbar-menu">
          {/* Popular Destinations Dropdown */}
          <li
            className="navbar-item dropdown"
            ref={destinationsTriggerRef}
          >
            <button
              className="navbar-link dropdown-trigger"
              onClick={() => setDestinationsDropdown(!destinationsDropdown)}
              onMouseEnter={() => setDestinationsDropdown(true)}
            >
              Popular Destinations
              <span className={`dropdown-arrow ${destinationsDropdown ? 'open' : ''}`}>▼</span>
            </button>

            {destinationsDropdown && (
              <div
                className="dropdown-menu dropdown-menu-grid"
                ref={destinationsRef}
                onMouseEnter={() => setDestinationsDropdown(true)}
                onMouseLeave={() => setDestinationsDropdown(false)}
              >
                {destinations.map((dest, index) => (
                  <a
                    key={index}
                    href={dest.link}
                    className="dropdown-item grid-item"
                    onClick={() => setDestinationsDropdown(false)}
                  >
                    <div className="grid-item-image">
                      <img src={dest.img} alt={dest.name} />
                    </div>
                    <div className="grid-item-content">
                      <h4>{dest.name}</h4>
                      <p>{dest.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </li>

          {/* Popular Landmarks Dropdown */}
          <li
            className="navbar-item dropdown"
            ref={landmarksTriggerRef}
          >
            <button
              className="navbar-link dropdown-trigger"
              onClick={() => setLandmarksDropdown(!landmarksDropdown)}
              onMouseEnter={() => setLandmarksDropdown(true)}
            >
              Popular Landmarks
              <span className={`dropdown-arrow ${landmarksDropdown ? 'open' : ''}`}>▼</span>
            </button>

            {landmarksDropdown && (
              <div
                className="dropdown-menu dropdown-menu-grid"
                ref={landmarksRef}
                onMouseEnter={() => setLandmarksDropdown(true)}
                onMouseLeave={() => setLandmarksDropdown(false)}
              >
                {landmarks.map((landmark, index) => (
                  <a
                    key={index}
                    href={landmark.link}
                    className="dropdown-item grid-item"
                    onClick={() => setLandmarksDropdown(false)}
                  >
                    <div className="grid-item-image">
                      <img src={landmark.img} alt={landmark.name} />
                    </div>
                    <div className="grid-item-content">
                      <h4>{landmark.name}</h4>
                      <p>{landmark.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </li>

          {/* Explore TripCeylon Dropdown */}
          <li
            className="navbar-item dropdown"
            ref={exploreTriggerRef}
          >
            <button
              className="navbar-link dropdown-trigger"
              onClick={() => setExploreDropdown(!exploreDropdown)}
              onMouseEnter={() => setExploreDropdown(true)}
            >
              Explore TripCeylon
              <span className={`dropdown-arrow ${exploreDropdown ? 'open' : ''}`}>▼</span>
            </button>

            {exploreDropdown && (
              <div
                className="dropdown-menu dropdown-menu-horizontal"
                ref={exploreRef}
                onMouseEnter={() => setExploreDropdown(true)}
                onMouseLeave={() => setExploreDropdown(false)}
              >
                {exploreCategories.map((category, index) => (
                  <div key={index} className="category-column-horizontal">
                    <div className="category-header-horizontal">
                      <div className="category-icon-horizontal">
                        <span>{category.icon}</span>
                      </div>
                      <h4 className="category-title-horizontal">{category.name}</h4>
                    </div>
                    <div className="subcategory-list-horizontal">
                      {category.subcategories.map((subcat, subIndex) => (
                        <a
                          key={subIndex}
                          href={subcat.link}
                          className="subcategory-item-horizontal"
                          onClick={() => setExploreDropdown(false)}
                        >
                          {subcat.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </li>
        </ul>

        {/* Auth Section */}
        <div className="navbar-actions">
          {isLoggedIn ? (
            /* ── Logged-in user menu ── */
            <div className="user-menu-wrapper" ref={userMenuRef}>
              <button
                className="user-avatar-btn"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                title={user?.name || 'Account'}
              >
                <span className="user-avatar">{getInitials(user?.name)}</span>
                <span className="user-name-short">{user?.name?.split(' ')[0]}</span>
                <span className={`dropdown-arrow ${userMenuOpen ? 'open' : ''}`}>▼</span>
              </button>

              {userMenuOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-header">
                    <p className="user-dropdown-name">{user?.name}</p>
                    <p className="user-dropdown-email">{user?.email}</p>
                  </div>
                  <hr className="user-dropdown-divider" />
                  <Link
                    to="/profile"
                    className="user-dropdown-item"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    👤 My Profile
                  </Link>
                  <Link
                    to="/my-bookings"
                    className="user-dropdown-item"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    🎫 My Bookings
                  </Link>
                  <hr className="user-dropdown-divider" />
                  <button
                    className="user-dropdown-item user-dropdown-logout"
                    onClick={handleLogout}
                  >
                    🚪 Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* ── Guest sign-in button ── */
            <Link to="/signin" className="signin-btn">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;