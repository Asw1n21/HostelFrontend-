import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { QRCodeSVG as QRCode } from 'qrcode.react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { Link } from 'react-router-dom';

const API_BASE = '/api/admin';

const StudentDashboard = () => {
    const [user, setUser] = useState(null);
    const [complaints, setComplaints] = useState([]);
    const [newComplaint, setNewComplaint] = useState({ title: '', description: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [attendanceStatus, setAttendanceStatus] = useState(null);
    const [qrModalOpen, setQrModalOpen] = useState(false);
    const [scanModalOpen, setScanModalOpen] = useState(false);
    const [scanResult, setScanResult] = useState(null);
    const [currentSection, setCurrentSection] = useState('dashboard'); // New state to track the active section (dashboard or overview)
    const scannerRef = useRef(null);
    const navigate = useNavigate();


    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/');
            return;
        }

        try {
            const parsedUser = JSON.parse(storedUser);
            if (parsedUser.role !== 'Student') {
                navigate('/');
                return;
            }
            setUser(parsedUser);
        } catch (error) {
            console.error("Error parsing user:", error);
            navigate('/');
        }
    }, [navigate]);

    useEffect(() => {
        if (user?.userId) {
            fetchComplaints();
            checkAttendanceStatus();
        }
    }, [user]);

    useEffect(() => {
        // Clean up scanner when component unmounts or modal closes
        return () => {
            if (scannerRef.current) {
                scannerRef.current.clear().catch(error => {
                    console.error("Failed to clear html5QrcodeScanner.", error);
                });
            }
        };
    }, []);

    const fetchComplaints = async () => {
        try {
            const response = await axios.get(`${API_BASE}/students/${user.userId}/complaints`);
            setComplaints(response.data);
        } catch (error) {
            setError("Failed to load complaints.");
        }
    };

    const checkAttendanceStatus = async () => {
        try {
            const response = await axios.get(`${API_BASE}/students/${user.userId}/attendance`);
            setAttendanceStatus(response.data.presentToday);
        } catch (error) {
            console.error("Error checking attendance:", error);
        }
    };

    const handleComplaintSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await axios.post(`${API_BASE}/students/${user.userId}/complaints`, {
                title: newComplaint.title,
                description: newComplaint.description
            });
            setNewComplaint({ title: '', description: '' });
            fetchComplaints();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to submit complaint');
        } finally {
            setLoading(false);
        }
    };

    const markAttendance = async () => {
        setLoading(true);
        try {
            await axios.post(`${API_BASE}/students/${user.userId}/attendance`);
            setAttendanceStatus(true);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to mark attendance');
        } finally {
            setLoading(false);
        }
    };

    const verifyAndMarkAttendance = async (scannedData) => {
        if (!user) return;
        
        // Expected QR code format: HOSTEL-ATTENDANCE:{userId}:{username}
        const expectedPrefix = `HOSTEL-ATTENDANCE:${user.userId}:${user.username}`;
        
        if (scannedData === expectedPrefix) {
            await markAttendance();
            setScanResult('Attendance marked successfully!');
        } else {
            setScanResult('Invalid QR code. Please scan your personal attendance QR code.');
        }
    };

    const startScanner = () => {
        setScanResult(null);
        const scanner = new Html5QrcodeScanner(
            "qr-reader",
            {
                qrbox: {
                    width: 250,
                    height: 250
                },
                fps: 5,
                disableFlip: false  // Ensures the camera can flip
            },
            false
        );

        scannerRef.current = scanner;

        const onScanSuccess = (decodedText, decodedResult) => {
            scanner.clear();
            verifyAndMarkAttendance(decodedText);
        };

        const onScanFailure = (error) => {
            console.warn("QR Code scanning failed:", error);
        };

        scanner.render(onScanSuccess, onScanFailure);

        // **Force enable file selection button after rendering**
        setTimeout(() => {
            const fileSelectionButton = document.querySelector("#qr-reader input[type='file']");
            if (fileSelectionButton) {
                fileSelectionButton.style.display = "block";  // Make sure it's visible
            }
        }, 500); // Small delay to ensure the button exists in the DOM
    };


    const stopScanner = () => {
        if (scannerRef.current) {
            scannerRef.current.clear().catch(error => {
                console.error("Failed to clear html5QrcodeScanner.", error);
            });
        }
    };

    const downloadQRCode = () => {
        const svg = document.getElementById("qr-code-svg");
        const serializer = new XMLSerializer();
        const svgStr = serializer.serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        const img = new Image();
        const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            URL.revokeObjectURL(url);

            // Convert to PNG and trigger download
            const pngUrl = canvas.toDataURL("image/png");
            const downloadLink = document.createElement("a");
            downloadLink.href = pngUrl;
            downloadLink.download = `${user.username}_attendance_qr.png`;
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        };

        img.src = url;
    };


    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-lg h-full">
                <div className="p-5 border-b">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center">
                        <i className="fas fa-user-graduate text-blue-600 mr-2"></i>
                        Student Dashboard
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Room: {user.roomNumber}</p>
                </div>

                <nav className="mt-5">
                    <ul className="space-y-4">
                        <li
                            onClick={() => setCurrentSection('dashboard')}
                            className="px-6 py-2 flex items-center text-gray-700 hover:bg-blue-100 cursor-pointer"
                        >
                            <i className="fas fa-tachometer-alt mr-3"></i> Dashboard
                        </li>

                        <li
                            onClick={() => setCurrentSection('complaints')}
                            className="px-6 py-2 flex items-center text-gray-700 hover:bg-blue-100 cursor-pointer"
                        >
                            <i className="fas fa-exclamation-circle mr-3"></i> Complaints
                        </li>

                        <li
                            onClick={() => setQrModalOpen(true)}
                            className="px-6 py-2 flex items-center text-gray-700 hover:bg-blue-100 cursor-pointer"
                        >
                            <i className="fas fa-qrcode mr-3"></i> My QR Code
                        </li>

                        <li className="px-6 py-2">
                            <Link
                                to="/student/fee-request"
                                className="flex items-center text-gray-700 hover:bg-blue-100 w-full"
                            >
                                <i className="fas fa-money-bill-wave mr-3 text-green-600"></i>
                                Request Fee Payment
                            </Link>
                        </li>

                        <li
                            onClick={() => {
                                handleLogout()
                            }}
                            className="px-6 py-2 flex items-center text-red-600 hover:bg-red-100 cursor-pointer"
                        >
                            <i className="fas fa-sign-out-alt mr-3"></i> Logout
                        </li>
                    </ul>
                </nav>
            </aside>


            {/* Main Content */}
            <main className="flex-1 p-6">
                {/* Conditional Rendering for Dashboard */}
                {currentSection === 'dashboard' && (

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

                        <div className="bg-white shadow-lg rounded-lg p-6 mb-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-700 mb-1">
                                        <i className="fas fa-calendar-check mr-2"></i>
                                        Today's Attendance
                                    </h3>
                                    {attendanceStatus === null ? (
                                        <p className="text-gray-500">Loading status...</p>
                                    ) : attendanceStatus ? (
                                        <div className="flex items-center text-green-600">
                                            <i className="fas fa-check-circle mr-2"></i>
                                            <span className="font-medium">Present</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center text-red-600">
                                            <i className="fas fa-times-circle mr-2"></i>
                                            <span className="font-medium">Absent</span>
                                        </div>
                                    )}
                                </div>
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
                )}

                {/* Complaints Summary */}
                {currentSection === 'complaints' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        <div className="bg-white shadow-lg rounded-lg p-6">
                            <h3 className="text-xl font-bold text-gray-700">Total Complaints</h3>
                            <p className="text-3xl font-semibold text-blue-600">{complaints.length}</p>
                        </div>
                        <div className="bg-white shadow-lg rounded-lg p-6">
                            <h3 className="text-xl font-bold text-gray-700">Pending Complaints</h3>
                            <p className="text-3xl font-semibold text-yellow-600">
                                {complaints.filter(c => c.status === 'Pending').length}
                            </p>
                        </div>
                        <div className="bg-white shadow-lg rounded-lg p-6">
                            <h3 className="text-xl font-bold text-gray-700">Resolved Complaints</h3>
                            <p className="text-3xl font-semibold text-green-600">
                                {complaints.filter(c => c.status === 'Resolved').length}
                            </p>
                        </div>
                    </div>
                )}

                {/* Complaint Form */}
                {currentSection === 'complaints' && (
                    <div className="bg-white shadow-lg p-6 rounded-lg mb-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">
                            <i className="fas fa-edit text-blue-600 mr-2"></i> Submit Complaint
                        </h2>
                        {error && (
                            <div className="mb-4 bg-red-50 border-l-4 border-red-500 p-4">
                                <p className="text-sm text-red-700">{error}</p>
                            </div>
                        )}
                        <form onSubmit={handleComplaintSubmit}>
                            <input
                                type="text"
                                placeholder="Title"
                                className="w-full p-3 border border-gray-300 rounded-md mb-3"
                                value={newComplaint.title}
                                onChange={(e) => setNewComplaint({ ...newComplaint, title: e.target.value })}
                                required
                            />
                            <textarea
                                placeholder="Description"
                                className="w-full p-3 border border-gray-300 rounded-md mb-3"
                                value={newComplaint.description}
                                onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
                                required
                            ></textarea>
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin mr-2"></i>
                                        Submitting...
                                    </>
                                ) : (
                                    'Submit Complaint'
                                )}
                            </button>
                        </form>
                    </div>
                )}

                {/* Complaints List */}
                {currentSection === 'complaints' && (
                    <div className="bg-white shadow-lg p-6 rounded-lg">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">
                            <i className="fas fa-list text-blue-600 mr-2"></i> Your Complaints
                        </h2>
                        {complaints.length === 0 ? (
                            <p className="text-gray-500">No complaints submitted yet</p>
                        ) : (
                            <div className="space-y-4">
                                {complaints.map((complaint) => (
                                    <div key={complaint.id} className="border-b border-gray-200 pb-4 last:border-0">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-semibold text-gray-800">{complaint.title}</h3>
                                            <span className={`px-2 py-1 text-xs rounded-full ${complaint.status === 'Resolved' ? 'bg-green-100 text-green-800' : complaint.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                                                {complaint.status}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 mt-1">{complaint.description}</p>
                                        {complaint.adminResponse && (
                                            <div className="mt-2 bg-blue-50 p-3 rounded-md">
                                                <p className="text-sm font-medium text-blue-800">Admin Response:</p>
                                                <p className="text-sm text-blue-700">{complaint.adminResponse}</p>
                                            </div>
                                        )}
                                        <p className="text-xs text-gray-500 mt-2">
                                            Submitted on: {new Date(complaint.createdAt).toLocaleString()}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </main>

            {/* QR Code Modal */}
            {qrModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full">
                        <h3 className="text-xl font-bold mb-4">Your Attendance QR Code</h3>
                        <div className="flex justify-center mb-4">
                            <QRCode
                                id="qr-code-svg"
                                value={`HOSTEL-ATTENDANCE:${user.userId}:${user.username}`}
                                size={200}
                                level="H"
                                includeMargin={true}
                            />
                        </div>
                        <div className="flex justify-between">
                            <button
                                onClick={downloadQRCode}
                                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                            >
                                <i className="fas fa-download mr-2"></i> Download
                            </button>
                            <button
                                onClick={() => setQrModalOpen(false)}
                                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Scan Attendance Modal */}
            {scanModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full">
                        <h3 className="text-xl font-bold mb-4">Scan Attendance QR Code</h3>
                        <div id="qr-reader" className="w-full mb-4" style={{ minHeight: '300px' }}></div>

                        {scanResult && (
                            <div className={`p-3 rounded-md mb-4 ${scanResult.includes('successfully') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {scanResult}
                            </div>
                        )}

                        <div className="flex justify-between">
                            <button
                                onClick={() => {
                                    stopScanner();
                                    setScanModalOpen(false);
                                    setScanResult(null);
                                }}
                                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

};

export default StudentDashboard;