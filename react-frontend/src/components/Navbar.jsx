import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ScreenReader from './ScreenReader';

const Navbar = ({ variant = 'white' }) => {
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');
    const userType = localStorage.getItem('userType');

    const handleLogout = () => {
        localStorage.removeItem('userId');
        localStorage.removeItem('userType');
        localStorage.removeItem('userName');
        navigate('/login');
    };

    const isGradient = variant === 'gradient';

    return (
        <header className={`${isGradient ? 'bg-gradient-to-r from-[#6a11cb] to-[#2575fc]' : 'bg-white shadow-md'} fixed w-full top-0 z-[1000]`}>
            <nav className="flex justify-between items-center px-[4%] py-4 max-w-[1240px] mx-auto">
                <div className="flex items-center shrink-0">
                    <Link to="/" className="flex items-center no-underline">
                        <img src="/elderly logo.png" alt="Elderly Assistance Portal Logo" className="h-[36px] mr-2 rounded-lg" />
                        <h1 className={`${isGradient ? 'text-white' : 'text-primary'} text-[1.25rem] font-bold m-0 whitespace-nowrap`}>
                            Elderly Portal
                        </h1>
                    </Link>
                </div>

                <div className="hidden lg:flex items-center">
                    <ul className="flex list-none m-0 p-0">
                        <li className="mx-3">
                            <Link to="/#how-it-works" className={`${isGradient ? 'text-white' : 'text-gray-700 hover:text-primary'} text-sm font-medium transition-colors`}>How it Works</Link>
                        </li>
                        <li className="mx-3">
                            <Link to="/#services" className={`${isGradient ? 'text-white' : 'text-gray-700 hover:text-primary'} text-sm font-medium transition-colors`}>Services</Link>
                        </li>
                        <li className="mx-3">
                            <Link to="/#testimonials" className={`${isGradient ? 'text-white' : 'text-gray-700 hover:text-primary'} text-sm font-medium transition-colors`}>Testimonials</Link>
                        </li>
                        <li className="mx-3">
                            <Link to="/#contact" className={`${isGradient ? 'text-white' : 'text-gray-700 hover:text-primary'} text-sm font-medium transition-colors`}>Contact</Link>
                        </li>
                    </ul>
                </div>

                <div className="flex items-center gap-3 ml-2">
                    <ScreenReader />
                    <div className="flex gap-2">
                        {!userId ? (
                            <>
                                <button
                                    onClick={() => navigate('/login')}
                                    className={`px-4 py-1.5 rounded-lg border text-xs font-bold transition-all whitespace-nowrap ${isGradient ? 'bg-white/20 text-white border-white/30 hover:bg-white/30' : 'bg-transparent text-primary border-primary hover:bg-[#f0f3ff]'}`}
                                >
                                    Login
                                </button>
                                <button
                                    onClick={() => navigate('/register')}
                                    className={`px-4 py-1.5 rounded-lg border text-xs font-bold transition-all whitespace-nowrap ${isGradient ? 'bg-white text-primary border-white hover:bg-gray-100' : 'bg-primary text-white border-primary hover:bg-[#375cc0]'}`}
                                >
                                    Sign Up
                                </button>
                            </>
                        ) : (
                            <button
                                onClick={handleLogout}
                                className={`px-4 py-1.5 rounded-lg border text-xs font-bold transition-all whitespace-nowrap ${isGradient ? 'bg-white/20 text-white border-white/30 hover:bg-white/30' : 'bg-primary text-white border-primary hover:bg-[#375cc0]'}`}
                            >
                                Logout
                            </button>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
