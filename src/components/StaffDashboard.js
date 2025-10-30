import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const StaffDashboard = () => {
    const [user, setUser] = useState(null);
    const [visitorLogs, setVisitorLogs] = useState([]);
    const [newVisitor, setNewVisitor] = useState({
        visitorName: '',
        contactNumber: '',
        purpose: '',
        entryTime: new Date().toISOString().slice(0, 16),
        exitTime: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (!storedUser || storedUser.role !== 'Staff') {
            navigate('/');
            return;
        }

        const userId = storedUser.id || storedUser.userId;
        if (!userId) {
            setError('Invalid user data. Please login again.');
            return;
        }

        setUser({ ...storedUser, id: userId });
        fetchVisitorLogs(userId);
    }, [navigate]);

    const fetchVisitorLogs = async (staffId) => {
        try {
            setLoading(true);
            const response = await axios.get(`/api/staff/${staffId}/visitor-logs`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            setVisitorLogs(response.data);
            setError('');
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('user');
                localStorage.removeItem('token');
                navigate('/');
                return;
            }
            setError(err.response?.data?.message || 'Failed to load visitor logs.');
        } finally {
            setLoading(false);
        }
    };

    const handleVisitorSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        if (!user?.id) {
            setError('Invalid staff user');
            setLoading(false);
            return;
        }

        try {
            await axios.post('/api/staff/visitor-logs', {
                ...newVisitor,
                staffId: user.id
            }, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });

            setSuccess('Visitor log created successfully!');
            setNewVisitor({
                visitorName: '',
                contactNumber: '',
                purpose: '',
                entryTime: new Date().toISOString().slice(0, 16),
                exitTime: ''
            });
            fetchVisitorLogs(user.id);
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('user');
                localStorage.removeItem('token');
                navigate('/');
                return;
            }
            setError(err.response?.data?.message || 'Failed to create visitor log.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/');
    };

    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800">
            {/* Header */}
            <header className="bg-white shadow-md">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-blue-700">👨‍💼 Staff Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600">Hi, {user.fullName || user.username}</span>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                        >
                            <i className="fas fa-sign-out-alt mr-1" /> Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-3">
                {/* Form */}
                <div className="bg-white p-6 rounded-lg shadow-md md:col-span-1">
                    <h2 className="text-lg font-semibold mb-4 text-blue-700">➕ New Visitor Log</h2>

                    {error && (
                        <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-3">
                            <i className="fas fa-exclamation-circle mr-2" />
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-3">
                            <i className="fas fa-check-circle mr-2" />
                            {success}
                        </div>
                    )}

                    <form onSubmit={handleVisitorSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm">Visitor Name *</label>
                            <input
                                type="text"
                                required
                                value={newVisitor.visitorName}
                                onChange={(e) => setNewVisitor({ ...newVisitor, visitorName: e.target.value })}
                                className="w-full mt-1 border px-3 py-2 rounded"
                            />
                        </div>

                        <div>
                            <label className="block text-sm">Contact Number *</label>
                            <input
                                type="tel"
                                required
                                value={newVisitor.contactNumber}
                                onChange={(e) => setNewVisitor({ ...newVisitor, contactNumber: e.target.value })}
                                className="w-full mt-1 border px-3 py-2 rounded"
                            />
                        </div>

                        <div>
                            <label className="block text-sm">Purpose *</label>
                            <textarea
                                rows={2}
                                required
                                value={newVisitor.purpose}
                                onChange={(e) => setNewVisitor({ ...newVisitor, purpose: e.target.value })}
                                className="w-full mt-1 border px-3 py-2 rounded"
                            />
                        </div>

                        <div>
                            <label className="block text-sm">Entry Time *</label>
                            <input
                                type="datetime-local"
                                required
                                value={newVisitor.entryTime}
                                onChange={(e) => setNewVisitor({ ...newVisitor, entryTime: e.target.value })}
                                className="w-full mt-1 border px-3 py-2 rounded"
                            />
                        </div>

                        <div>
                            <label className="block text-sm">Exit Time (Optional)</label>
                            <input
                                type="datetime-local"
                                value={newVisitor.exitTime || ''}
                                onChange={(e) => setNewVisitor({ ...newVisitor, exitTime: e.target.value })}
                                className="w-full mt-1 border px-3 py-2 rounded"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                        >
                            {loading ? 'Submitting...' : 'Submit Visitor Log'}
                        </button>
                    </form>

                    {/* Attendance Link */}
                    <div className="mt-6 border-t pt-4">
                        <Link
                            to="/student/mark-attendance"
                            className="flex items-center text-blue-600 hover:text-blue-800"
                        >
                            <i className="fas fa-camera mr-2" />
                            Mark Attendance of Students
                        </Link>
                    </div>
                </div>

                {/* Visitor Logs */}
                <div className="md:col-span-2">
                    <div className="bg-white rounded-lg shadow-md overflow-auto max-h-[600px]">
                        <div className="p-4 border-b flex justify-between items-center">
                            <h2 className="text-lg font-semibold text-blue-700">📋 Visitor Logs</h2>
                        </div>
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100 sticky top-0 z-10">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Visitor Name</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Contact</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Purpose</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Entry</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Exit</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {visitorLogs.length > 0 ? (
                                    visitorLogs.map((log) => (
                                        <tr key={log.id}>
                                            <td className="px-4 py-2 text-sm">{log.visitorName}</td>
                                            <td className="px-4 py-2 text-sm">{log.contactNumber}</td>
                                            <td className="px-4 py-2 text-sm">{log.purpose}</td>
                                            <td className="px-4 py-2 text-sm">{new Date(log.entryTime).toLocaleString()}</td>
                                            <td className="px-4 py-2 text-sm">
                                                {log.exitTime ? new Date(log.exitTime).toLocaleString() : 'Not exited yet'}
                                            </td>
                                            <td className="px-4 py-2 text-sm text-green-600">
                                                <p>Submitted</p>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-4 text-sm text-gray-500">
                                            No visitor logs found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default StaffDashboard;
