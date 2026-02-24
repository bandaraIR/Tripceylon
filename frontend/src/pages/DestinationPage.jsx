// src/pages/DestinationPage.jsx - UPDATED WITH ADDITIONAL DESTINATIONS
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../styles/DestinationPage.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';


const DestinationPage = () => {
  const { destinationName } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const destinationsData = {
    'sigiriya': {
      name: 'Sigiriya',
      description: 'Ancient rock fortress and UNESCO World Heritage Site known as Lion Rock, featuring 5th-century engineering marvels, stunning frescoes, and panoramic views.',
      mainImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj79R2D-4qh7uaFrHvL_QMPwY5Ig_pIHuGLQ&s',
      images: [
        'https://www.onthegotours.com/repository/Sigiriya-857311721645472.jpg',
        'https://t3.ftcdn.net/jpg/04/72/15/84/360_F_472158460_EEZxYRnfbPVQHR1NGjkvgZKfiSsWnCri.jpg',
        'https://media.istockphoto.com/id/2134950757/photo/landscape-with-sigiriya-rock-at-sunset-in-sri-lanka.jpg?s=612x612&w=0&k=20&c=AWNm96kf43kIuMvjViuzpB4cVsXf3LjrKfAYBNfcppk=',
        'https://travelwire.lk/wp-content/uploads/2025/02/20-1-1024x649.jpg'
      ],
      location: 'Matale District, Central Province',
      region: 'Cultural Triangle',
      bestTimeToVisit: 'Jan - Apr & Aug - Sep',
      rating: 4.8,
      reviewCount: 1247,
      tickets: [
        {
          id: 1,
          type: 'Standard Admission',
          price: 5000,
          currency: 'LKR',
          description: 'Essential access to the archaeological marvel',
          includes: ['Site entry access', 'Museum admission', 'Water gardens'],
          duration: 'Full day',
          features: ['Audio guide available', 'Complimentary parking', 'Digital map'],
          popular: true
        },
        {
          id: 2,
          type: 'Guided Experience',
          price: 7500,
          currency: 'LKR',
          description: 'Enriched tour with expert insights',
          includes: ['All standard features', 'Certified guide', 'Refreshment break', 'Guidebook'],
          duration: '4 hours',
          features: ['Priority access', 'Small group (max 10)', 'Secure lockers', 'Photo assistance']
        },
        {
          id: 3,
          type: 'Premium Private Tour',
          price: 12000,
          currency: 'LKR',
          description: 'Exclusive personalized experience',
          includes: ['All guided features', 'Private expert guide', 'Photography session', 'Gourmet lunch', 'Souvenir package'],
          duration: '6 hours',
          features: ['Flexible schedule', 'Private transport', 'Extended access areas', 'Premium amenities']
        }
      ],
      highlights: [
        'Ancient "Heavenly Maidens" frescoes',
        'Mirror Wall with historical inscriptions',
        'Majestic Lion\'s Paw entrance',
        'Sophisticated royal gardens',
        'Summit panoramic vistas',
        'Ancient hydraulic systems'
      ],
      tips: [
        'Arrive before 8 AM for optimal conditions',
        'Essential: Comfortable footwear & hydration',
        'Professional guides highly recommended',
        'Allocate 3-4 hours minimum',
        'Combine with nearby Pidurangala visit'
      ],
      openingHours: {
        daily: '7:00 AM - 5:30 PM',
        lastEntry: '4:30 PM'
      },
      quickFacts: [
        { icon: '🏛️', label: 'UNESCO Site', value: '1982' },
        { icon: '📏', label: 'Elevation', value: '200m' },
        { icon: '👣', label: 'Steps', value: '1,200' },
        { icon: '📅', label: 'Era', value: '5th Century' },
        { icon: '⏱️', label: 'Visit Time', value: '3-4 Hours' }
      ]
    },
    'ella': {
      name: 'Ella',
      description: 'Scenic hill country retreat renowned for misty mountains, tea plantations, and colonial-era railway architecture in Sri Lanka\'s central highlands.',
      mainImage: 'https://static.saltinourhair.com/wp-content/uploads/2016/11/23155637/Things-to-do-Ella-Sri-Lanka-Nine-arch-bridge-view-2.jpg',
      images: [
        'https://static.saltinourhair.com/wp-content/uploads/2016/11/23155637/Things-to-do-Ella-Sri-Lanka-Nine-arch-bridge-view-2.jpg',
        'https://2troubletravelers.com/wp-content/uploads/2024/07/9_arches_bridge_ella.jpg',
        'https://images.squarespace-cdn.com/content/v1/5a3bb03b4c326d76de73ddaa/e2b02afc-53f7-4845-b60a-07608a9a8091/The+Common+Wanderer-9155-2.jpg',
        'https://themanduls.com/wp-content/uploads/2024/02/Nuwara-Eliya-to-Ella-travel-guide-Sri-Lanka.jpg'
      ],
      location: 'Badulla District, Uva Province',
      region: 'Hill Country',
      bestTimeToVisit: 'Jan - Mar & Aug - Sep',
      rating: 4.6,
      reviewCount: 892,
      tickets: [
        {
          id: 1,
          type: 'Standard Access',
          price: 2000,
          currency: 'LKR',
          description: 'Basic exploration of Ella\'s natural wonders',
          includes: ['Ella Rock access', 'Nine Arch Bridge', 'Ravana Falls'],
          duration: 'Full day',
          features: ['Parking facilities', 'Basic amenities']
        },
        {
          id: 2,
          type: 'Premium Explorer',
          price: 4500,
          currency: 'LKR',
          description: 'Comprehensive guided mountain experience',
          includes: ['All standard features', 'Expert local guide', 'Inter-site transport', 'Refreshments'],
          duration: '6 hours',
          features: ['Hotel collection', 'Small group format', 'Photography guidance', 'Tea tasting'],
          popular: true
        }
      ],
      highlights: [
        'Ella Rock sunrise trek',
        'Nine Arch Bridge engineering marvel',
        'Ravana Falls mythological site',
        'Little Adam\'s Peak vista point',
        'Tea plantation immersion',
        'Colonial train journey experience'
      ],
      tips: [
        'Begin hikes at sunrise for clear views',
        'Essential trekking gear required',
        'Sample local tea varieties',
        'Experience Kandy-Ella train route',
        'Book accommodation in advance'
      ],
      openingHours: {
        daily: 'Open 24 hours',
        lastEntry: 'N/A'
      },
      quickFacts: [
        { icon: '🏔️', label: 'Altitude', value: '1,041m' },
        { icon: '🚂', label: 'Famous Train', value: 'Kandy-Ella' },
        { icon: '🌡️', label: 'Climate', value: 'Cool & Misty' },
        { icon: '🍃', label: 'Tea Season', value: 'Year-round' },
        { icon: '🚶', label: 'Hike Difficulty', value: 'Moderate' }
      ]
    },
    'yala': {
      name: 'Yala National Park',
      description: 'Sri Lanka\'s premier wildlife sanctuary and the most visited national park, home to the highest density of leopards in the world along with diverse ecosystems.',
      mainImage: 'https://travellersisle.com/wp-content/uploads/2021/06/Yala-national-park-closure.jpg',
      images: [
        'https://plus.unsplash.com/premium_photo-1661832611972-b6ee1aba3581?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8eWFsYSUyMG5hdGlvbmFsJTIwcGFya3xlbnwwfHwwfHx8MA%3D%3D',
        'https://travellersisle.com/wp-content/uploads/2021/06/Yala-national-park-closure.jpg',
        'https://travellersisle.com/wp-content/uploads/2020/03/Udawalawe-or-Yala-national-park.jpg',
        'https://theportuguesetraveler.com/wp-content/uploads/2024/11/yala-national-park-safari-sri-lanka-38.jpg.webp'
      ],
      location: 'Southern & Uva Provinces',
      region: 'Southeast Coast',
      bestTimeToVisit: 'Feb - Jul (dry season)',
      rating: 4.7,
      reviewCount: 1563,
      tickets: [
        {
          id: 1,
          type: 'Morning Safari',
          price: 8500,
          currency: 'LKR',
          description: 'Half-day morning wildlife safari with breakfast',
          includes: ['Park entrance fees', 'Experienced safari guide', 'Jeep safari (4-6 persons)', 'Breakfast package'],
          duration: '5 hours',
          features: ['Early morning leopard spotting', 'Bird watching opportunities', 'Safari vehicle', 'Binoculars provided'],
          popular: true
        },
        {
          id: 2,
          type: 'Full Day Safari',
          price: 12500,
          currency: 'LKR',
          description: 'Comprehensive full-day wildlife experience',
          includes: ['Morning & afternoon sessions', 'All meals included', 'Expert tracker', 'Photography assistance'],
          duration: '10 hours',
          features: ['Highest wildlife spotting chance', 'Multiple ecosystems explored', 'Lunch at scenic spot', 'Extended photography time']
        },
        {
          id: 3,
          type: 'Premium Private Safari',
          price: 20000,
          currency: 'LKR',
          description: 'Exclusive private safari with photography expert',
          includes: ['Private jeep & guide', 'Professional photographer', 'Gourmet meals', 'Extended wildlife tracking'],
          duration: '12 hours',
          features: ['Flexible itinerary', 'Special access areas', 'Premium equipment', 'Digital photo package']
        }
      ],
      highlights: [
        'World\'s highest leopard density',
        'Iconic Sithulpawwa rock temple',
        'Diverse ecosystems from forest to coast',
        'Abundant birdlife (over 215 species)',
        'Elephant herds in natural habitat',
        'Ancient archaeological sites'
      ],
      tips: [
        'Book safari at least 2 weeks in advance',
        'Morning safaris offer best wildlife viewing',
        'Wear neutral-colored clothing',
        'Carry binoculars and camera with zoom lens',
        'Respect wildlife viewing distances'
      ],
      openingHours: {
        daily: '6:00 AM - 6:00 PM',
        lastEntry: '4:00 PM'
      },
      quickFacts: [
        { icon: '🐆', label: 'Leopards', value: '40+ individuals' },
        { icon: '🌍', label: 'Area', value: '979 km²' },
        { icon: '📅', label: 'Established', value: '1900' },
        { icon: '🌡️', label: 'Climate', value: 'Hot & Dry' },
        { icon: '🎯', label: 'Best For', value: 'Wildlife Photography' }
      ]
    },
    'horton-plains': {
      name: 'Horton Plains',
      description: 'High-altitude montane grassland and cloud forest plateau, home to unique biodiversity and the spectacular World\'s End cliff with dramatic 880m drop.',
      mainImage: 'https://www.lovesrilanka.org/wp-content/uploads/2020/04/Horton-Plains-National-Park-1920.jpg',
      images: [
        'https://www.lovesrilanka.org/wp-content/uploads/2020/04/Horton-Plains-National-Park-1920.jpg',
        'https://parrotfishcollective.org/wp-content/uploads/2024/05/Tissera_20210219_0026-1024x683.jpg',
        'https://duqjpivknq39s.cloudfront.net/2018/12/bakers-falls-1024x768.jpg',
        'https://www.travelmapsrilanka.com/destinations/destinationimages/horton-plains-in-sri-lanka.webp'
      ],
      location: 'Nuwara Eliya District',
      region: 'Central Highlands',
      bestTimeToVisit: 'Dec - Mar (dry season)',
      rating: 4.5,
      reviewCount: 734,
      tickets: [
        {
          id: 1,
          type: 'Day Trekking Pass',
          price: 3500,
          currency: 'LKR',
          description: 'Access to hiking trails and main viewpoints',
          includes: ['Park entrance', 'World\'s End viewpoint', 'Baker\'s Falls', 'Mini World\'s End'],
          duration: 'Full day',
          features: ['9km circular trail', 'Self-guided map', 'Parking facilities', 'Visitor center access']
        },
        {
          id: 2,
          type: 'Guided Nature Walk',
          price: 6000,
          currency: 'LKR',
          description: 'Educational guided tour with naturalist',
          includes: ['All day pass features', 'Certified naturalist guide', 'Binoculars rental', 'Field guidebook'],
          duration: '6 hours',
          features: ['Endemic species spotting', 'Geology interpretation', 'Photography guidance', 'Small group'],
          popular: true
        },
        {
          id: 3,
          type: 'Sunrise Experience',
          price: 8000,
          currency: 'LKR',
          description: 'Early morning trek for sunrise at World\'s End',
          includes: ['Special early access', 'Breakfast pack', 'Headlamps', 'Sunrise viewing'],
          duration: '5 hours',
          features: ['Avoid crowds', 'Magical sunrise views', 'Early bird watching', 'Transport arrangement']
        }
      ],
      highlights: [
        'World\'s End dramatic cliff (880m drop)',
        'Baker\'s Falls scenic waterfall',
        'Unique montane cloud forest',
        'Endemic Horton Plains slender loris',
        'Chimney Pool natural rock formation',
        'Diverse orchid species (over 50 types)'
      ],
      tips: [
        'Arrive by 6 AM for clear views before clouds',
        'Wear warm layers - temperatures drop suddenly',
        'Strictly follow marked trails for safety',
        'Carry water and energy snacks',
        'No plastic policy - bring reusable bottles'
      ],
      openingHours: {
        daily: '6:00 AM - 4:00 PM',
        lastEntry: '2:00 PM'
      },
      quickFacts: [
        { icon: '🏔️', label: 'Altitude', value: '2,100-2,300m' },
        { icon: '🥾', label: 'Main Trail', value: '9km loop' },
        { icon: '📅', label: 'Best Time', value: '6-10 AM' },
        { icon: '🌡️', label: 'Temperature', value: '5-15°C' },
        { icon: '🌿', label: 'UNESCO', value: 'World Heritage' }
      ]
    },
    'piduruthalagala': {
      name: 'Piduruthalagala',
      description: 'Sri Lanka\'s highest mountain peak, also known as Mount Pedro, offering breathtaking panoramic views of the entire island from its summit.',
      mainImage: 'https://images.squarespace-cdn.com/content/v1/6298cb774cf3830bc9b342bf/1667641466608-OAD6YM44HTIGJNMKERGP/Jellie+view+Sigiriya+from+Pidurangala+Rock.jpg',
      images: [
        'https://images.squarespace-cdn.com/content/v1/5a4188e76f4ca304bb0e99ab/1556269117659-0WTDO1QS6OLLB8YF586R/sigiriya-edit-2.jpgs',
        'https://nexttravelsrilanka.com/wp-content/uploads/2023/02/Pidurangala-Rock.jpg',
        'https://images.squarespace-cdn.com/content/v1/6298cb774cf3830bc9b342bf/1667641466608-OAD6YM44HTIGJNMKERGP/Jellie+view+Sigiriya+from+Pidurangala+Rock.jpg',
        'https://images.locationscout.net/2018/01/pidurangala-rock-sri-lanka.webp?h=1400&q=80'
      ],
      location: 'Nuwara Eliya District',
      region: 'Central Highlands',
      bestTimeToVisit: 'Jan - Apr & Aug - Sep',
      rating: 4.3,
      reviewCount: 289,
      tickets: [
        {
          id: 1,
          type: 'Viewing Access',
          price: 1500,
          currency: 'LKR',
          description: 'Access to summit viewing areas',
          includes: ['Entrance to summit area', 'Visitor center access', 'Panoramic viewpoints'],
          duration: '2-3 hours',
          features: ['360-degree island views', 'Educational displays', 'Photography spots']
        },
        {
          id: 2,
          type: 'Guided Mountain Tour',
          price: 3500,
          currency: 'LKR',
          description: 'Educational tour of Sri Lanka\'s highest peak',
          includes: ['All viewing access', 'Expert mountain guide', 'Geology interpretation', 'Refreshments'],
          duration: '4 hours',
          features: ['Historical insights', 'Weather pattern explanation', 'Binoculars provided'],
          popular: true
        },
        {
          id: 3,
          type: 'Sunrise Summit Experience',
          price: 5000,
          currency: 'LKR',
          description: 'Early morning trip for sunrise over Sri Lanka',
          includes: ['Special early access', 'Breakfast at summit', 'Transport arrangements', 'Photography guidance'],
          duration: '5 hours',
          features: ['Avoid daytime clouds', 'Spectacular sunrise', 'Private viewing area']
        }
      ],
      highlights: [
        'Highest point in Sri Lanka (2,524m)',
        '360-degree panoramic island views',
        'Strategic communication facilities',
        'Unique montane ecosystem',
        'Historical military significance',
        'Dramatic weather changes'
      ],
      tips: [
        'Check weather conditions before visiting',
        'Bring warm clothing regardless of season',
        'Military permission required for access',
        'Visit early morning for clearest views',
        'Photography restricted in some areas'
      ],
      openingHours: {
        daily: '8:00 AM - 4:00 PM',
        lastEntry: '3:00 PM'
      },
      quickFacts: [
        { icon: '🏔️', label: 'Height', value: '2,524m' },
        { icon: '🥇', label: 'Status', value: 'Highest Peak' },
        { icon: '🎖️', label: 'Access', value: 'Military Zone' },
        { icon: '🌡️', label: 'Temperature', value: '5-20°C' },
        { icon: '👀', label: 'View Range', value: '100km+' }
      ]
    },
    'dambulla-cave-temple': {
    name: 'Dambulla Cave Temple',
    description: 'UNESCO World Heritage Site featuring the largest, best-preserved cave temple complex in Sri Lanka with magnificent Buddha statues and exquisite frescoes dating back to the 1st century BCE.',
    mainImage: 'https://images.squarespace-cdn.com/content/v1/6298cb774cf3830bc9b342bf/1667540226303-HTH4O4VEDHBVWP63JUSB/Seated+Buddhas+at+Dambulla+Cave+Temple.jpg',
    images: [
      'https://images.squarespace-cdn.com/content/v1/6298cb774cf3830bc9b342bf/1667540226303-HTH4O4VEDHBVWP63JUSB/Seated+Buddhas+at+Dambulla+Cave+Temple.jpg',
      'https://thrillingtravel.in/wp-content/uploads/2022/02/Dambulla-cave-temple-sri-lanka.jpg',
      'https://walkerstours.imgix.net/2025/09/1944_banner_9-1.jpg?w=1920&h=1080&fit=crop&crop=center&auto=format,compress,enhance&q=80',
      'https://themiddleagewanderer.com/wp-content/uploads/2025/03/IMG_9997.webp'
    ],
    location: 'Dambulla, Matale District',
    region: 'Cultural Triangle',
    bestTimeToVisit: 'Dec - Apr',
    rating: 4.6,
    reviewCount: 987,
    tickets: [
      {
        id: 1,
        type: 'Standard Entry',
        price: 2000,
        currency: 'LKR',
        description: 'Access to all five cave temples',
        includes: ['All cave access', 'Golden Temple entry', 'Museum admission'],
        duration: '2-3 hours',
        features: ['Audio guide optional', 'Photography allowed', 'Shoe storage'],
        popular: true
      },
      {
        id: 2,
        type: 'Cultural Guide Tour',
        price: 4500,
        currency: 'LKR',
        description: 'In-depth cultural and historical exploration',
        includes: ['All standard features', 'Certified cultural guide', 'Traditional blessing', 'Guidebook'],
        duration: '4 hours',
        features: ['Detailed explanations', 'Historical context', 'Photo assistance']
      },
      {
        id: 3,
        type: 'Sunrise Spiritual Experience',
        price: 3500,
        currency: 'LKR',
        description: 'Early morning visit with traditional rituals',
        includes: ['Special early access', 'Morning prayer session', 'Traditional oil lamp', 'Blessings'],
        duration: '3 hours',
        features: ['Avoid crowds', 'Spiritual atmosphere', 'Best lighting for photos']
      }
    ],
    highlights: [
      'Five interconnected cave temples',
      'Over 150 Buddha statues',
      'Ancient ceiling frescoes (2,100m²)',
      'Giant reclining Buddha (14m long)',
      'Golden Temple facade',
      'Ancient water harvesting system'
    ],
    tips: [
      'Dress modestly (covered shoulders and knees)',
      'Remove shoes before entering caves',
      'Carry socks for hot marble floors',
      'Hire official guides for best experience',
      'Visit early morning or late afternoon',
      'Combine with Sigiriya and Minneriya'
    ],
    openingHours: {
      daily: '7:00 AM - 7:00 PM',
      lastEntry: '6:00 PM'
    },
    quickFacts: [
      { icon: '🕰️', label: 'Established', value: '1st Century BCE' },
      { icon: '🏛️', label: 'UNESCO Site', value: '1991' },
      { icon: '🕍', label: 'Caves', value: '5 Main Caves' },
      { icon: '📏', label: 'Elevation', value: '160m' },
      { icon: '🖼️', label: 'Frescoes', value: '2,100m²' }
    ]
  },
  
  'trincomalee-museum': {
    name: 'Trincomalee Maritime & Naval Museum',
    description: 'Sri Lanka\'s premier naval history museum showcasing maritime heritage, colonial fortifications, naval warfare exhibits, and the strategic importance of Trincomalee harbor throughout history.',
    mainImage: 'https://media.audleytravel.com/-/media/images/home/indian-subcontinent/sri-lanka/places/istock863718644_trincomalee_800x2400.jpg?q=60&w=1920&h=685',
    images: [
      'https://media.audleytravel.com/-/media/images/home/indian-subcontinent/sri-lanka/places/istock863718644_trincomalee_800x2400.jpg?q=60&w=1920&h=685',
      'https://digitaltravelcouple.com/wp-content/uploads/2021/08/trincomalee-places-to-visit-1.jpg',
      'https://www.lanka-excursions-holidays.com/uploads/4/0/2/1/40216937/trincomalee-new-shiva-statue_orig.jpg',
      'https://images.squarespace-cdn.com/content/v1/6298cb774cf3830bc9b342bf/1664706997875-OCSVAK08GCV0F1OKIVZZ/Trincomalee%27s+Hindu+Temple.jpg'
    ],
    location: 'Trincomalee Fort, Eastern Province',
    region: 'East Coast',
    bestTimeToVisit: 'Apr - Sep',
    rating: 4.3,
    reviewCount: 432,
    tickets: [
      {
        id: 1,
        type: 'General Admission',
        price: 1000,
        currency: 'LKR',
        description: 'Access to all museum galleries and exhibits',
        includes: ['All exhibition halls', 'Outdoor displays', 'Short documentary'],
        duration: '1-2 hours',
        features: ['Multilingual brochures', 'Air-conditioned galleries', 'Children\'s corner']
      },
      {
        id: 2,
        type: 'Guided Heritage Tour',
        price: 2500,
        currency: 'LKR',
        description: 'Expert-led tour of naval history and fort architecture',
        includes: ['All general features', 'Expert historian guide', 'Fort ramparts walk', 'Photo permit'],
        duration: '3 hours',
        features: ['Exclusive access areas', 'Historical insights', 'Q&A session'],
        popular: true
      },
      {
        id: 3,
        type: 'Family Explorer Pack',
        price: 3000,
        currency: 'LKR',
        description: 'Family-friendly experience with interactive activities',
        includes: ['2 adult + 2 child tickets', 'Interactive guidebook', 'Treasure hunt activity', 'Naval craft workshop'],
        duration: '3-4 hours',
        features: ['Children\'s activities', 'Educational games', 'Family discount']
      }
    ],
    highlights: [
      'Dutch Fort Frederick architecture',
      'Ancient naval warfare exhibits',
      'Colonial era maritime artifacts',
      'World War II naval operations',
      'Sri Lankan Navy history gallery',
      'Natural harbor scale model'
    ],
    tips: [
      'Check for special exhibition schedules',
      'Combine with Fort Frederick walk',
      'Allow extra time for documentary',
      'Visit during weekdays for fewer crowds',
      'Photography allowed with permit',
      'Wear comfortable walking shoes'
    ],
    openingHours: {
      daily: '9:00 AM - 5:00 PM',
      lastEntry: '4:00 PM'
    },
    quickFacts: [
      { icon: '🏛️', label: 'Established', value: '2013' },
      { icon: '⚓', label: 'Focus', value: 'Naval History' },
      { icon: '🏰', label: 'Location', value: 'Dutch Fort' },
      { icon: '🎫', label: 'Exhibits', value: '500+ Artifacts' },
      { icon: '👨‍👩‍👧‍👦', label: 'Family', value: 'Kid-friendly' }
    ]
  },
  
  'mirissa-whale-watching': {
    name: 'Mirissa Whale Watching',
    description: 'World-class whale watching destination offering unforgettable encounters with blue whales, sperm whales, dolphins, and other marine giants in the deep waters off Sri Lanka\'s southern coast.',
    mainImage: 'https://media.istockphoto.com/id/914206684/photo/tourism-whale-watching-off-the-coast-of-mirissa-sri-lanka.jpg?s=612x612&w=0&k=20&c=gMPSrmgeW4pZ6sVX9r7XzEN3q9C6N4LQ8oGevs5KPDc=',
    images: [
      'https://malabarhillsrilanka.com/wp-content/uploads/2020/10/Whale-Watching-Tours-Malabar-Hill-01.jpg',
      'https://malabarhillsrilanka.com/wp-content/uploads/2020/10/Whale-Watching-Tours-Malabar-Hill-04.jpg',
      'https://cdn.travel-buddies.com/media/mirissa-blue-whale-watching-tour-a-majestic-adventure-day-t857085-2.jpg',
      'https://thumbs.dreamstime.com/b/mirissa-whale-watching-vessel-boat-tours-sri-lanka-february-tourists-tour-island-141644888.jpg'
    ],
    location: 'Mirissa Harbor, Southern Province',
    region: 'South Coast',
    bestTimeToVisit: 'Nov - Apr',
    rating: 4.7,
    reviewCount: 1568,
    tickets: [
      {
        id: 1,
        type: 'Standard Whale Watching',
        price: 8000,
        currency: 'LKR',
        description: 'Half-day whale watching tour on shared boat',
        includes: ['Boat trip (4-6 hours)', 'Experienced crew', 'Light breakfast', 'Water & snacks'],
        duration: '4-6 hours',
        features: ['Morning departure', 'Professional spotter', 'Safety equipment', 'Guaranteed sightings'],
        popular: true
      },
      {
        id: 2,
        type: 'Premium Private Tour',
        price: 25000,
        currency: 'LKR',
        description: 'Exclusive private boat with marine biologist',
        includes: ['Private boat charter', 'Marine biologist guide', 'Gourmet lunch', 'Underwater hydrophone'],
        duration: '6-8 hours',
        features: ['Flexible schedule', 'Extended viewing time', 'Scientific insights', 'Premium amenities']
      },
      {
        id: 3,
        type: 'Photography Special',
        price: 15000,
        currency: 'LKR',
        description: 'Tour designed for wildlife photographers',
        includes: ['All standard features', 'Photography guide', 'Stable platform', 'Equipment protection'],
        duration: '5-7 hours',
        features: ['Best positioning for shots', 'Expert photography tips', 'Small group (max 8)', 'Early access']
      }
    ],
    highlights: [
      'Blue whale sightings (largest animal on Earth)',
      'Sperm whale pods with calves',
      'Spinner dolphin super-pods',
      'Occasional whale shark encounters',
      'Professional marine spotters',
      'Eco-friendly responsible tourism'
    ],
    tips: [
      'Book tours in advance (especially Dec-Jan)',
      'Take seasickness medication if prone',
      'Bring sunscreen, hat, and sunglasses',
      'Wear non-slip shoes on boat',
      'Carry binoculars and camera with zoom',
      'Respect marine life viewing guidelines'
    ],
    openingHours: {
      daily: 'Early morning departures (6:00 AM)',
      lastEntry: 'N/A (Tour departure times vary)'
    },
    quickFacts: [
      { icon: '🐋', label: 'Main Species', value: 'Blue & Sperm Whales' },
      { icon: '📅', label: 'Season', value: 'Nov - Apr' },
      { icon: '🎯', label: 'Sighting Rate', value: '95% Success' },
      { icon: '⏱️', label: 'Tour Length', value: '4-8 Hours' },
      { icon: '🌊', label: 'Water Depth', value: '1000m+' }
    ]
  }
  };

  const destination = destinationsData[destinationName] || destinationsData.sigiriya;

  const handleBookNow = (ticket) => {
    setSelectedTicket(ticket);
    setQuantity(1);
  };

  const calculateTotal = () => {
    if (!selectedTicket) return 0;
    return selectedTicket.price * quantity;
  };

  const handleBooking = () => {
  if (!selectedTicket) return;

  // if not logged in -> go sign in
  if (!isLoggedIn) {
    navigate("/signin", {
      state: {
        from: `/destination/${destinationName}`,
        message: "Please sign in to book tickets.",
      },
      replace: true,
    });
    return;
  }

  // if logged in -> go booking
  navigate("/booking", {
    state: {
      place: destination.name,
      placeType: "destination",
      placeSlug: destinationName,
      ticketType: selectedTicket.type,
      ticketId: selectedTicket.id,
      price: selectedTicket.price,
      currency: selectedTicket.currency,
      quantity,
      total: calculateTotal(),
      image: destination.images[0],
      duration: selectedTicket.duration,
    },
  });
};

  return (
    <div className="destination-page">
      <Navbar />
      
      {/* Hero Section - Fixed opacity */}
      <div className="destination-hero">
        <div className="hero-background">
          <img 
            src={destination.images[activeImage]} 
            alt={destination.name} 
            className="hero-image" 
          />
          <div className="image-overlay" />
        </div>
        
        <div className="hero-content">
          <div className="hero-breadcrumb">
            <span>Sri Lanka</span>
            <span className="breadcrumb-icon">›</span>
            <span>{destination.region}</span>
            <span className="breadcrumb-icon">›</span>
            <span className="current">{destination.name}</span>
          </div>
          
          <h1 className="hero-title">{destination.name}</h1>
          
          <div className="hero-meta">
            <div className="meta-item">
              <span className="meta-icon">📍</span>
              <span>{destination.location}</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">📅</span>
              <span>Best: {destination.bestTimeToVisit}</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">⭐</span>
              <span>{destination.rating} ({destination.reviewCount} reviews)</span>
            </div>
          </div>
          
          <p className="hero-description">{destination.description}</p>
        </div>
      </div>

      <div className="destination-container">
        <main className="destination-main">
          {/* Image Gallery */}
          <section className="gallery-section">
            <div className="section-header">
              <h2>Visual Journey</h2>
              <p>Explore {destination.name} through curated visuals</p>
            </div>
            
            <div className="main-gallery">
              <div className="featured-image">
                <img src={destination.images[activeImage]} alt="Featured" />
              </div>
              
              <div className="thumbnail-grid">
                {destination.images.map((img, index) => (
                  <div 
                    key={index}
                    className={`thumbnail-item ${activeImage === index ? 'active' : ''}`}
                    onClick={() => setActiveImage(index)}
                  >
                    <img src={img} alt={`View ${index + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Highlights Grid */}
          <section className="highlights-section">
            <div className="section-header">
              <h2>Key Experiences</h2>
              <p>Essential features and attractions</p>
            </div>
            
            <div className="highlights-grid">
              {destination.highlights.map((highlight, index) => (
                <div key={index} className="highlight-item">
                  <div className="highlight-number">0{index + 1}</div>
                  <div className="highlight-content">
                    <h4>{highlight}</h4>
                    <p>Immerse in this unique aspect of {destination.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Travel Tips */}
          <section className="tips-section">
            <div className="section-header">
              <h2>Expert Recommendations</h2>
              <p>Optimize your visit with professional advice</p>
            </div>
            
            <div className="tips-grid">
              {destination.tips.map((tip, index) => (
                <div key={index} className="tip-card">
                  <div className="tip-header">
                    <div className="tip-number">{index + 1}</div>
                    <span className="tip-check">✓</span>
                  </div>
                  <div className="tip-content">
                    <h4>Pro Tip #{index + 1}</h4>
                    <p>{tip}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Information */}
          <section className="info-section">
            <div className="section-header">
              <h2>Practical Information</h2>
              <p>Essential details for planning your visit</p>
            </div>
            
            <div className="info-cards">
              <div className="info-card">
                <div className="info-icon">
                  <span>📍</span>
                </div>
                <div className="info-content">
                  <h4>Location & Access</h4>
                  <p>{destination.location}</p>
                  <span className="info-subtext">{destination.region} Region</span>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon">
                  <span>📅</span>
                </div>
                <div className="info-content">
                  <h4>Best Visiting Period</h4>
                  <p>{destination.bestTimeToVisit}</p>
                  <span className="info-subtext">Optimal weather conditions</span>
                </div>
              </div>
              
              <div className="info-card">
                <div className="info-icon">
                  <span>⏰</span>
                </div>
                <div className="info-content">
                  <h4>Operating Hours</h4>
                  <p>{destination.openingHours.daily}</p>
                  <span className="info-subtext">Last entry: {destination.openingHours.lastEntry}</span>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Booking Sidebar */}
        <aside className="booking-sidebar">
          <div className="sidebar-sticky">
            <div className="booking-header">
              <span className="header-icon">🎫</span>
              <h2>Reserve Your Experience</h2>
            </div>
            
            {/* Ticket Selection */}
            <div className="ticket-selection">
              {destination.tickets.map((ticket) => (
                <div 
                  key={ticket.id}
                  className={`ticket-option ${selectedTicket?.id === ticket.id ? 'selected' : ''} ${ticket.popular ? 'popular' : ''}`}
                  onClick={() => handleBookNow(ticket)}
                >
                  {ticket.popular && (
                    <div className="popular-badge">Most Popular</div>
                  )}
                  
                  <div className="ticket-header">
                    <h3>{ticket.type}</h3>
                    <div className="ticket-price">
                      <span className="currency">{ticket.currency}</span>
                      <span className="amount">{ticket.price.toLocaleString()}</span>
                      <span className="per-person">per person</span>
                    </div>
                  </div>
                  
                  <p className="ticket-description">{ticket.description}</p>
                  
                  <div className="ticket-details">
                    <div className="detail-item">
                      <span className="detail-icon">⏰</span>
                      <span>{ticket.duration}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-icon">👥</span>
                      <span>Group size varies</span>
                    </div>
                  </div>
                  
                  <div className="inclusions">
                    <h4>What's Included:</h4>
                    <ul>
                      {ticket.includes.map((item, idx) => (
                        <li key={idx}>
                          <span className="check-icon">✓</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button 
                    className={`select-btn ${selectedTicket?.id === ticket.id ? 'selected' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBookNow(ticket);
                    }}
                  >
                    {selectedTicket?.id === ticket.id ? '✓ Selected' : 'Select Package'}
                  </button>
                </div>
              ))}
            </div>

            {/* Booking Details */}
            {selectedTicket && (
              <div className="booking-details">
                <div className="details-header">
                  <h3>Booking Summary</h3>
                  <div className="selected-package">
                    <span>{selectedTicket.type}</span>
                    <span className="package-price">{selectedTicket.currency} {selectedTicket.price.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="quantity-control">
                  <label>Number of Tickets</label>
                  <div className="quantity-selector">
                    <button 
                      className="quantity-btn minus"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      −
                    </button>
                    <span className="quantity-display">{quantity}</span>
                    <button 
                      className="quantity-btn plus"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <div className="price-summary">
                  <div className="price-line">
                    <span>Subtotal</span>
                    <span>{selectedTicket.currency} {(selectedTicket.price * quantity).toLocaleString()}</span>
                  </div>
                  <div className="price-line total">
                    <span>Total Amount</span>
                    <span>{selectedTicket.currency} {calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
                
                <button className="book-btn" onClick={handleBooking}>
                  Proceed to Secure Checkout
                </button>
                
                <div className="booking-benefits">
                  <div className="benefit">
                    <span className="benefit-icon">✓</span>
                    <span>Instant confirmation</span>
                  </div>
                  <div className="benefit">
                    <span className="benefit-icon">✓</span>
                    <span>Mobile ticket available</span>
                  </div>
                  <div className="benefit">
                    <span className="benefit-icon">✓</span>
                    <span>Free cancellation (24h)</span>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Facts */}
            <div className="quick-facts">
              <h3>At a Glance</h3>
              <div className="facts-grid">
                {destination.quickFacts.map((fact, index) => (
                  <div key={index} className="fact-item">
                    <span className="fact-icon">{fact.icon}</span>
                    <div className="fact-content">
                      <span className="fact-label">{fact.label}</span>
                      <span className="fact-value">{fact.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="destination-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>TripCeylon</h4>
            <p>Premium Sri Lankan travel experiences since 2015</p>
          </div>
          <div className="footer-section">
            <h4>Need Assistance?</h4>
            <p>support@tripceylon.lk</p>
            <p>+94 11 234 5678</p>
          </div>
          <div className="footer-section">
            <h4>Operating Hours</h4>
            <p>24/7 Support</p>
            <p>Local Time: GMT+5:30</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 TripCeylon. All rights reserved. | Premium Travel Services</p>
        </div>
      </footer>
    </div>
  );
};

export default DestinationPage;