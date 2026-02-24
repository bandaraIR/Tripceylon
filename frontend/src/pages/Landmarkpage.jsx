// src/pages/LandmarkPage.jsx
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../styles/LandmarkPage.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandmarkPage = () => {
  const { landmarkName } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth(); 
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const landmarksData = {

    'lotus-tower': {
      name: 'Lotus Tower',
      subtitle: "South Asia's Tallest Tower",
      description: "Standing at 350 metres, the Lotus Tower is the tallest self-supported structure in South Asia and the iconic centrepiece of Colombo's modern skyline. Shaped like a giant lotus flower in bloom, this engineering marvel houses a TV & radio broadcast facility, observation decks, a revolving restaurant, a hotel, and a conference centre — all offering breathtaking 360° views over Colombo and the Indian Ocean.",
      mainImage: 'https://i0.wp.com/amazinglanka.com/wp/wp-content/uploads/2025/08/lotustower-01.jpg?fit=1280%2C718&ssl=1',
      images: [
        'https://i0.wp.com/amazinglanka.com/wp/wp-content/uploads/2025/08/lotustower-01.jpg?fit=1280%2C718&ssl=1',
        'https://d34vm3j4h7f97z.cloudfront.net/optimized/4X/e/c/3/ec3c0c7e51322ee0f3a72d69c211466f8f66a4d5_2_1380x776.jpeg',
        'https://www.lankatourexperts.com/wp-content/uploads/2023/07/lotus-tower-sri-lanka-colombo.webp',
        'https://www.travelvoice.lk/wp-content/uploads/2023/08/lotus-tower-1.png'
      ],
      location: 'Slave Island, Colombo 02',
      region: 'Western Province',
      type: 'Modern Landmark & Tower',
      bestTimeToVisit: 'Year-round (Evening for skyline views)',
      rating: 4.5,
      reviewCount: 1820,
      tickets: [
        {
          id: 1,
          type: 'Observation Deck Entry',
          price: 1500,
          currency: 'LKR',
          description: 'Access to the main observation deck with panoramic views of Colombo',
          includes: ['Observation deck access', 'City panorama views', 'Indian Ocean views', 'Tower museum entry'],
          duration: '1-2 hours',
          features: ['Lift access', 'Photo spots', 'Souvenir shop'],
          popular: true
        },
        {
          id: 2,
          type: 'Sky Dining Experience',
          price: 4500,
          currency: 'LKR',
          description: 'Dinner at the revolving restaurant with 360° views of the city',
          includes: ['Revolving restaurant dinner', 'Welcome drink', 'Observation deck access', 'Complimentary dessert'],
          duration: '2-3 hours',
          features: ['Revolving floor', 'Sunset views', 'A/C dining hall', 'Smart casual dress code']
        },
        {
          id: 3,
          type: 'Premium Full Experience',
          price: 7500,
          currency: 'LKR',
          description: 'VIP access to all floors with guided tour and dining',
          includes: ['All observation levels', 'Private guide', 'Sky restaurant lunch', 'Conference floor visit', 'Souvenir kit'],
          duration: '4 hours',
          features: ['Fast-track entry', 'VIP lounge', 'Photography session', 'All-inclusive']
        }
      ],
      highlights: [
        { title: '350-Metre Height', desc: "The tallest self-supported structure in South Asia, taller than the Eiffel Tower, offering views stretching to the horizon on clear days." },
        { title: 'Lotus Architecture', desc: "The tower's iconic lotus-blossom silhouette is illuminated nightly in changing colours, making it the crown jewel of Colombo's skyline." },
        { title: 'Revolving Restaurant', desc: "One of Sri Lanka's most unique dining experiences — the restaurant completes a full 360° rotation every hour as you dine." },
        { title: 'Multi-Level Observation Decks', desc: 'Multiple observation levels offer different perspectives from indoor glass-floor viewing to open-air platforms.' },
        { title: 'Beira Lake Views', desc: 'The tower overlooks the beautiful Beira Lake — at golden hour the reflection of the tower in the lake is spectacular.' },
        { title: 'Night Light Shows', desc: 'Nightly LED light displays transform the tower into a glowing lotus — the best free show in Colombo, visible from kilometres away.' }
      ],
      tips: [
        { title: 'Visit at Sunset', desc: 'Arrive around 5:30 PM to catch the city bathed in golden light before darkness reveals the sparkling Colombo skyline.' },
        { title: 'Book Restaurant Early', desc: 'The revolving restaurant is extremely popular — book at least 3 days in advance, especially for weekend evenings.' },
        { title: 'Clear Day for Best Views', desc: "On very clear days you can see Adam's Peak. Morning visits tend to have the clearest air." },
        { title: 'Combine with Beira Lake', desc: 'Walk along the Beira Lake promenade after your visit — the tower views from the lakeside are stunning at dusk.' }
      ],
      practicalInfo: [
        { icon: '⏰', title: 'Opening Hours', value: '9:00 AM – 10:00 PM', subtext: 'Restaurant open until midnight on weekends' },
        { icon: '🚌', title: 'Getting There', value: 'Slave Island, Colombo 02', subtext: '5 min from Fort Railway Station by tuk-tuk' },
        { icon: '📷', title: 'Photography', value: 'Fully permitted', subtext: 'Tripods allowed on observation decks' }
      ],
      quickFacts: [
        { icon: '📏', label: 'Height', value: '350 metres' },
        { icon: '📅', label: 'Opened', value: '2022' },
        { icon: '🏆', label: 'Ranking', value: 'Tallest in S. Asia' },
        { icon: '🍽️', label: 'Restaurant', value: 'Revolving' },
        { icon: '⏱️', label: 'Visit Time', value: '2-4 Hours' }
      ]
    },

    'ambuluwawa-tower': {
      name: 'Ambuluwawa Tower',
      subtitle: 'The Spiral Tower in the Mist',
      description: "Perched atop Ambuluwawa Mountain at 1,319 metres in Sri Lanka's hill country, this unique spiral tower is one of the country's most thrilling attractions. The tower sits within a multi-religious complex featuring a Buddhist temple, Hindu kovil, mosque, and church side by side — a remarkable symbol of Sri Lanka's religious harmony — surrounded by dense biodiversity forest teeming with wildlife.",
      mainImage: 'https://i.ytimg.com/vi/XDMWG0VO3sg/maxresdefault.jpg',
      images: [
        'https://i.ytimg.com/vi/XDMWG0VO3sg/maxresdefault.jpg',
        'https://i0.wp.com/amazinglanka.com/wp/wp-content/uploads/2013/10/ambuluwawa-01.jpg?fit=1080%2C608&ssl=1',
        'https://theabroadguide.com/wp-content/uploads/2026/02/kandy-to-ambuluwawa-tower-tea-factory-tuk-tuk-tour.jpg',
        'https://i.pinimg.com/736x/d4/0e/1d/d40e1dab9afb67a25e9aa552f7fa2820.jpg'
      ],
      location: 'Gampola, Kandy District',
      region: 'Central Province',
      type: 'Spiral Tower & Biodiversity Complex',
      bestTimeToVisit: 'Jan – Apr (clearest skies)',
      rating: 4.6,
      reviewCount: 987,
      tickets: [
        {
          id: 1,
          type: 'Tower & Complex Entry',
          price: 600,
          currency: 'LKR',
          description: 'Access to the Ambuluwawa Tower and the multi-religious complex',
          includes: ['Spiral tower climb', 'Multi-religious complex', 'Nature trail access', 'Panoramic viewpoints'],
          duration: '2-3 hours',
          features: ['Parking available', 'Guide available on-site', 'Photo stops throughout'],
          popular: true
        },
        {
          id: 2,
          type: 'Guided Nature & Tower Tour',
          price: 2500,
          currency: 'LKR',
          description: 'Expert-guided tour of the biodiversity forest, wildlife spotting, and tower summit',
          includes: ['Certified nature guide', 'Tower climb', 'Wildlife spotting walk', 'Medicinal plant tour', 'Refreshments'],
          duration: '4 hours',
          features: ['Binoculars provided', 'Small group max 8', 'Bird identification guide']
        }
      ],
      highlights: [
        { title: 'The Spiral Tower Climb', desc: 'The narrow spiraling staircase winds around the exterior of the tower — a heart-pounding climb rewarded with 360° views above the cloud line.' },
        { title: 'Four Religions, One Complex', desc: "Uniquely, a Buddhist stupa, Hindu kovil, mosque, and church stand side-by-side — one of the most powerful symbols of coexistence in Asia." },
        { title: 'Cloud Forest Views', desc: "On misty mornings, the tower emerges above the clouds for a surreal experience — you're literally standing above the weather." },
        { title: 'Biodiversity Reserve', desc: 'The mountain is home to over 56 species of birds, rare amphibians, and endemic medicinal plants in a protected biodiversity hotspot.' },
        { title: 'Panoramic Hill Country', desc: 'On clear days the view stretches across the entire central highlands — Kandy, tea plantations, and the distant coast are all visible.' },
        { title: 'Sunset Spectacle', desc: 'The west-facing summit catches the last light of day in extraordinary fashion — the sky turns amber and pink over the forested ridges.' }
      ],
      tips: [
        { title: 'Morning for Clarity', desc: 'Arrive before 9 AM for the best chance of clear views. Clouds typically roll in by mid-morning.' },
        { title: 'Wear Good Shoes', desc: 'The tower steps are steep and narrow with no handrail at the top. Sturdy shoes and a head for heights are essential.' },
        { title: "Don't Miss the Forest Walk", desc: 'The biodiversity trail around the base of the mountain harbours rare birds and endemic species — often overlooked.' },
        { title: 'Combine with Kandy', desc: 'Ambuluwawa is only 18 km from Kandy — easily combined for a half-day trip before exploring Kandy.' }
      ],
      practicalInfo: [
        { icon: '⏰', title: 'Opening Hours', value: '7:00 AM – 6:00 PM', subtext: 'Best light 7–9 AM and 4–6 PM' },
        { icon: '🚌', title: 'Getting There', value: '18 km from Kandy', subtext: 'Tuk-tuk from Gampola town (5 km)' },
        { icon: '👟', title: 'Footwear', value: 'Sturdy shoes required', subtext: 'No flip-flops for tower climb' }
      ],
      quickFacts: [
        { icon: '⛰️', label: 'Elevation', value: '1,319 m' },
        { icon: '🕌', label: 'Religions', value: '4 (all faiths)' },
        { icon: '🦅', label: 'Bird Species', value: '56+' },
        { icon: '📅', label: 'Established', value: '2008' },
        { icon: '⏱️', label: 'Visit Time', value: '2-3 Hours' }
      ]
    },

    'pidurangala-rock': {
      name: 'Pidurangala Rock',
      subtitle: "Sigiriya's Secret Summit",
      description: "Rising opposite the famous Sigiriya Lion Rock, Pidurangala offers the single best view of Sigiriya's iconic silhouette — and far fewer crowds. The hike through ancient forest passes a 2,000-year-old Buddhist monastery and reclining Buddha before reaching a rocky summit that requires a short but exhilarating scramble. At sunrise, the view of Sigiriya emerging from morning mist is considered one of the most magical sights in all of Sri Lanka.",
      mainImage: 'https://images.squarespace-cdn.com/content/v1/5a4188e76f4ca304bb0e99ab/1556269117659-0WTDO1QS6OLLB8YF586R/sigiriya-edit-2.jpg',
      images: [
        'https://images.squarespace-cdn.com/content/v1/5a4188e76f4ca304bb0e99ab/1556269117659-0WTDO1QS6OLLB8YF586R/sigiriya-edit-2.jpg',
        'https://nexttravelsrilanka.com/wp-content/uploads/2023/02/Pidurangala-Rock.jpg',
        'https://www.thecoastalcampaign.com/wp-content/uploads/2020/01/Pidurangala-Hike-1040x675.jpg',
        'https://srilankaexplorers.com/wp-content/uploads/2024/05/The_Common_Wanderer_Pidurangala_-5.jpg'
      ],
      location: 'Sigiriya, Matale District',
      region: 'Cultural Triangle',
      type: 'Ancient Rock & Scenic Viewpoint',
      bestTimeToVisit: 'Jan – Apr (sunrise recommended)',
      rating: 4.8,
      reviewCount: 1456,
      tickets: [
        {
          id: 1,
          type: 'Standard Hike Entry',
          price: 1000,
          currency: 'LKR',
          description: 'Access to the Pidurangala trail, ancient monastery, and rock summit',
          includes: ['Trail access', 'Ancient monastery visit', 'Reclining Buddha', 'Summit panorama'],
          duration: '2-3 hours',
          features: ['Self-guided', 'Marked trail', 'Summit viewpoint'],
          popular: true
        },
        {
          id: 2,
          type: 'Sunrise Guided Trek',
          price: 3500,
          currency: 'LKR',
          description: 'Pre-dawn guided hike timed perfectly for sunrise at the summit',
          includes: ['Expert guide', 'Head torches', 'Hot breakfast after hike', 'Transport to trailhead', 'Sigiriya view at dawn'],
          duration: '4 hours',
          features: ['Small group max 6', 'Photography guidance', 'Safety briefing', 'Cultural insights']
        }
      ],
      highlights: [
        { title: 'The Best View of Sigiriya', desc: 'From the summit you see Sigiriya Lion Rock in its entirety — a composition no photographer standing on Sigiriya itself can achieve.' },
        { title: 'Ancient Rock Cave Monastery', desc: 'Halfway up, a 2,000-year-old cave monastery carved into the rock shelters ancient inscriptions and a giant reclining Buddha.' },
        { title: 'Sunrise Over the Jungle', desc: 'Dawn from the summit is transformative — Sigiriya emerges from layers of morning mist while the forest below glows in first light.' },
        { title: 'Summit Rock Scramble', desc: 'The final section requires climbing over large granite boulders — safe but thrilling, and a memorable physical achievement.' },
        { title: 'Far Fewer Crowds', desc: 'While Sigiriya draws thousands daily, Pidurangala remains refreshingly uncrowded — a more intimate, authentic experience.' },
        { title: 'Diverse Forest Trail', desc: 'The trail passes through tropical dry forest alive with hornbills, eagles, monkeys, and colourful butterflies.' }
      ],
      tips: [
        { title: 'Go at Sunrise', desc: 'Aim to reach the summit by 6:15 AM. Begin the hike in darkness at 5:30 AM — bring a torch and watch the world ignite from above.' },
        { title: 'Wear Dark Colours', desc: 'Mosquitoes and ants are present on the trail. Long sleeves, long trousers, and insect repellent are strongly recommended.' },
        { title: 'Respect the Monastery', desc: 'The cave monastery is an active religious site. Remove shoes before entering and dress modestly.' },
        { title: 'Combine with Sigiriya', desc: 'Climb Pidurangala at sunrise, then visit Sigiriya Lion Rock in the morning when it is coolest — a perfect Cultural Triangle day.' }
      ],
      practicalInfo: [
        { icon: '⏰', title: 'Sunrise Start', value: 'Begin hike at 5:30 AM', subtext: 'Summit in time for 6:15 AM sunrise' },
        { icon: '🚌', title: 'Getting There', value: '2 km from Sigiriya village', subtext: 'Tuk-tuk from Sigiriya town' },
        { icon: '👟', title: 'Footwear', value: 'Sturdy grip shoes', subtext: 'Flip-flops dangerous on summit boulders' }
      ],
      quickFacts: [
        { icon: '⛰️', label: 'Height', value: '360 m' },
        { icon: '⏱️', label: 'Hike Up', value: '45 minutes' },
        { icon: '📅', label: 'History', value: '2,000 years' },
        { icon: '🌅', label: 'Best Time', value: 'Sunrise' },
        { icon: '💪', label: 'Difficulty', value: 'Moderate' }
      ]
    },

    'moon-plains': {
      name: 'Moon Plains',
      subtitle: 'The Roof of Sri Lanka',
      description: "Perched at over 2,000 metres above sea level near Nuwara Eliya, Moon Plains is one of Sri Lanka's most hauntingly beautiful high-altitude grasslands. Sweeping rolling meadows, dramatic cliffs, and cloud-draped horizons give this remote plateau an otherworldly, lunar quality — hence the name. On clear days the view stretches to the coast, and the resident herd of wild sambar deer roam freely across the misty plain.",
      mainImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1uugzbPBknRQPnsnKawBRnm4BNgwdU2pJFQ&s',
      images: [
        'https://www.travelmapsrilanka.com/destinations/destinationimages/moon-plains-sri-lanka.webp',
        'https://www.shutterstock.com/image-photo/moon-plains-nuwara-eliya-sri-260nw-2572726413.jpg',
        'https://i0.wp.com/amazinglanka.com/wp/wp-content/uploads/2015/05/1896959_10202473822501505_1588600397_n.jpg?ssl=1',
        'https://windcastle.lk/wp-content/uploads/2021/10/Moon-Plains-2.jpg'
      ],
      location: 'Nuwara Eliya District, Central Province',
      region: 'Hill Country',
      type: 'High-Altitude Grassland',
      bestTimeToVisit: 'Dec – Mar (clearest skies)',
      rating: 4.7,
      reviewCount: 743,
      tickets: [
        {
          id: 1,
          type: 'Nature Walk Entry',
          price: 500,
          currency: 'LKR',
          description: 'Self-guided access across the Moon Plains grassland plateau',
          includes: ['Grassland access', 'Cliff viewpoints', 'Wildlife spotting', 'Sunrise/sunset viewing'],
          duration: 'Flexible',
          features: ['Open access', 'Wild sambar deer', 'Photography spots', 'Cloud walking experience'],
          popular: true
        },
        {
          id: 2,
          type: 'Guided Sunrise Experience',
          price: 3000,
          currency: 'LKR',
          description: 'Pre-dawn drive and guided sunrise walk across the moonlit plains',
          includes: ['4WD vehicle to plateau', 'Expert nature guide', 'Hot tea & snacks', 'Wildlife spotting', 'Photography guidance'],
          duration: '3 hours',
          features: ['Small group max 6', 'Warm clothing advised', 'Drone photography permitted', 'Unique cloud inversion views']
        }
      ],
      highlights: [
        { title: 'Wild Sambar Deer Herd', desc: 'A large herd of wild sambar deer roam the plains freely — close encounters are common and completely safe.' },
        { title: 'Cloud Inversion Phenomenon', desc: 'On certain mornings, the plains rise above a sea of clouds — you are literally walking on top of the clouds while the valleys below are hidden.' },
        { title: 'Dramatic Cliff Edge', desc: "The northern edge of Moon Plains drops away sharply — peer over the cliff edge for a vertiginous view down to the valleys 1,000 metres below." },
        { title: 'Coastal Views on Clear Days', desc: 'On exceptionally clear days, the Indian Ocean is visible as a silver strip on the distant horizon — a view spanning half of Sri Lanka.' },
        { title: 'Untouched Grassland', desc: 'Unlike Horton Plains, Moon Plains remains relatively undeveloped — raw, windswept, and magnificent in wild simplicity.' },
        { title: 'Night Sky Stargazing', desc: 'At over 2,000 m with minimal light pollution, the night sky above Moon Plains is extraordinary — the Milky Way is clearly visible.' }
      ],
      tips: [
        { title: 'Dress Very Warmly', desc: 'Temperatures at the plateau can drop to 5-8°C at dawn. Bring thermal layers, a windproof jacket, gloves, and a hat.' },
        { title: '4WD Vehicle Essential', desc: 'The track to Moon Plains is rough and steep. A 4WD vehicle is essential — standard cars cannot manage the approach road.' },
        { title: "Don't Feed the Deer", desc: 'The sambar deer are wild and healthy on their natural diet. Feeding disrupts their behaviour and can make them dependent on humans.' },
        { title: 'Visit Early or Late', desc: 'Midday sees the strongest winds and frequent cloud cover. Dawn and dusk offer the most magical light and best wildlife activity.' }
      ],
      practicalInfo: [
        { icon: '⏰', title: 'Best Hours', value: 'Dawn or Dusk', subtext: 'Access possible any daylight hour' },
        { icon: '🚗', title: 'Getting There', value: '12 km from Nuwara Eliya', subtext: '4WD vehicle required for final 3 km' },
        { icon: '🌡️', title: 'Temperature', value: '5–15°C on plateau', subtext: 'Much colder than valley towns — dress warmly' }
      ],
      quickFacts: [
        { icon: '⛰️', label: 'Elevation', value: '2,000+ m' },
        { icon: '🦌', label: 'Wildlife', value: 'Wild Sambar Deer' },
        { icon: '🌫️', label: 'Climate', value: 'Cool & Misty' },
        { icon: '📍', label: 'Distance', value: '12 km from NE' },
        { icon: '⏱️', label: 'Visit Time', value: '2-3 Hours' }
      ]
    },

    'colombo-museum': {
      name: 'Colombo National Museum',
      subtitle: "Keeper of Ceylon's Heritage",
      description: "Founded in 1877 by British Governor Sir William Henry Gregory, the Colombo National Museum is Sri Lanka's largest and most important museum. Housed in a magnificent white neo-classical building in Viharamahadevi Park, its 24 galleries chronicle 2,500 years of Sinhalese civilisation — from prehistoric artefacts and ancient regalia to colonial silver and contemporary art.",
      mainImage: 'https://granbellhotel.lk/wp-content/uploads/2025/04/Colombo-National-Museum-1200x630-1.jpg',
      images: [
        'https://granbellhotel.lk/wp-content/uploads/2025/04/Colombo-National-Museum-1200x630-1.jpg',
        'https://nexttravelsrilanka.com/wp-content/uploads/2023/02/Colombo-National-Museum-1.jpg',
        'https://sonofthemorninglight.wordpress.com/wp-content/uploads/2021/06/img_0067e2.jpg?w=5085',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkrzNaFPCESjuY8OYwEPu3MyIZJmGsWt3-YQ&s'
      ],
      location: 'Sir Marcus Fernando Mawatha, Colombo 07',
      region: 'Western Province',
      type: 'National Museum',
      bestTimeToVisit: 'Year-round (weekday mornings quietest)',
      rating: 4.4,
      reviewCount: 2103,
      tickets: [
        {
          id: 1,
          type: 'General Admission',
          price: 2000,
          currency: 'LKR',
          description: 'Access to all 24 permanent galleries in the main museum building',
          includes: ['All 24 galleries', 'Natural history wing', 'Ancient regalia collection', 'Colonial silver gallery'],
          duration: '2-3 hours',
          features: ['Audio guide available', 'Photography permitted', 'Air-conditioned throughout'],
          popular: true
        },
        {
          id: 2,
          type: 'Guided Heritage Tour',
          price: 4500,
          currency: 'LKR',
          description: "Expert-guided tour of the museum's most significant collections",
          includes: ['Certified heritage guide', 'All galleries', 'Kandyan kingdom focus', 'Colonial history tour', 'Refreshments'],
          duration: '4 hours',
          features: ['Small group max 8', 'Deep cultural context', 'Q&A with guide', 'Exclusive back-gallery access']
        }
      ],
      highlights: [
        { title: 'Kandyan Kingdom Regalia', desc: 'The throne of the last Kandyan king along with royal jewels, swords, and ceremonial objects are centrepieces of the collection.' },
        { title: 'The Sunstone (Sandakada Pahana)', desc: 'Exquisite moonstones and guard stones from ancient Sri Lankan temples showcase the extraordinary skill of medieval Sinhalese stonemasons.' },
        { title: 'Natural History Wing', desc: "A remarkable collection of Sri Lanka's endemic fauna including the skeleton of a blue whale." },
        { title: 'Dutch & British Colonial Gallery', desc: 'An intimate portrait of 500 years of colonial rule through maps, silverware, portraits, and furniture.' },
        { title: 'Pre-Historic Sri Lanka', desc: 'Stone age tools, early burial urns, and Bronze Age artefacts trace human habitation of the island back over 125,000 years.' },
        { title: 'The Architecture Itself', desc: 'The 1877 neo-classical white building set in tropical gardens is a heritage monument worth seeing on its own merit.' }
      ],
      tips: [
        { title: 'Visit on a Weekday', desc: 'Weekends can be crowded with school groups. Tuesday to Thursday mornings are quietest.' },
        { title: 'Allow Plenty of Time', desc: 'With 24 galleries and thousands of artefacts, budget a full morning minimum.' },
        { title: 'Hire the Audio Guide', desc: "The museum's audio guide dramatically improves understanding of the artefacts — pick it up at the entrance desk." },
        { title: 'Combine with Viharamahadevi Park', desc: "Finish your visit with a relaxed stroll through Colombo's most beautiful park next door." }
      ],
      practicalInfo: [
        { icon: '⏰', title: 'Opening Hours', value: 'Sat–Thu: 9:00 AM – 6:00 PM', subtext: 'Closed Fridays and public holidays' },
        { icon: '🚌', title: 'Getting There', value: 'Colombo 07 (Cinnamon Gardens)', subtext: '5 min from Colombo 3 by tuk-tuk' },
        { icon: '📷', title: 'Photography', value: 'Permitted (most galleries)', subtext: 'Flash photography prohibited' }
      ],
      quickFacts: [
        { icon: '📅', label: 'Founded', value: '1877' },
        { icon: '🏛️', label: 'Galleries', value: '24' },
        { icon: '🦋', label: 'Style', value: 'Neo-Classical' },
        { icon: '🎭', label: 'Collection', value: '100,000+ items' },
        { icon: '⏱️', label: 'Visit Time', value: '2-4 Hours' }
      ]
    },

    'hakgala-botanical-garden': {
      name: 'Hakgala Botanical Garden',
      subtitle: 'Garden in the Clouds',
      description: "Established in 1861 at 1,745 metres above sea level on the slopes of Hakgala Peak near Nuwara Eliya, Hakgala Botanical Garden is one of the finest high-altitude botanical gardens in Asia. Originally created as a cinchona plantation for quinine production, today it spans 27 hectares featuring rose collections, ferns, orchids, medicinal plants, and giant conifers — all framed by misty mountain views and frequented by playful purple-faced langur monkeys.",
      mainImage: 'https://www.teardrop-hotels.com/goatfell/wp-content/uploads/sites/5/2024/07/Hakgala-Botanical-Gardens-1200x630-1.jpg',
      images: [
        'https://www.teardrop-hotels.com/goatfell/wp-content/uploads/sites/5/2024/07/Hakgala-Botanical-Gardens-1200x630-1.jpg',
        'https://www.lovesrilanka.org/wp-content/uploads/2020/04/Hakgala-Botanical-Garden-1920.jpg',
        'https://images.pexels.com/photos/31318019/pexels-photo-31318019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjC4TTDIIApCg8W1E46kAufLPL8tGZyAumaRsW1FzvDVfM1ANxIl1NpHBZ2BBAmaYhzeL0cPlnxZFycZrlvh5AcRpzPJLhGSpQ4cgWyBaWXCzA0vrDP4ccMwrYHh0BK16gjybfePeXSlZwh/s1600-rw/Botanical+Garden%252C+Hakgala+-+Lankapradeepa.JPG'
      ],
      location: 'Hakgala, Nuwara Eliya District',
      region: 'Hill Country',
      type: 'Botanical Garden',
      bestTimeToVisit: 'Apr – Jun & Sep – Nov (rose season)',
      rating: 4.5,
      reviewCount: 1287,
      tickets: [
        {
          id: 1,
          type: 'Garden Entry',
          price: 1500,
          currency: 'LKR',
          description: 'Full access to all 27 hectares of Hakgala Botanical Garden',
          includes: ['All garden sections', 'Rose garden', 'Fern house', 'Orchid collection', 'Medicinal plant trail'],
          duration: '2-3 hours',
          features: ['Guide map provided', 'Photography permitted', 'Monkey spotting', 'Mountain views'],
          popular: true
        },
        {
          id: 2,
          type: 'Botanist-Guided Tour',
          price: 3500,
          currency: 'LKR',
          description: 'Expert-led tour with a trained botanist focusing on endemic and medicinal plants',
          includes: ['Certified botanist guide', 'All garden access', 'Endemic species focus', 'Medicinal plant workshop', 'Refreshments'],
          duration: '3.5 hours',
          features: ['Small group max 6', 'Plant identification', 'Photography guidance', 'Detailed species notes']
        }
      ],
      highlights: [
        { title: 'The Rose Garden', desc: 'Over 500 varieties of roses in full bloom — a breathtaking display particularly beautiful in the cool morning mist of the hill country.' },
        { title: 'Purple-Faced Langurs', desc: "Troops of the endangered purple-faced langur monkey live in the garden's trees — they are curious, gentle, and a delight to photograph." },
        { title: 'Giant Japanese Cedar Walk', desc: 'An avenue of towering Japanese cedar trees planted over 150 years ago creates a cathedral-like canopy of extraordinary grandeur.' },
        { title: 'Orchid House', desc: 'A spectacular collection of Sri Lankan endemic orchids — some species found nowhere else on earth.' },
        { title: 'Hakgala Rock Backdrop', desc: 'The sheer granite face of Hakgala Peak towers dramatically behind the gardens — a constant, magnificent backdrop to every photograph.' },
        { title: 'Medicinal Plant Collection', desc: 'A dedicated section documents over 200 traditional Ayurvedic medicinal plants used in Sri Lankan medicine for 2,000+ years.' }
      ],
      tips: [
        { title: 'Visit in Rose Season', desc: 'April-June and September-November see the rose garden at peak bloom. Outside these periods many varieties are still flowering.' },
        { title: 'Arrive Early', desc: 'Morning mist and dew on the flowers creates magical photography conditions. The monkeys are also most active before 10 AM.' },
        { title: 'Warm Jacket Needed', desc: 'At 1,745 m, Hakgala is significantly colder than Nuwara Eliya town. Bring a light jacket even on sunny days.' },
        { title: "Don't Feed the Monkeys", desc: 'The langurs are wild and habituated to humans — observe and photograph them but do not offer food.' }
      ],
      practicalInfo: [
        { icon: '⏰', title: 'Opening Hours', value: '7:30 AM – 5:30 PM', subtext: 'Open daily including public holidays' },
        { icon: '🚌', title: 'Getting There', value: '10 km from Nuwara Eliya', subtext: 'Bus or tuk-tuk from Nuwara Eliya town' },
        { icon: '🌸', title: 'Rose Season', value: 'Apr–Jun & Sep–Nov', subtext: 'Garden beautiful year-round' }
      ],
      quickFacts: [
        { icon: '📅', label: 'Established', value: '1861' },
        { icon: '📏', label: 'Area', value: '27 hectares' },
        { icon: '⛰️', label: 'Elevation', value: '1,745 m' },
        { icon: '🌹', label: 'Rose Varieties', value: '500+' },
        { icon: '⏱️', label: 'Visit Time', value: '2-3 Hours' }
      ]
    }
  };

  const landmark = landmarksData[landmarkName];

  if (!landmark) {
    return (
      <div className="landmark-page">
        <Navbar />
        <div className="not-found">
          <h2>Landmark not found</h2>
          <p>We couldn't find information for this landmark.</p>
        </div>
      </div>
    );
  }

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
        from: `/landmark/${landmarkName}`,
        message: "Please sign in to book tickets.",
      },
      replace: true,
    });
    return;
  }

  // if logged in -> go booking
  navigate("/booking", {
    state: {
      place: landmark.name,
      placeType: "landmark",
      placeSlug: landmarkName,
      ticketType: selectedTicket.type,
      ticketId: selectedTicket.id,
      price: selectedTicket.price,
      currency: selectedTicket.currency,
      quantity,
      total: calculateTotal(),
      image: landmark.images?.[0] || landmark.mainImage,
      duration: selectedTicket.duration,
    },
  });
};

  return (
    <div className="landmark-page">
      <Navbar />

      {/* Hero Section */}
      <section className="landmark-hero">
        <div className="hero-background">
          <img src={landmark.images[activeImage]} alt={landmark.name} className="hero-image" />
          <div className="image-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-breadcrumb">
            <a href="/">Home</a>
            <span className="breadcrumb-icon">›</span>
            <a href="/landmarks">Landmarks</a>
            <span className="breadcrumb-icon">›</span>
            <span className="current">{landmark.name}</span>
          </div>
          <div className="hero-type-badge">{landmark.type}</div>
          <h1 className="hero-title">{landmark.name}</h1>
          <p className="hero-subtitle">{landmark.subtitle}</p>
          <div className="hero-meta">
            <div className="meta-item"><span className="meta-icon">📍</span><span>{landmark.location}</span></div>
            <div className="meta-item"><span className="meta-icon">⭐</span><span>{landmark.rating} ({landmark.reviewCount.toLocaleString()} reviews)</span></div>
            <div className="meta-item"><span className="meta-icon">🗓️</span><span>Best: {landmark.bestTimeToVisit}</span></div>
          </div>
          <p className="hero-description">{landmark.description}</p>
        </div>
      </section>

      <div className="landmark-container">
        <main className="landmark-main">

          {/* Gallery */}
          <section className="gallery-section">
            <div className="section-header">
              <h2>Gallery</h2>
              <p>Explore {landmark.name} through photos</p>
            </div>
            <div className="main-gallery">
              <div className="featured-image">
                <img src={landmark.images[activeImage]} alt={landmark.name} />
              </div>
              <div className="thumbnail-grid">
                {landmark.images.map((img, idx) => (
                  <div key={idx} className={`thumbnail-item ${activeImage === idx ? 'active' : ''}`} onClick={() => setActiveImage(idx)}>
                    <img src={img} alt={`${landmark.name} ${idx + 1}`} />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Highlights */}
          <section className="highlights-section">
            <div className="section-header">
              <h2>Why Visit {landmark.name}</h2>
              <p>Key features and attractions that make this landmark unmissable</p>
            </div>
            <div className="highlights-grid">
              {landmark.highlights.map((highlight, index) => (
                <div key={index} className="highlight-item">
                  <span className="highlight-number">0{index + 1}</span>
                  <div className="highlight-content">
                    <h4>{highlight.title}</h4>
                    <p>{highlight.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Tips */}
          <section className="tips-section">
            <div className="section-header">
              <h2>Visitor Tips</h2>
              <p>Essential advice for making the most of your visit</p>
            </div>
            <div className="tips-grid">
              {landmark.tips.map((tip, index) => (
                <div key={index} className="tip-card">
                  <div className="tip-header">
                    <div className="tip-number">{index + 1}</div>
                    <div className="tip-content">
                      <h4>{tip.title}</h4>
                      <p>{tip.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Info */}
          <section className="practical-section">
            <div className="section-header">
              <h2>Practical Information</h2>
              <p>Everything you need to plan your visit</p>
            </div>
            <div className="info-cards">
              {landmark.practicalInfo.map((info, index) => (
                <div key={index} className="info-card">
                  <div className="info-icon">{info.icon}</div>
                  <div className="info-content">
                    <h4>{info.title}</h4>
                    <p>{info.value}</p>
                    <span className="info-subtext">{info.subtext}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </main>

        {/* Booking Sidebar */}
        <aside className="booking-sidebar">
          <div className="sidebar-sticky">
            <div className="booking-header">
              <span className="header-icon">🎫</span>
              <h2>Book Your Visit</h2>
            </div>

            <div className="ticket-selection">
              {landmark.tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className={`ticket-option ${selectedTicket?.id === ticket.id ? 'selected' : ''} ${ticket.popular ? 'popular' : ''}`}
                  onClick={() => handleBookNow(ticket)}
                >
                  {ticket.popular && <div className="popular-badge">Most Popular</div>}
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
                    <div className="detail-item"><span className="detail-icon">⏰</span><span>{ticket.duration}</span></div>
                  </div>
                  <div className="inclusions">
                    <h4>What's Included:</h4>
                    <ul>
                      {ticket.includes.map((item, idx) => (
                        <li key={idx}><span className="check-icon">✓</span>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    className={`select-btn ${selectedTicket?.id === ticket.id ? 'selected' : ''}`}
                    onClick={(e) => { e.stopPropagation(); handleBookNow(ticket); }}
                  >
                    {selectedTicket?.id === ticket.id ? '✓ Selected' : 'Select Package'}
                  </button>
                </div>
              ))}
            </div>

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
                    <button className="quantity-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1}>−</button>
                    <span className="quantity-display">{quantity}</span>
                    <button className="quantity-btn" onClick={() => setQuantity(quantity + 1)}>+</button>
                  </div>
                </div>
                <div className="price-summary">
                  <div className="price-line"><span>Subtotal</span><span>{selectedTicket.currency} {(selectedTicket.price * quantity).toLocaleString()}</span></div>
                  <div className="price-line total"><span>Total Amount</span><span>{selectedTicket.currency} {calculateTotal().toLocaleString()}</span></div>
                </div>
                <button className="book-btn" onClick={handleBooking}>Proceed to Secure Checkout</button>
                <div className="booking-benefits">
                  <div className="benefit"><span className="benefit-icon">✓</span><span>Instant confirmation</span></div>
                  <div className="benefit"><span className="benefit-icon">✓</span><span>Mobile ticket available</span></div>
                  <div className="benefit"><span className="benefit-icon">✓</span><span>Free cancellation (24h)</span></div>
                </div>
              </div>
            )}

            <div className="quick-facts">
              <h3>At a Glance</h3>
              <div className="facts-grid">
                {landmark.quickFacts.map((fact, index) => (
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

      <footer className="landmark-footer">
        <div className="footer-content">
          <div className="footer-section"><h4>TripCeylon</h4><p>Premium Sri Lankan travel experiences since 2015</p></div>
          <div className="footer-section"><h4>Need Assistance?</h4><p>support@tripceylon.lk</p><p>+94 11 234 5678</p></div>
          <div className="footer-section"><h4>Operating Hours</h4><p>24/7 Support</p><p>Local Time: GMT+5:30</p></div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 TripCeylon. All rights reserved. | Premium Travel Services</p>
        </div>
      </footer>
    </div>
  );
};

export default LandmarkPage;