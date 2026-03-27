import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const VolunteerDashboard = () => {
    const [volunteerName, setVolunteerName] = useState(localStorage.getItem('userName') || 'Volunteer');
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const volunteerId = localStorage.getItem('userId');

    useEffect(() => {
        fetchVolunteerData();
        fetchTasks();
    }, []);

    const fetchVolunteerData = async () => {
        try {
            const response = await axios.get(`${API_URL}/users/${volunteerId}`);
            setVolunteerName(response.data.name);
        } catch (error) {
            console.error('Error fetching volunteer data:', error);
        }
    };

    const fetchTasks = async () => {
        try {
            const response = await axios.get(`${API_URL}/tasks/pending`);
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const acceptTask = async (taskId) => {
        try {
            const response = await axios.put(`${API_URL}/tasks/${taskId}/accept`, { volunteerId });
            const { elderContact } = response.data;
            alert(`Task accepted successfully! Dialing: ${elderContact}`);
            window.location.href = `tel:${elderContact}`;
            setTasks(prev => prev.filter(task => task._id !== taskId));
        } catch (error) {
            alert('Error accepting task.');
        }
    };

    const rejectTask = async (taskId) => {
        try {
            await axios.put(`${API_URL}/tasks/${taskId}/reject`, { rejectionMessage: 'Task rejected by volunteer.' });
            alert('Task rejected successfully.');
            setTasks(prev => prev.filter(task => task._id !== taskId));
        } catch (error) {
            alert('Error rejecting task.');
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-[#f5f7fa] flex flex-col">
            <Navbar variant="gradient" />

            <div className="bg-gradient-to-br from-[#e0f7fa] to-[#b2ebf2] py-8 text-center mt-16 rounded-b-[20px]">
                <h2 className="text-2xl font-bold text-[#0277bd] mb-2">Welcome to Your Personal Dashboard</h2>
                <p className="text-sm text-[#546e7a]">Manage tasks, accept requests, and keep track of your activities.</p>
            </div>

            <main className="max-w-[1200px] mx-auto p-4 flex-grow w-full grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">

                {/* Profile/T&C Section */}
                <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
                    <h2 className="text-xl font-bold text-primary mb-6 text-center">Welcome, {volunteerName}</h2>
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-primary border-b pb-2">Terms & Conditions</h3>
                        <div className="space-y-4 text-sm leading-relaxed text-gray-700">
                            <p>1. Accept the request only if you are compatible with the help needed, urgency, location, and budget per day.</p>
                            <p>2. When rejecting a request, you must provide a reason to the portal (On call if made by Portal).</p>
                            <p>3. After completing the service, you will receive payment through the portal. No cash transactions with the elder allowed.</p>
                        </div>
                    </div>
                </section>

                {/* Task List Section */}
                <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 min-h-[400px]">
                    <h3 className="text-xl font-bold text-primary mb-6">Available Tasks</h3>
                    <div className="space-y-4">
                        {tasks.length === 0 ? (
                            <p className="text-center text-gray-500 py-20">No tasks available yet.</p>
                        ) : (
                            tasks.map(task => (
                                <div key={task._id} className="p-4 bg-[#eef2ff] border border-blue-100 rounded-xl space-y-2 hover:shadow-md transition-shadow">
                                    <p><strong className="text-primary">Help Needed:</strong> {task.helpType}</p>
                                    <p><strong>Urgency:</strong> <span className={`font-bold ${task.urgency === 'high' ? 'text-red-500' : 'text-gray-700'}`}>{task.urgency}</span></p>
                                    <p><strong>Location:</strong> {task.location}</p>
                                    <p><strong>Date and time:</strong> {task.preferredTime}</p>
                                    <p><strong>Budget Per Day (Rs):</strong> {task.budget}</p>
                                    {task.medicalHistory && (
                                        <p><strong>Medical History:</strong> <a href={`${API_URL.replace('/api', '')}${task.medicalHistory}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Click here</a></p>
                                    )}
                                    <div className="flex gap-4 pt-2">
                                        <button onClick={() => acceptTask(task._id)} className="flex-1 py-2 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition-colors shadow-sm active:scale-95">Accept</button>
                                        <button onClick={() => rejectTask(task._id)} className="flex-1 py-2 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-colors shadow-sm active:scale-95">Reject</button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default VolunteerDashboard;
