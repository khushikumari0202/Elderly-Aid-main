import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-[#6a11cb] to-[#2575fc] text-white py-12 px-4 mt-8">
            <div className="max-w-[1200px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="footer-column">
                        <h3 className="text-xl font-bold mb-4">Elderly Assistance Portal</h3>
                        <p className="text-sm opacity-90 leading-relaxed">
                            Elderly Assistance Portal connects seniors with volunteers and services to improve quality of life and independence.
                        </p>
                    </div>

                    <div className="footer-column">
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link to="/#how-it-works" className="text-sm hover:underline opacity-90">How it Works</Link></li>
                            <li><Link to="/#services" className="text-sm hover:underline opacity-90">Services</Link></li>
                            <li><Link to="/#testimonials" className="text-sm hover:underline opacity-90">Testimonials</Link></li>
                            <li><Link to="/#contact" className="text-sm hover:underline opacity-90">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4 className="text-lg font-semibold mb-4">Resources</h4>
                        <ul className="space-y-2">
                            <li><Link to="/faq" className="text-sm hover:underline opacity-90">FAQ</Link></li>
                            <li><Link to="/privacy-policy" className="text-sm hover:underline opacity-90">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="text-sm hover:underline opacity-90">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4 className="text-lg font-semibold mb-4">Connect</h4>
                        <div className="flex gap-4 mb-4">
                            <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                <i className="fab fa-facebook text-white"></i>
                            </a>
                            <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                <i className="fab fa-twitter text-white"></i>
                            </a>
                            <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                <i className="fab fa-instagram text-white"></i>
                            </a>
                            <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                <i className="fab fa-linkedin text-white"></i>
                            </a>
                        </div>
                        <div className="text-sm opacity-90">
                            <p className="flex items-center gap-2 mb-2">
                                <i className="fas fa-phone w-5"></i> 1-800-555-321
                            </p>
                            <p className="flex items-center gap-2">
                                <i className="fas fa-envelope w-5"></i> support@elderlyassistance.com
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm opacity-80">
                    <p>&copy; {new Date().getFullYear()} Elderly Assistance Portal. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
