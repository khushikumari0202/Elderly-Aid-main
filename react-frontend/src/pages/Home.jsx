import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-grow pt-[120px] md:pt-[100px]">
                {/* Hero Section */}
                <section className="flex flex-col md:flex-row items-center justify-between px-[5%] py-12 max-w-[1200px] mx-auto">
                    <div className="flex-1 pr-0 md:pr-8 mb-8 md:mb-0 text-center md:text-left">
                        <h2 className="text-4xl md:text-5xl font-bold mb-5 text-[#2c3e50]">
                            Connecting Elderly With Caring Volunteers
                        </h2>
                        <p className="text-lg md:text-xl text-gray-500 mb-8 leading-relaxed">
                            Find reliable assistance for daily tasks, companionship, and healthcare needs.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                            <button className="px-6 py-3 bg-primary text-white rounded-md font-semibold hover:bg-[#375cc0] transition-colors">
                                Need Assistance
                            </button>
                            <button className="px-6 py-3 bg-white text-primary border border-primary rounded-md font-semibold hover:bg-[#f0f3ff] transition-colors">
                                Become a Volunteer
                            </button>
                        </div>
                    </div>
                    <div className="flex-1 flex justify-center">
                        <img
                            src="/home.webp"
                            alt="Elderly person with a volunteer"
                            className="max-w-full rounded-lg shadow-xl"
                        />
                    </div>
                </section>

                {/* How It Works Section */}
                <section id="how-it-works" className="bg-white py-16 px-4">
                    <h2 className="text-3xl font-bold mb-12 text-center text-[#2c3e50]">How It Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-[1200px] mx-auto">
                        <div className="text-center p-6 bg-[#f8f9fa] rounded-xl hover:-translate-y-2 transition-transform hover:shadow-lg">
                            <div className="text-4xl text-primary mb-4">
                                <i className="fas fa-user-plus"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Create Profile</h3>
                            <p className="text-gray-600 text-sm">Sign up and create your profile as an elderly person or a volunteer.</p>
                        </div>

                        <div className="text-center p-6 bg-[#f8f9fa] rounded-xl hover:-translate-y-2 transition-transform hover:shadow-lg">
                            <div className="text-4xl text-primary mb-4">
                                <i className="fas fa-tasks"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Request Assistance</h3>
                            <p className="text-gray-600 text-sm">Submit requests for the type of help you need or browse available tasks.</p>
                        </div>

                        <div className="text-center p-6 bg-[#f8f9fa] rounded-xl hover:-translate-y-2 transition-transform hover:shadow-lg">
                            <div className="text-4xl text-primary mb-4">
                                <i className="fas fa-handshake"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Get Matched</h3>
                            <p className="text-gray-600 text-sm">Our system matches elderly users with suitable volunteers based on needs and skills.</p>
                        </div>

                        <div className="text-center p-6 bg-[#f8f9fa] rounded-xl hover:-translate-y-2 transition-transform hover:shadow-lg">
                            <div className="text-4xl text-primary mb-4">
                                <i className="fas fa-heart"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Receive Support</h3>
                            <p className="text-gray-600 text-sm">Connect with your matched volunteer and receive the assistance you need.</p>
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section id="services" className="bg-[#f0f3ff] py-16 px-4">
                    <h2 className="text-3xl font-bold mb-12 text-center text-[#2c3e50]">Our Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1200px] mx-auto justify-items-center">
                        <div className="bg-white p-6 rounded-xl shadow-sm text-center max-w-[300px] w-full hover:-translate-y-1 transition-transform">
                            <div className="text-5xl text-primary mb-5">
                                <i className="fas fa-shopping-basket"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Grocery Shopping</h3>
                            <p className="text-gray-600 text-sm">Get help with grocery shopping and delivery to your doorstep.</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm text-center max-w-[300px] w-full hover:-translate-y-1 transition-transform">
                            <div className="text-5xl text-primary mb-5">
                                <i className="fas fa-car"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Transportation</h3>
                            <p className="text-gray-600 text-sm">Assistance with transportation to appointments, errands, or social activities.</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm text-center max-w-[300px] w-full hover:-translate-y-1 transition-transform">
                            <div className="text-5xl text-primary mb-5">
                                <i className="fas fa-comments"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Companionship</h3>
                            <p className="text-gray-600 text-sm">Enjoy conversation, games, reading, or simply having someone to talk to.</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm text-center max-w-[300px] w-full hover:-translate-y-1 transition-transform">
                            <div className="text-5xl text-primary mb-5">
                                <i className="fas fa-medkit"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Healthcare Support</h3>
                            <p className="text-gray-600 text-sm">Medication reminders, doctor appointment assistance, and health monitoring.</p>
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <section id="testimonials" className="bg-white py-16 px-4">
                    <h2 className="text-3xl font-bold mb-12 text-center text-[#2c3e50]">What People Say</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1200px] mx-auto">
                        <div className="bg-[#f8f9fa] p-8 rounded-xl shadow-sm">
                            <div className="relative pl-4 mb-6 italic text-gray-700 before:content-['\201C'] before:text-5xl before:text-primary before:absolute before:-left-3 before:-top-4">
                                <p>"The Elderly Assistance Portal has been a blessing. My volunteer Sarah helps me with grocery shopping and provides wonderful companionship."</p>
                            </div>
                            <div className="flex items-center">
                                <img src="/elder_test.png" alt="Paritosh Kumar" className="w-12 h-12 rounded-full mr-4 object-cover" />
                                <div>
                                    <h4 className="font-bold">Paritosh Kumar</h4>
                                    <p className="text-sm text-gray-500">78 years old</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[#f8f9fa] p-8 rounded-xl shadow-sm">
                            <div className="relative pl-4 mb-6 italic text-gray-700 before:content-['\201C'] before:text-5xl before:text-primary before:absolute before:-left-3 before:-top-4">
                                <p>"Volunteering through this platform has been rewarding. I've made meaningful connections while helping those in need."</p>
                            </div>
                            <div className="flex items-center">
                                <img src="/vol_test.png" alt="Ayansh sharma" className="w-12 h-12 rounded-full mr-4 object-cover" />
                                <div>
                                    <h4 className="font-bold">Ayansh sharma</h4>
                                    <p className="text-sm text-gray-500">Volunteer</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="bg-[#f0f3ff] py-16 px-4">
                    <h2 className="text-3xl font-bold mb-12 text-center text-[#2c3e50]">Contact Us</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-[1200px] mx-auto">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary text-xl shadow-sm">
                                    <i className="fas fa-envelope"></i>
                                </div>
                                <p className="font-medium">support@elderlyassistance.com</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary text-xl shadow-sm">
                                    <i className="fas fa-phone"></i>
                                </div>
                                <p className="font-medium">1-800-555-321</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary text-xl shadow-sm">
                                    <i className="fas fa-map-marker-alt"></i>
                                </div>
                                <p className="font-medium">VIT BHOPAL, MP, 460001</p>
                            </div>
                        </div>

                        <form className="space-y-6 bg-white p-8 rounded-xl shadow-sm">
                            <div className="form-group">
                                <label className="block text-sm font-bold mb-2">Name</label>
                                <input type="text" className="w-full px-4 py-2 border rounded-md focus:outline-primary" required />
                            </div>
                            <div className="form-group">
                                <label className="block text-sm font-bold mb-2">Email</label>
                                <input type="email" className="w-full px-4 py-2 border rounded-md focus:outline-primary" required />
                            </div>
                            <div className="form-group">
                                <label className="block text-sm font-bold mb-2">Message</label>
                                <textarea rows="4" className="w-full px-4 py-2 border rounded-md focus:outline-primary" required></textarea>
                            </div>
                            <button type="submit" className="w-full py-3 bg-primary text-white rounded-md font-bold hover:bg-[#375cc0] transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Home;
