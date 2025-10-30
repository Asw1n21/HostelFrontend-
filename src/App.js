import React from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
    useLocation
} from 'react-router-dom';

import Landing from './Pages/landing';
import Login from './components/Login';
import AdminDashboard from './components/admin/AdminDashboard';
import RegisterAdmin from './components/admin/RegisterAdmin';
import DashboardHome from './components/admin/DashboardHome';
import Complaints from './components/admin/Complaints';
import FeePayments from './components/admin/FeePayments';
import VisitorLogs from './components/admin/VisitorLogs';
import RoomManagement from './components/admin/RoomManagement';
import RegisterStaff from './components/admin/RegisterStaff';
import StaffDashboard from './components/StaffDashboard';
import StudentDashboard from './components/StudentDashboard';
import FeeRequestPage from './components/FeeRequestPage';
import Navbar from './Pages/Navbar';
import Footer from './Pages/Footer';
import DashboardSection from './components/DashboardSection';
import MarkAttendance from './components/MarkAttendance';

function AppWrapper() {
    const location = useLocation();

    // Hide Navbar & Footer on admin, staff, and student dashboards
    const hideLayout = [
        '/admin',
        '/staff',
        '/student'
    ].some(prefix => location.pathname.startsWith(prefix));

    return (
        <>
            {!hideLayout && <Navbar />}
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register-admin" element={<RegisterAdmin />} />
                <Route path="/student/mark-attendance" element={<MarkAttendance />} /> {/* No role-based restriction */}
                <Route path="/staff/mark-attendance" element={<MarkAttendance />} /> {/* No role-based restriction */}

                {/* Admin Routes */}
                <Route path="/admin/dashboard" element={<AdminDashboard />}>
                    <Route index element={<DashboardHome />} />
                    <Route path="complaints" element={<Complaints />} />
                    <Route path="fee-payments" element={<FeePayments />} />
                    <Route path="visitor-logs" element={<VisitorLogs />} />
                    <Route path="rooms" element={<RoomManagement />} />
                    <Route path="register" element={<RegisterStaff />} />
                    <Route path="home" element={<DashboardSection />} />
                </Route>

                {/* Student Routes */}
                <Route path="/student/dashboard" element={<StudentDashboard />} />
                <Route path="/student/fee-request" element={<FeeRequestPage />} />

                {/* Staff Routes */}
                <Route path="/staff/dashboard" element={<StaffDashboard />} />

                {/* Fallback Routes */}
                <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            {!hideLayout && <Footer />}
        </>
    );
}

function App() {
    return (
        <Router>
            <AppWrapper />
        </Router>
    );
}

export default App;
