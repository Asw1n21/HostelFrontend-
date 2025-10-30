import React from 'react';

const DashboardHome = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Welcome, Admin!</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Info Card 1 - Hostel Overview */}
                <div className="bg-blue-50 p-6 rounded-lg shadow-md">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
                            <i className="fas fa-building text-2xl"></i>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Hostel Overview</p>
                            <p className="text-xl font-semibold text-gray-800">Manage Hostel Facilities</p>
                            <p className="text-sm text-gray-500 mt-1">Monitor overall hostel occupancy and status.</p>
                        </div>
                    </div>
                </div>

                {/* Info Card 2 - Staff Management */}
                <div className="bg-green-50 p-6 rounded-lg shadow-md">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
                            <i className="fas fa-user-tie text-2xl"></i>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Staff Management</p>
                            <p className="text-xl font-semibold text-gray-800">Manage Hostel Staff</p>
                            <p className="text-sm text-gray-500 mt-1">Assign roles, track performance, and manage attendance.</p>
                        </div>
                    </div>
                </div>

                {/* Info Card 3 - Room Availability */}
                <div className="bg-yellow-50 p-6 rounded-lg shadow-md">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-yellow-100 text-yellow-600 mr-4">
                            <i className="fas fa-door-open text-2xl"></i>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">Room Availability</p>
                            <p className="text-xl font-semibold text-gray-800">Track Room Status</p>
                            <p className="text-sm text-gray-500 mt-1">Check room availability and allocate rooms to students.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Welcome Section */}
            <div className="bg-white p-6 rounded-lg shadow-md mt-6">
                <h3 className="text-lg font-medium text-gray-800 mb-4">Welcome to the Girls Hostel Management System!</h3>
                <p className="text-gray-500">
                    As an admin, you can manage hostel facilities, handle student requests, supervise room allocation, and much more. This dashboard is designed to give you a quick and easy overview of your tasks.
                </p>
                <p className="mt-4 text-gray-500">
                    Explore the tools and options available in the sidebar to manage all aspects of hostel administration with ease.
                </p>
            </div>

            {/* Actionable Sections */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                        <h4 className="text-lg font-semibold text-gray-800">Quick Actions</h4>
                        <i className="fas fa-cogs text-gray-400 text-xl"></i>
                    </div>
                    <ul className="mt-4 space-y-3">
                        <li className="flex items-center">
                            <i className="fas fa-plus-circle text-green-500 mr-2"></i>
                            <span className="text-gray-700">Add New Student</span>
                        </li>
                        <li className="flex items-center">
                            <i className="fas fa-user-plus text-blue-500 mr-2"></i>
                            <span className="text-gray-700">Register Staff</span>
                        </li>
                        <li className="flex items-center">
                            <i className="fas fa-exclamation-circle text-red-500 mr-2"></i>
                            <span className="text-gray-700">View Complaints</span>
                        </li>
                    </ul>
                </div>

                {/* Recent Updates Section */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                        <h4 className="text-lg font-semibold text-gray-800">Recent Updates</h4>
                        <i className="fas fa-history text-gray-400 text-xl"></i>
                    </div>
                    <ul className="mt-4 space-y-3">
                        <li className="text-gray-700">Student Room Allocation Completed</li>
                        <li className="text-gray-700">Complaint Resolution Pending</li>
                        <li className="text-gray-700">Staff Role Update in Progress</li>
                    </ul>
                </div>

                {/* Important Links Section */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between">
                        <h4 className="text-lg font-semibold text-gray-800">Important Links</h4>
                        <i className="fas fa-link text-gray-400 text-xl"></i>
                    </div>
                    <ul className="mt-4 space-y-3">
                        <li className="text-blue-500 hover:underline cursor-pointer">Hostel Policies</li>
                        <li className="text-blue-500 hover:underline cursor-pointer">Staff Guidelines</li>
                        <li className="text-blue-500 hover:underline cursor-pointer">Room Management</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
