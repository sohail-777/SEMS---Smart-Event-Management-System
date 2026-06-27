import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/user/Dashboard";
import BrowseEvents from "./pages/user/BrowseEvents";
import EventDetails from "./pages/user/EventDetails";
import SeatSelection from "./pages/user/SeatSelection";
import MyBookings from "./pages/user/MyBookings";
import Notifications from "./pages/user/Notifications";
import Feedback from "./pages/user/Feedback";
import Profile from "./pages/user/Profile";

import AdminDashboard from "./pages/admin/AdminDashboard";
import EventManagement from "./pages/admin/EventManagement";
import CreateEvent from "./pages/admin/CreateEvent";
import Registrations from "./pages/admin/Registrations";
import Attendance from "./pages/admin/Attendance";
import UserManagement from "./pages/admin/UserManagement";
import FeedbackManagement from "./pages/admin/FeedbackManagement";
import Analytics from "./pages/admin/Analytics";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/events" element={<BrowseEvents />} />
          <Route path="/events/:id" element={<EventDetails />} />

          {/* User routes */}
          <Route path="/dashboard" element={<ProtectedRoute role="user"><Dashboard /></ProtectedRoute>} />
          <Route path="/events/:id/seats" element={<ProtectedRoute role="user"><SeatSelection /></ProtectedRoute>} />
          <Route path="/my-bookings" element={<ProtectedRoute role="user"><MyBookings /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
          <Route path="/feedback/:bookingId/:eventId" element={<ProtectedRoute role="user"><Feedback /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* Admin routes */}
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/events" element={<ProtectedRoute role="admin"><EventManagement /></ProtectedRoute>} />
          <Route path="/admin/events/new" element={<ProtectedRoute role="admin"><CreateEvent /></ProtectedRoute>} />
          <Route path="/admin/events/:id/edit" element={<ProtectedRoute role="admin"><CreateEvent /></ProtectedRoute>} />
          <Route path="/admin/events/:id/registrations" element={<ProtectedRoute role="admin"><Registrations /></ProtectedRoute>} />
          <Route path="/admin/events/:id/attendance" element={<ProtectedRoute role="admin"><Attendance /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute role="admin"><UserManagement /></ProtectedRoute>} />
          <Route path="/admin/feedback" element={<ProtectedRoute role="admin"><FeedbackManagement /></ProtectedRoute>} />
          <Route path="/admin/analytics" element={<ProtectedRoute role="admin"><Analytics /></ProtectedRoute>} />

          <Route path="*" element={<Landing />} />
        </Routes>
      </main>
    </div>
  );
}
