import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Complaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const response = await axios.get('/api/admin/complaints');
                setComplaints(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching complaints:", error);
                setLoading(false);
            }
        };

        fetchComplaints();
    }, []);

    const handleStatusChange = async (id, status, response) => {
        try {
            await axios.put(`/api/admin/complaints/${id}`, {
                status,
                response
            });

            setComplaints(complaints.map(complaint =>
                complaint.id === id ? {
                    ...complaint,
                    status,
                    adminResponse: response,
                    resolvedAt: status === "Resolved" ? new Date().toISOString() : null
                } : complaint
            ));
        } catch (error) {
            console.error("Error updating complaint:", error);
        }
    };

    if (loading) return <div>Loading complaints...</div>;

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Manage Complaints</h2>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {complaints.map(complaint => (
                            <tr key={complaint.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">
                                        {complaint.student?.fullName || complaint.student?.username}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        Room: {complaint.student?.roomNumber}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {complaint.title}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {complaint.description}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                        ${complaint.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                            complaint.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                                                'bg-red-100 text-red-800'}`}>
                                        {complaint.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className="space-y-2">
                                        <select
                                            className="block w-full pl-3 pr-10 py-1 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                                            value={complaint.status}
                                            onChange={(e) => handleStatusChange(complaint.id, e.target.value, complaint.adminResponse)}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Resolved">Resolved</option>
                                            <option value="Rejected">Rejected</option>
                                        </select>
                                        <textarea
                                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border border-gray-300 rounded-md p-1"
                                            placeholder="Response..."
                                            value={complaint.adminResponse || ''}
                                            onChange={(e) => handleStatusChange(complaint.id, complaint.status, e.target.value)}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Complaints;