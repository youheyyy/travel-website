import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';

// Customer pages
import CustomerHomePage from './pages/customer/Home';
import ToursPage from '././pages/customer/Tours';
import PromotionsPage from './pages/customer/Promotions';
import BlogPage from './pages/customer/Blog';
import BlogDetailPage from './pages/customer/BlogDetail';
import TourDetailPage from './pages/customer/TourDetail';
import ProfilePage from './pages/customer/Profile';
import BookingPage from './pages/customer/Booking';
import CheckoutPage from './pages/customer/Checkout';
import BookingConfirmationPage from './pages/customer/BookingConfirmation';
import AboutPage from './pages/customer/About';
import ContactPage from './pages/customer/Contact';
import Login from './pages/Login';

// Admin pages
import { AdminLayout } from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import TourManagement from './pages/admin/TourManagement';
import TourForm from './pages/admin/TourManagement/TourForm';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Noto+Sans:wght@400;500;700&display=swap');
          
          * {
            font-family: 'Plus Jakarta Sans', 'Noto Sans', sans-serif;
          }
          
          h1, h2, h3, h4, h5, h6, .font-display {
            font-family: 'Plus Jakarta Sans', sans-serif;
          }
          
          .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
          }
          
          .bg-primary {
            background-color: #137fec;
          }
          
          .text-primary {
            color: #137fec;
          }
          
          .hover\\:bg-primary-dark:hover {
            background-color: #0b63b8;
          }
          
          .border-primary {
            border-color: #137fec;
          }
          
          .bg-background-light {
            background-color: #f6f7f8;
          }
          
          .bg-background-dark {
            background-color: #101922;
          }
        `}</style>
        <Routes>
          {/* Customer routes */}
          <Route path="/" element={<CustomerHomePage />} />
          <Route path="/home" element={<CustomerHomePage />} />
          <Route path="/tours" element={<ToursPage />} />
          <Route path="/tours/:id" element={<TourDetailPage />} />
          <Route path="/tour-detail/:id" element={<TourDetailPage />} />
          <Route path="/booking/:tourId" element={<BookingPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/booking-confirmation/:bookingCode" element={<BookingConfirmationPage />} />
          <Route path="/promotions" element={<PromotionsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Auth routes */}
          <Route path="/login" element={<Login />} />

          {/* Admin routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="tours" element={<TourManagement />} />
            <Route path="tours/create" element={<TourForm />} />
            <Route path="tours/:id" element={<div className="text-2xl font-bold">Tour Detail (Coming soon)</div>} />
            <Route path="tours/:id/edit" element={<TourForm />} />
            <Route path="bookings" element={<div className="text-2xl font-bold">Quản lý Đặt chỗ (Coming soon)</div>} />
            <Route path="users" element={<div className="text-2xl font-bold">Quản lý Người dùng (Coming soon)</div>} />
            <Route path="promotions" element={<div className="text-2xl font-bold">Quản lý Khuyến mãi (Coming soon)</div>} />
            <Route path="blogs" element={<div className="text-2xl font-bold">Quản lý Blog (Coming soon)</div>} />
            <Route path="settings" element={<div className="text-2xl font-bold">Cài đặt (Coming soon)</div>} />
          </Route>

          {/* Default route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;