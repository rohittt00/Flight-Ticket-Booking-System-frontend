import AdminContactMessages from "./pages/AdminContact";

import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookTicket from "./pages/BookTicket";
import BookingSummary from "./pages/BookingSummary";
import Payment from "./pages/Payment";
import Ticket from "./pages/Ticket";
import MyBookings from "./pages/MyBookings";
import AdminAddFlight from "./pages/AdminAddFlight";
import AdminAllFlights from "./pages/AdminAllFlights";
import AdminBookingHistory from "./pages/AdminBookingHistory";
import FlightSchedule from "./pages/FlightSchedule";
import Hotels from "./pages/Hotels";
import HotelBooking from "./pages/HotelBooking";
import HotelTicket from "./pages/HotelTicket";
import HotelBookingHistory from "./pages/HotelBookingHistory";
import AdminHotelBookings from "./pages/AdminHotelBookings";
import ContactUs from "./pages/ContactUs";





import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import SeatSelection from "./pages/SeatSelection";

function App() {
  const location = useLocation();

  // 🔥 Admin pages detect
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {/* ✅ USER NAVBAR sirf non-admin pages pe */}
      {!isAdminPage && <Navbar />}

      <Routes>
        {/* USER / PUBLIC PAGES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
       

        <Route path="/select-seat/:scheduleId" element={<SeatSelection />} />
    

        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotel/book/:hotelId" element={<HotelBooking />} />
        <Route path="/hotel/ticket/:bookingId" element={<HotelTicket />} />
        <Route path="/my-hotel-bookings" element={<HotelBookingHistory />} />
        
 
       <Route path="/contact-us" element={<ContactUs />} />

      
        <Route path="/book/:scheduleId" element={<BookTicket />} />
        <Route path="/summary/:bookingId" element={<BookingSummary />} />
        <Route path="/payment/:bookingId" element={<Payment />} />
        <Route path="/ticket/:bookingId" element={<Ticket />} />
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/schedule" element={<FlightSchedule />} />

        {/* ADMIN PAGES */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
  path="/admin/contact"
  element={
    <AdminRoute>
      <AdminContactMessages />
    </AdminRoute>
  }
/>

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

  <Route path="/admin/add-flight"element={
            <AdminRoute>
            <AdminAddFlight />
            </AdminRoute>}/>     
 
  <Route path="/admin/flights" element={
            <AdminRoute>
            <AdminAllFlights />
            </AdminRoute>}/>


   <Route path="/admin/bookings"element={
            <AdminRoute>
               <AdminBookingHistory />
             </AdminRoute>}/>         
   

  <Route path="/admin/hotel-bookings" element={
    <AdminRoute>
      <AdminHotelBookings />
    </AdminRoute>}/>


      </Routes>
    </>
  );
}

export default App;
