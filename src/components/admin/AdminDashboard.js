import React, { useEffect, useState } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const checkAdminAndAuth = async () => {
            try {
                // Check if any admin exists
                const adminCheck = await axios.get('/api/admin/check-admin');

                if (!adminCheck.data.adminExists) {
                    navigate('/register-admin');
                    return;
                }

                // Verify current user
                const storedUser = JSON.parse(localStorage.getItem('user'));
                if (!storedUser || storedUser.role !== 'Admin') {
                    navigate('/');
                    return;
                }

                setUser(storedUser);
            } catch (error) {
                console.error("Error checking authentication:", error);
                navigate('/');
            } finally {
                setLoading(false);
            }
        };

        checkAdminAndAuth();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    const navigateTo = (path) => {
        navigate(`/admin/dashboard/${path}`);
        setMobileMenuOpen(false);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Mobile menu button */}
            <div className="md:hidden fixed top-4 left-4 z-50">
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="text-gray-500 hover:text-gray-600 focus:outline-none"
                >
                    <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
                </button>
            </div>

            {/* Sidebar - Mobile */}
            {mobileMenuOpen && (
                <div className="md:hidden fixed inset-0 z-40">
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setMobileMenuOpen(false)}></div>
                    <div className="relative flex flex-col w-72 max-w-xs h-full bg-white">
                        <div className="flex items-center h-16 px-4 border-b border-gray-200">
                            <div className="flex items-center">
                                <i className="fas fa-hotel text-blue-600 text-2xl mr-2"></i>
                                <span className="text-xl font-semibold text-gray-800">Hostel Manager</span>
                            </div>
                        </div>
                        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
                            {renderNavItems()}
                        </nav>
                    </div>
                </div>
            )}

            {/* Sidebar - Desktop */}
            <div className="hidden md:flex md:flex-shrink-0">
                <div className="flex flex-col w-64 border-r border-gray-200 bg-white">
                    <div className="flex items-center h-16 px-4 border-b border-gray-200">
                        <div className="flex items-center">
                            <i className="fas fa-hotel text-blue-600 text-2xl mr-2"></i>
                            <span className="text-xl font-semibold text-gray-800">Hostel Manager</span>
                        </div>
                    </div>
                    <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
                        {renderNavItems()}
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col flex-1 overflow-hidden">
                {/* Top Navigation */}
                <header className="bg-white shadow-sm">
                    <div className="flex items-center justify-between px-4 py-3 sm:px-6">
                        <div className="flex items-center md:hidden">
                            <span className="text-lg font-semibold text-gray-800">Hostel Manager</span>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <button className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900 focus:outline-none">
                                    <span className="ml-2">{user.fullName || user.username}</span>
                                    <i className="fas fa-chevron-down ml-1 text-xs"></i>
                                </button>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="flex items-center px-3 py-1.5 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-red-600 rounded-lg shadow hover:from-red-600 hover:to-red-700 transition-colors"
                            >
                                <i className="fas fa-sign-out-alt mr-2"></i>
                                Logout
                            </button>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50">
                    <div className="max-w-7xl mx-auto">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <Outlet />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );

    function renderNavItems() {
        const navItems = [
            { path: '', icon: 'fa-tachometer-alt', label: 'Dashboard' },
            { path: 'complaints', icon: 'fa-exclamation-circle', label: 'Complaints' },
            { path: 'fee-payments', icon: 'fa-money-bill-wave', label: 'Fee Payments' },
            { path: 'visitor-logs', icon: 'fa-clipboard-list', label: 'Visitor Logs' },
            { path: 'rooms', icon: 'fa-door-open', label: 'Room Management' },
            { path: 'register', icon: 'fa-user-plus', label: 'Register Users' }
        ];

        return navItems.map((item) => (
            <button
                key={item.path}
                onClick={() => navigateTo(item.path)}
                className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors group"
            >
                <i className={`fas ${item.icon} w-5 text-gray-400 group-hover:text-blue-500 mr-3`}></i>
                {item.label}
            </button>
        ));
    }
};

export default AdminDashboard;