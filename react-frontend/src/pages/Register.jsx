import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Register = () => {
    const [userType, setUserType] = useState('elderly');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        age: '',
        needs: '',
        location: '',
        contact: '',
        skills: '',
        availability: '',
        paymentRate: '',
    });
    const [governmentID, setGovernmentID] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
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

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setGovernmentID(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const data = {
            userType,
            name: formData.name,
            email: formData.email,
            password: formData.password,
            location: formData.location,
            contact: formData.contact,
        };

        if (userType === 'elderly') {
            data.age = formData.age;
            data.needs = formData.needs;
        } else {
            data.skills = formData.skills;
            data.availability = formData.availability;
            data.paymentRate = formData.paymentRate;
        }

        try {
            let response;
            if (userType === 'volunteer' && governmentID) {
                // Use FormData only if there's a file
                const multipartData = new FormData();
                Object.keys(data).forEach(key => multipartData.append(key, data[key]));
                multipartData.append('governmentID', governmentID);

                response = await axios.post(`${API_URL}/register`, multipartData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                // Use JSON for elderly or volunteers without files
                response = await axios.post(`${API_URL}/register`, data);
            }

            if (response.status === 201 || response.status === 200) {
                alert('Registration successful!');
                localStorage.setItem('userId', response.data.userId);
                localStorage.setItem('userType', userType);
                localStorage.setItem('userName', formData.name);

                if (userType === 'elderly') {
                    navigate('/dashboard');
                } else {
                    navigate('/volunteer');
                }
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f5f7fb] relative overflow-hidden flex flex-col">
            <Navbar variant="gradient" />

            {/* Background Elements */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-250px] right-[-100px] w-[500px] h-[500px] rounded-full opacity-50 bg-gradient-to-br from-[#4e73df]/10 to-[#4e73df]/20"></div>
                <div className="absolute bottom-[-50px] left-[-100px] w-[300px] h-[300px] rounded-full opacity-50 bg-gradient-to-br from-[#4ac0d2]/15 to-[#4ac0d2]/25"></div>
                <div className="absolute bottom-0 left-0 w-full h-[200px] opacity-[0.08] bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1440 320%22%3E%3Cpath fill=%22%234e73df%22 d=%22M0,128L48,133.3C96,139,192,149,288,138.7C384,128,480,96,576,90.7C672,85,768,107,864,128C960,149,1056,171,1152,165.3C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z%22%3E%3C/path%3E%3C/svg%3E')] bg-no-repeat bg-cover"></div>
            </div>

            <main className="flex-grow flex items-center justify-center p-4 pt-24 pb-12">
                <div className="w-full max-w-[600px] bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/80 relative z-10">
                    <h2 className="text-3xl font-bold text-center text-primary mb-8">Create Your Account</h2>

                    <div className="flex mb-8 bg-gray-100 rounded-lg p-1">
                        <button
                            className={`flex-1 py-3 text-center rounded-md font-bold transition-all ${userType === 'elderly' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            onClick={() => setUserType('elderly')}
                        >
                            Elderly
                        </button>
                        <button
                            className={`flex-1 py-3 text-center rounded-md font-bold transition-all ${userType === 'volunteer' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                            onClick={() => setUserType('volunteer')}
                        >
                            Volunteer
                        </button>
                    </div>

                    {error && <div className="bg-red-50 text-red-500 p-3 rounded-md mb-6 text-sm text-center">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700 ml-1">Full Name</label>
                                <input
                                    type="text" name="name" value={formData.name} onChange={handleInputChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                    required
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700 ml-1">Email</label>
                                <input
                                    type="email" name="email" value={formData.email} onChange={handleInputChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-700 ml-1">Password</label>
                            <input
                                type="password" name="password" value={formData.password} onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1 relative">
                                <label className="text-xs font-bold text-gray-700 ml-1">Location</label>
                                <input
                                    type="text" name="location" value={formData.location}
                                    onChange={(e) => {
                                        handleInputChange(e);
                                        handleLocationSearch(e.target.value);
                                    }}
                                    onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                                    autoComplete="off"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                    required
                                />
                                {showSuggestions && suggestions.length > 0 && (
                                    <ul className="absolute z-50 w-full bg-white border border-gray-200 rounded-xl mt-1 shadow-lg max-h-60 overflow-y-auto">
                                        {suggestions.map((s, idx) => (
                                            <li
                                                key={idx}
                                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm border-b last:border-b-0 border-gray-50"
                                                onClick={() => handleSuggestionClick(s)}
                                            >
                                                {s.display_name}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-700 ml-1">Contact Number</label>
                                <input
                                    type="text" name="contact" value={formData.contact} onChange={handleInputChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                    required
                                />
                            </div>
                        </div>

                        {userType === 'elderly' ? (
                            <>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-700 ml-1">Age</label>
                                    <input
                                        type="number" name="age" value={formData.age} onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                        required
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-700 ml-1">Specific Needs</label>
                                    <textarea
                                        name="needs" value={formData.needs} onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                        rows="2" required
                                    ></textarea>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-700 ml-1">Skills</label>
                                        <input
                                            type="text" name="skills" value={formData.skills} onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-gray-700 ml-1">Payment Rate (Rs/hr)</label>
                                        <input
                                            type="number" name="paymentRate" value={formData.paymentRate} onChange={handleInputChange}
                                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-700 ml-1">Availability</label>
                                    <input
                                        type="text" name="availability" value={formData.availability} onChange={handleInputChange}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                        required
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-gray-700 ml-1">Government ID (PDF only)</label>
                                    <input
                                        type="file" name="governmentID" onChange={handleFileChange}
                                        className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-primary transition-all bg-[#f9fafc]"
                                        accept=".pdf"
                                    />
                                </div>
                            </>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:-translate-y-1 transition-all active:translate-y-0 disabled:opacity-70 mt-4"
                        >
                            {loading ? 'Creating Account...' : 'Register as ' + (userType === 'elderly' ? 'Elderly' : 'Volunteer')}
                        </button>
                    </form>

                    <p className="text-center mt-6 text-gray-500">
                        Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Login</Link>
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Register;
