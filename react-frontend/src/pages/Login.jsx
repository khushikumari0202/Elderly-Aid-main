import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../config';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await axios.post(`${API_URL}/login`, { email, password });

            if (response.status === 200) {
                const { userId, userType, userName } = response.data;
                localStorage.setItem('userId', userId);
                localStorage.setItem('userType', userType);
                localStorage.setItem('userName', userName || 'User');

                if (userType === 'elderly') {
                    navigate('/dashboard');
                } else {
                    navigate('/volunteer');
                }
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed. Please check your credentials.');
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
            </div>

            <main className="flex-grow flex items-center justify-center p-4 pt-24">
                <div className="w-full max-w-[450px] bg-white/95 backdrop-blur-sm p-10 rounded-2xl shadow-xl border border-white/80 relative z-10">
                    <h2 className="text-3xl font-bold text-center text-primary mb-8">Welcome Back</h2>

                    {error && <div className="bg-red-50 text-red-500 p-3 rounded-md mb-6 text-sm text-center">{error}</div>}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary focus:ring-4 focus:ring-primary/10 transition-all bg-[#f9fafc]"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-gray-700">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-primary focus:ring-4 focus:ring-primary/10 transition-all bg-[#f9fafc]"
                                placeholder="Enter password"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:-translate-y-1 transition-all active:translate-y-0 disabled:opacity-70"
                        >
                            {loading ? 'Logging in...' : 'Login Now'}
                        </button>
                    </form>

                    <p className="text-center mt-8 text-gray-500">
                        Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Register</Link>
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Login;
