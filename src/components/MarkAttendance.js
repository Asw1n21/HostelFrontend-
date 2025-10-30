import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5QrcodeScanner } from 'html5-qrcode';
import axios from 'axios';

const MarkAttendance = () => {
    const [scanResult, setScanResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [attendanceMarked, setAttendanceMarked] = useState(false); // To track if attendance is marked
    const scannerRef = useRef(null);
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user')); // Assuming user is stored in localStorage

    useEffect(() => {
        // Ensure that the #qr-reader element exists before initializing the scanner
        const qrReaderElement = document.getElementById('qr-reader');
        if (qrReaderElement) {
            startScanner();
        } else {
            console.error('QR Reader element not found!');
        }

        // Clean up scanner when component unmounts
        return () => {
            stopScanner();  
        };
    }, []);

    // Function to verify QR code and mark attendance
    const verifyAndMarkAttendance = async (scannedData) => {
        // Expected QR code format: HOSTEL-ATTENDANCE:{studentId}:{username}
        const qrData = scannedData.split(':');

        if (qrData.length !== 3) {
            setScanResult('Invalid QR code. Please scan a valid attendance QR code.');
            return;
        }

        const studentId = qrData[1];
        const username = qrData[2];

        // Print the student name and student ID in the console before sending
        console.log('Student ID:', studentId);
        console.log('Username:', username);

        try {
            // Format the QR data and send it to the backend
            const qrDataFormatted = `HOSTEL-ATTENDANCE:${studentId}:${username}`;
            await markAttendance(qrDataFormatted);
            setScanResult('Attendance marked successfully!');
            setAttendanceMarked(true); // Set the flag to true after marking attendance
        } catch (error) {
            setScanResult('Failed to mark attendance');
        }
    };

    // Function to start the QR scanner
    const startScanner = () => {
        setScanResult(null);

        // Clear any previously initialized scanner to avoid showing multiple cameras
        if (scannerRef.current) {
            scannerRef.current.clear().catch((error) => {
                console.error("Failed to clear previous scanner.", error);
            });
        }

        const scanner = new Html5QrcodeScanner(
            "qr-reader",
            {
                qrbox: {
                    width: 250,
                    height: 250
                },
                fps: 5,
                disableFlip: false,
                // Enable video playback (camera)
                videoConstraints: {
                    facingMode: "environment" // Use the back camera for better scanning
                }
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

        scanner.render(onScanSuccess, onScanFailure); // starts the scanner

        // Force enable file selection button after rendering
        setTimeout(() => {
            const fileSelectionButton = document.querySelector("#qr-reader input[type='file']");
            if (fileSelectionButton) {
                fileSelectionButton.style.display = "block";
            }
        }, 500);
    };

    // Function to stop the scanner
    const stopScanner = () => {
        if (scannerRef.current) {
            scannerRef.current.clear().catch((error) => {
                console.error("Failed to clear html5QrcodeScanner.", error);
            });
        }
    };

    // Function to mark attendance
    const markAttendance = async (qrDataFormatted) => {
        setLoading(true);
        try {
            // Send the request to the backend API (updated to match expected format)
            await axios.post('/api/admin/attendance', {
                QrData: qrDataFormatted
            });
            setScanResult('Attendance marked successfully!');
        } catch (error) {
            setScanResult('Failed to mark attendance');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full space-y-6">
                <div className="flex items-center space-x-2 text-xl font-semibold text-gray-900">
                    <i className="fas fa-qrcode text-blue-500"></i>
                    <h3>Scan Attendance QR Code</h3>
                </div>

                {!attendanceMarked && (
                    <>
                        {/* QR Code Scanner */}
                        <div id="qr-reader" className="w-full mb-4" style={{ minHeight: '300px' }}></div>

                        {scanResult && (
                            <div className={`p-4 rounded-md mb-4 text-center ${scanResult.includes('successfully') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {scanResult}
                            </div>
                        )}
                    </>
                )}

                {/* Show success message and Go Back button after attendance is marked */}
                {attendanceMarked && (
                    <div className="text-center">
                        <div className="p-4 rounded-md mb-4 text-center bg-green-100 text-green-800">
                            {scanResult}
                        </div>

                        <button
                            onClick={() => navigate(-1)} // Go back one step in history
                            className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700"
                        >
                            Go Back
                        </button>
                    </div>
                )}

                {!attendanceMarked && (
                    <div className="flex justify-between items-center">
                        <button
                            onClick={() => {
                                stopScanner(); // Stop the scanner like the Stop Scanning button
                                setScanResult(null); // Reset scan result
                                setAttendanceMarked(false); // Ensure attendance is not marked
                                navigate(-1); // Go back one step in history
                            }}
                            className="bg-gray-600 text-white px-6 py-3 rounded-md hover:bg-gray-700 flex items-center space-x-2"
                        >
                            <i className="fas fa-times"></i>
                            <span>Cancel</span>
                        </button>
                        {loading && (
                            <div className="flex items-center space-x-2">
                                <i className="fas fa-spinner animate-spin text-gray-600"></i>
                                <span className="text-gray-600">Marking Attendance...</span>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MarkAttendance;
