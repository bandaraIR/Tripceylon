import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import DestinationPage from './pages/DestinationPage';
import LandmarkPage from './pages/Landmarkpage';
import SignIn from './pages/Signin';
import SignUp from './pages/Signup';
import Booking from './pages/BookingPage';
import MyBookings from './pages/MyBookings';
import AdminRoute from './components/AdminRoute';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/pages/AdminDashboard';
import AddHotel from "./admin/pages/AddHotel";
import Hotels from "./pages/Hotels";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/destination/:destinationName" element={<DestinationPage />} />
          <Route path="/landmark/:landmarkName" element={<LandmarkPage />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/hotels" element={<Hotels />} />
          
          {/* 403 Page */}
          <Route path="/403" element={<div>403 - Forbidden</div>} />

          {/* Admin Protected Routes */}
          <Route element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/hotels/add" element={<AddHotel />} />
              
            </Route>
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;