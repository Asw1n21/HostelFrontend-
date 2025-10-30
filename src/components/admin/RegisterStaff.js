import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterUser = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        fullName: '',
        email: '',
        roomNumber: '',
        role: 'Staff' // Default to Staff
    });
    const [rooms, setRooms] = useState([]);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [submittedRole, setSubmittedRole] = useState(''); // Track submitted role
    const navigate = useNavigate();

    // Fetch available rooms on component mount
    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const response = await axios.get('/api/rooms/available');
                setRooms(response.data);

                if (response.data.length === 0) {
                    setRooms(generateFakeRooms());
                }
            } catch (err) {
                console.error("Error fetching rooms:", err);
                setRooms(generateFakeRooms());
            }
        };

        fetchRooms();
    }, []);

    // Function to generate fake rooms data
    const generateFakeRooms = () => {
        const roomTypes = ['Single', 'Double', 'Dormitory'];
        const fakeRooms = [];

        for (let i = 1; i <= 20; i++) {
            const type = roomTypes[Math.floor(Math.random() * roomTypes.length)];
            const capacity = type === 'Single' ? 1 : type === 'Double' ? 2 : 4;
            const price = type === 'Single' ? 5000 : type === 'Double' ? 3000 : 1500;

            fakeRooms.push({
                id: i,
                roomNumber: `R${100 + i}`,
                type,
                capacity,
                price,
                status: 'Available'
            });
        }

        return fakeRooms;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleRoleChange = (role) => {
        setFormData(prev => ({ ...prev, role }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const endpoint = formData.role === 'Staff'
                ? '/api/admin/register-user'
                : '/api/admin/register-student';

            await axios.post(endpoint, formData);

            setSuccess(true);
            setSubmittedRole(formData.role); // Update submitted role

            // Reset the form data
            setFormData({
                username: '',
                password: '',
                fullName: '',
                email: '',
                roomNumber: '',
                role: 'Staff'
            });

            setTimeout(() => setSuccess(false), 3000);
            setTimeout(() => setSubmittedRole(''), 3000); // Clear the submitted role after 3 seconds
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Register New User</h2>

            {/* Role Selection Tabs */}
            <div className="flex border-b border-gray-200 mb-6">
                <button
                    type="button"
                    onClick={() => handleRoleChange('Staff')}
                    className={`py-2 px-4 font-medium text-sm ${formData.role === 'Staff' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Register Staff
                </button>
                <button
                    type="button"
                    onClick={() => handleRoleChange('Student')}
                    className={`py-2 px-4 font-medium text-sm ${formData.role === 'Student' ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Register Student
                </button>
            </div>

            {success && (
                <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-md">
                    {submittedRole} registered successfully!
                </div>
            )}

            {error && (
                <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Username *</label>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleInputChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password *</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Full Name *</label>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email *</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                        />
                    </div>
                </div>

                {/* Room Selection (only for students) */}
                {formData.role === 'Student' && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Assign Room *</label>
                        <select
                            name="roomNumber"
                            value={formData.roomNumber}
                            onChange={handleInputChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required={formData.role === 'Student'}
                        >
                            <option value="">Select a room</option>
                            {rooms.map(room => (
                                <option key={room.id} value={room.roomNumber}>
                                    {room.roomNumber} - {room.type} (Capacity: {room.capacity}, ₹{room.price}/month)
                                </option>
                            ))}
                        </select>
                        <p className="mt-1 text-sm text-gray-500">
                            Available rooms are shown with their details
                        </p>
                    </div>
                )}

                <div className="flex justify-end space-x-3 pt-4">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/dashboard')}
                        className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className={`py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${loading ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                    >
                        {loading ? (
                            <>
                                <i className="fas fa-spinner fa-spin mr-2"></i>
                                Registering...
                            </>
                        ) : (
                            `Register ${formData.role}`
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default RegisterUser;