import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaCheck, FaTimes, FaExclamationTriangle } from 'react-icons/fa';

const RoomManagement = () => {
    const [rooms, setRooms] = useState([]); // list of rooms
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        roomNumber: '',
        type: 'Single',
        price: '',
        capacity: 1,
    });
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    // Fetch rooms on component mount
    useEffect(() => {
        fetchRooms(); 
    }, []);

    const fetchRooms = async () => { // saves returned room from list
        try {
            setLoading(true);
            const res = await axios.get('/api/rooms');
            setRooms(res.data);
        } catch (err) {
            console.error(err);
            setError('Failed to load rooms.');
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => { //updates from data as user types
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            const res = await axios.post('/api/rooms', formData);
            setSuccess('Room created successfully!');
            setFormData({
                roomNumber: '',
                type: 'Single',
                price: '',
                capacity: 1,
            });
            fetchRooms();
        } catch (err) {
            console.error(err);
            setError(err.response?.data || 'Room creation failed.');
        } finally {
            setLoading(false);
        }
    };

    const getRoomStatus = (currentOccupancy, capacity) => {
        if (currentOccupancy === capacity) {
            return 'Occupied';
        } else if (currentOccupancy < capacity) {
            return 'Available';
        } else {
            return 'Maintenance'; // Just in case the data is incorrect
        }
    };

    return (
        <div className="p-6 bg-gray-100 text-gray-900 shadow-lg rounded-xl max-w-6xl mx-auto">
            <h2 className="text-3xl font-semibold text-gray-800 mb-4">Room Management</h2>

            {/* Success and Error Messages */}
            {success && (
                <div className="mb-4 p-4 bg-teal-100 text-teal-700 rounded-lg flex items-center shadow-sm">
                    <FaCheck className="mr-2" />
                    {success}
                </div>
            )}
            {error && (
                <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg flex items-center shadow-sm">
                    <FaTimes className="mr-2" />
                    {error}
                </div>
            )}

            {/* Room Creation Form */}
            <form onSubmit={handleSubmit} className="space-y-6 mb-6 bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Room Number *</label>
                        <input
                            type="text"
                            name="roomNumber"
                            value={formData.roomNumber}
                            onChange={handleInputChange}
                            required
                            className="mt-2 block w-full border-2 border-gray-300 bg-white text-gray-900 rounded-md px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Type *</label>
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleInputChange}
                            required
                            className="mt-2 block w-full border-2 border-gray-300 bg-white text-gray-900 rounded-md px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                        >
                            <option value="Single">Single</option>
                            <option value="Double">Double</option>
                            <option value="Triple">Triple</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Price (₹/month) *</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleInputChange}
                            required
                            className="mt-2 block w-full border-2 border-gray-300 bg-white text-gray-900 rounded-md px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Capacity *</label>
                        <input
                            type="number"
                            name="capacity"
                            value={formData.capacity}
                            onChange={handleInputChange}
                            required
                            min="1"
                            className="mt-2 block w-full border-2 border-gray-300 bg-white text-gray-900 rounded-md px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:outline-none"
                        />
                    </div>
                </div>

                <div className="text-right">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 disabled:opacity-50 transition duration-200 focus:outline-none"
                    >
                        {loading ? 'Creating...' : 'Create Room'}
                    </button>

                </div>
            </form>

            {/* Room List */}
            <h3 className="text-xl font-medium text-gray-800 mb-4">All Rooms</h3>
            {loading ? (
                <div className="text-center text-gray-500">Loading rooms...</div>
            ) : rooms.length === 0 ? (
                <div className="text-center text-gray-500">No rooms found.</div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto bg-white rounded-lg border border-gray-200">
                        <thead className="bg-gray-200 text-gray-800">
                            <tr>
                                <th className="px-4 py-2 text-left">Room Number</th>
                                <th className="px-4 py-2 text-left">Type</th>
                                <th className="px-4 py-2 text-left">Price (₹)</th>
                                <th className="px-4 py-2 text-left">Capacity</th>
                                <th className="px-4 py-2 text-left">Occupancy</th>
                                <th className="px-4 py-2 text-left">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rooms.map((room) => {
                                const roomStatus = getRoomStatus(room.currentOccupancy, room.capacity);

                                return (
                                    <tr key={room.id} className="hover:bg-gray-100 transition duration-200">
                                        <td className="px-4 py-3 text-gray-800">{room.roomNumber}</td>
                                        <td className="px-4 py-3 text-gray-800">{room.type}</td>
                                        <td className="px-4 py-3 text-gray-800">{room.price}</td>
                                        <td className="px-4 py-3 text-gray-800">{room.capacity}</td>
                                        <td className="px-4 py-3 text-gray-800">{room.currentOccupancy}</td>
                                        <td
                                            className={`px-4 py-3 ${roomStatus === 'Available'
                                                    ? 'text-green-500'
                                                    : roomStatus === 'Occupied'
                                                        ? 'text-yellow-600'
                                                        : 'text-red-600'
                                                }`}
                                        >
                                            {roomStatus === 'Available' && <FaCheck className="inline-block mr-1" />}
                                            {roomStatus === 'Occupied' && <FaExclamationTriangle className="inline-block mr-1" />}
                                            {roomStatus === 'Maintenance' && <FaTimes className="inline-block mr-1" />}
                                            {roomStatus}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RoomManagement;
