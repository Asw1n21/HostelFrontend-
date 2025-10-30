// src/components/DashboardSection.js
import React from 'react';

const DashboardSection = ({ user, currentSection }) => {
    if (currentSection !== 'dashboard') return null;

    return (
        <div className="bg-white shadow-xl rounded-lg p-8 mb-8 space-y-8">
            {/* Welcome Section */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-3xl font-semibold text-gray-800">Welcome, {user.username}!</h3>
                    <p className="text-lg text-gray-600 mt-2">This is your personal dashboard for all things hostel-related.</p>
                </div>
                <div>
                    <i className="fas fa-user-circle text-gray-500 text-6xl"></i>
                </div>
            </div>

            {/* Cards Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Hostel Info Card */}
                <div className="bg-gray-50 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:scale-105">
                    <div className="flex items-center space-x-4">
                        <i className="fas fa-building text-blue-600 text-3xl"></i>
                        <h4 className="text-xl font-semibold text-gray-700">Hostel Info</h4>
                    </div>
                    <div className="mt-4 text-gray-600">
                        <p><strong>Hostel Name:</strong> Kumari Girls Hostel</p>
                        <p><strong>Address:</strong> Sector 15, XYZ Campus</p>
                        <p><strong>Warden:</strong> Mrs. S. Sharma</p>
                    </div>
                </div>

                {/* Hostel Rules Card */}
                <div className="bg-yellow-50 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:scale-105">
                    <div className="flex items-center space-x-4">
                        <i className="fas fa-gavel text-yellow-600 text-3xl"></i>
                        <h4 className="text-xl font-semibold text-gray-700">Hostel Rules</h4>
                    </div>
                    <ul className="mt-4 text-gray-600 space-y-2">
                        <li><i className="fas fa-check-circle text-green-500"></i> No loud music after 10 PM</li>
                        <li><i className="fas fa-check-circle text-green-500"></i> Visitors allowed until 6 PM</li>
                        <li><i className="fas fa-check-circle text-green-500"></i> Weekly cleaning schedule for rooms</li>
                    </ul>
                </div>

                {/* Common Facilities Card */}
                <div className="bg-green-50 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:scale-105">
                    <div className="flex items-center space-x-4">
                        <i className="fas fa-cogs text-green-600 text-3xl"></i>
                        <h4 className="text-xl font-semibold text-gray-700">Common Facilities</h4>
                    </div>
                    <ul className="mt-4 text-gray-600 space-y-2">
                        <li><i className="fas fa-wifi text-blue-500"></i> Wi-Fi Access in all rooms and common areas</li>
                        <li><i className="fas fa-shield-alt text-red-500"></i> 24/7 Security and CCTV surveillance</li>
                        <li><i className="fas fa-tv text-purple-500"></i> Common Room with TV & Board Games</li>
                    </ul>
                </div>
            </div>

            {/* Important Dates Section */}
            <div className="bg-blue-50 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:scale-105">
                <div className="flex items-center space-x-4">
                    <i className="fas fa-calendar-alt text-blue-600 text-3xl"></i>
                    <h4 className="text-xl font-semibold text-gray-700">Important Dates</h4>
                </div>
                <ul className="mt-4 text-gray-600 space-y-2">
                    <li><i className="fas fa-calendar-day text-green-500"></i> Hostel Cultural Night - 20th April</li>
                    <li><i className="fas fa-calendar-day text-green-500"></i> Tech Talk: AI in Education - 25th April</li>
                    <li><i className="fas fa-calendar-day text-green-500"></i> End-of-Semester Party - 30th April</li>
                </ul>
            </div>

            {/* Notifications Section */}
            <div className="bg-gray-100 p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:scale-105">
                <div className="flex items-center space-x-4">
                    <i className="fas fa-bell text-yellow-600 text-3xl"></i>
                    <h4 className="text-xl font-semibold text-gray-700">Latest Notifications</h4>
                </div>
                <ul className="mt-4 text-gray-600 space-y-2">
                    <li><i className="fas fa-info-circle text-blue-500"></i> Hostel Wi-Fi will be upgraded on 10th April, expect downtime.</li>
                    <li><i className="fas fa-info-circle text-blue-500"></i> New hostel rules have been implemented; please check the admin's notice.</li>
                    <li><i className="fas fa-info-circle text-blue-500"></i> Registration for the End-of-Semester Party is open until 15th April.</li>
                </ul>
            </div>
        </div>
    );
};

export default DashboardSection;
