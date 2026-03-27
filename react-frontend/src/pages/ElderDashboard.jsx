import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { API_URL } from '../config';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ElderDashboard = () => {
    const [elderData, setElderData] = useState(null);
    const [formData, setFormData] = useState({
        helpType: '',
        urgency: 'low',
        preferredTime: '',
        location: '',
        budget: '',
    });
    const [medicalHistory, setMedicalHistory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const elderId = localStorage.getItem('userId');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const locationInputRef = useRef(null);

    const handleLocationSearch = async (query) => {
        const lowerQuery = query.toLowerCase();
        if (lowerQuery.length < 2) {
            setSuggestions([]);
            return;
        }

        try {
            const response = await axios.get(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&addressdetails=1&limit=20&countrycodes=in`);

            const uniqueCities = [];
            const seen = new Set();

            response.data.forEach(item => {
                const addr = item.address;
                const city = addr.city || addr.town || addr.village || addr.suburb || addr.district || item.name;

                if (city) {
                    if (city.toLowerCase().startsWith(lowerQuery)) {
                        const stateName = addr.state || addr.region || '';
                        const fullDisplayName = stateName ? `${city}, ${stateName}` : city;

                        if (!seen.has(fullDisplayName)) {
                            uniqueCities.push({ display_name: fullDisplayName });
                            seen.add(fullDisplayName);
                        }
                    }
                }
            });

            setSuggestions(uniqueCities.slice(0, 5));
            setShowSuggestions(true);
        } catch (error) {
            console.error('Error fetching suggestions:', error);
        }
    };

    const handleSuggestionClick = (suggestion) => {
        setFormData(prev => ({ ...prev, location: suggestion.display_name }));
        setSuggestions([]);
        setShowSuggestions(false);
    };

    useEffect(() => {
        fetchElderlyData();
    }, []);

    const fetchElderlyData = async () => {
        try {
            const response = await axios.get(`${API_URL}/users/${elderId}`);
            setElderData(response.data);
        } catch (error) {
            console.error('Error fetching elderly data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleFileChange = (e) => {
        setMedicalHistory(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        const submissionData = new FormData();
        Object.keys(formData).forEach(key => submissionData.append(key, formData[key]));
        submissionData.append('createdBy', elderId);
        if (medicalHistory) submissionData.append('medicalHistory', medicalHistory);

        try {
            await axios.post(`${API_URL}/tasks`, submissionData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Assistance request submitted successfully!');
            setFormData({
                helpType: '',
                urgency: 'low',
                preferredTime: '',
                location: elderData?.location || '',
                budget: '',
            });
            setMedicalHistory(null);
        } catch (error) {
            console.error('Error submitting request:', error);
            alert('Error submitting request.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-[#f5f7fa] flex flex-col">
            <Navbar variant="gradient" />

            <div className="bg-gradient-to-br from-[#e0f7fa] to-[#b2ebf2] py-8 text-center mt-16 rounded-b-[20px]">
                <h2 className="text-2xl font-bold text-[#0277bd] mb-2">Welcome to Your Personal Dashboard</h2>
                <p className="text-sm text-[#546e7a]">Manage your profile, request assistance, and keep track of your activities.</p>
            </div>

            <main className="max-w-[1200px] mx-auto p-4 flex-grow w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

                {/* Profile/Info Section */}
                <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col lg:col-span-1">
                    <h2 className="text-xl font-bold text-primary mb-6">Welcome, {elderData?.name || 'Dear Elder'}</h2>
                    <div className="space-y-4 text-sm leading-relaxed overflow-y-auto max-h-[400px]">
                        <p>1. <strong>Grocery Shopping</strong>: Help with buying and delivering groceries to your home.</p>
                        <p>2. <strong>Transportation</strong>: Safe rides for medical visits, errands, and social activities.</p>
                        <p>3. <strong>Companionship</strong>: Friendly conversations, games, and emotional support.</p>
                        <p>4. <strong>Healthcare Support</strong>: Medication reminders and help with doctor appointments.</p>
                        <p>5. <strong>Personalized Care</strong>: Customized services to meet each elderly person's needs.</p>
                        <p>6. <strong>Flexible Budget</strong>: Elders can add their own budget and discuss it with volunteers.</p>
                    </div>
                </section>

                {/* Request Form Section */}
                <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-1">
                    <h3 className="text-lg font-bold text-primary mb-6">Submit Assistance Request</h3>
                    <form id="request-form" onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">Help Needed:</label>
                            <select id="helpType" value={formData.helpType} onChange={handleInputChange} className="w-full p-3 border rounded-lg text-sm" required>
                                <option value="" disabled>Select a type of service</option>
                                <option value="grocery">Grocery Shopping</option>
                                <option value="transportation">Transportation</option>
                                <option value="companionship">Companionship</option>
                                <option value="healthcare">Healthcare Support</option>
                                <option value="personalized">Personalized Care</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1">Urgency:</label>
                                <select id="urgency" value={formData.urgency} onChange={handleInputChange} className="w-full p-3 border rounded-lg text-sm" required>
                                    <option value="low">Low - Within a week</option>
                                    <option value="medium">Medium - 2-3 days</option>
                                    <option value="high">High - ASAP</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 mb-1">Budget (Rs):</label>
                                <input type="number" id="budget" value={formData.budget} onChange={handleInputChange} placeholder="Per day" className="w-full p-3 border rounded-lg text-sm" required />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">Preferred Date and Time:</label>
                            <input type="text" id="preferredTime" value={formData.preferredTime} onChange={handleInputChange} placeholder="e.g. Monday 10 AM" className="w-full p-3 border rounded-lg text-sm" required />
                        </div>

                        <div className="relative">
                            <label className="block text-xs font-bold text-gray-500 mb-1">Location:</label>
                            <input
                                type="text" id="location" value={formData.location}
                                onChange={(e) => {
                                    handleInputChange(e);
                                    handleLocationSearch(e.target.value);
                                }}
                                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                                autoComplete="off"
                                placeholder="Your location" className="w-full p-3 border rounded-lg text-sm" required
                            />
                            {showSuggestions && suggestions.length > 0 && (
                                <ul className="absolute z-50 w-full bg-white border border-gray-200 rounded-lg mt-1 shadow-lg max-h-60 overflow-y-auto">
                                    {suggestions.map((s, idx) => (
                                        <li
                                            key={idx}
                                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm border-b last:border-b-0 border-gray-50 text-gray-700"
                                            onClick={() => handleSuggestionClick(s)}
                                        >
                                            {s.display_name}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">Medical History (PDF only):</label>
                            <input type="file" id="medicalHistory" onChange={handleFileChange} className="w-full p-2 border rounded-lg text-xs" accept=".pdf" />
                        </div>

                        <button type="submit" disabled={submitting} className="w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-[#375cc0] transition-transform active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2 mt-4">
                            <i className="fas fa-paper-plane"></i> {submitting ? 'Submitting...' : 'Submit Request'}
                        </button>
                    </form>
                </section>

                {/* T&C Section */}
                <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-1">
                    <h3 className="text-lg font-bold text-primary mb-6">Assistance Request T&C</h3>
                    <div className="space-y-4 text-sm leading-relaxed overflow-y-auto max-h-[400px]">
                        <p>1. Upon submitting, volunteers will be notified and can choose to accept or decline.</p>
                        <p>2. Volunteers have the right to decline based on their availability.</p>
                        <p>3. On acceptance, you'll be redirected to a secure communication system.</p>
                        <p>4. It may take up to 5 hours to match you with a suitable volunteer.</p>
                        <p>5. Use "Submit Assistance Request" only when assistance is truly needed.</p>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
};

export default ElderDashboard;
