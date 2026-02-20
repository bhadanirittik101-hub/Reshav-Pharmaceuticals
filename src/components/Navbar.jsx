import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Brands', href: '/brands' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav
            className={`sticky top-0 sm:top-9 z-40 transition-all duration-300 w-full ${isScrolled
                ? 'bg-primary shadow-lg py-2'
                : 'bg-transparent py-4'
                }`}
        >
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <img
                        src="/images/logo.png"
                        alt="Reshav Pharmaceuticals Logo"
                        className={`h-16 w-auto object-contain transition-all duration-300 ${isScrolled ? 'brightness-0 invert' : ''}`}
                    />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        link.href.startsWith('/#') ? (
                            <a
                                key={link.name}
                                href={link.href}
                                className={`relative font-medium transition-colors duration-200 group py-2 ${isScrolled ? 'text-white/90 hover:text-white' : 'text-medical-text hover:text-primary'}`}
                            >
                                {link.name}
                                <span className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${isScrolled ? 'bg-white group-hover:w-full w-0' : 'bg-primary group-hover:w-full w-0'}`}></span>
                            </a>
                        ) : (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={`relative font-medium transition-colors duration-200 group py-2 ${isScrolled
                                    ? (location.pathname === link.href ? 'text-white' : 'text-white/80 hover:text-white')
                                    : (location.pathname === link.href ? 'text-primary' : 'text-medical-text hover:text-primary')
                                    }`}
                            >
                                {link.name}
                                <span className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${isScrolled
                                    ? (location.pathname === link.href ? 'bg-white w-full' : 'bg-white w-0 group-hover:w-full')
                                    : (location.pathname === link.href ? 'bg-primary w-full' : 'bg-primary w-0 group-hover:w-full')
                                    }`}></span>
                            </Link>
                        )
                    ))}
                    <a
                        href="https://wa.me/919835843036?text=Hi,%20I%20wanted%20to%20enquire%20about%20wholesale%20prices%20and%20availability%20of%20your%20medicines.%20Could%20you%20please%20share%20the%20details?%20Thanks!"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-6 py-2.5 rounded-full font-bold transition-all duration-200 flex items-center gap-2 shadow-lg ${isScrolled
                            ? 'bg-white text-primary hover:bg-white/90 shadow-white/10'
                            : 'bg-primary text-white hover:bg-primary-dark shadow-primary/20'}`}
                    >
                        <MessageCircle size={18} />
                        WhatsApp
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={`md:hidden p-2 transition-colors duration-200 ${isScrolled ? 'text-white' : 'text-primary'}`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
                    >
                        <div className="flex flex-col gap-4 p-6">
                            {navLinks.map((link) => (
                                link.href.startsWith('/#') ? (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className="text-medical-text text-lg font-medium"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </a>
                                ) : (
                                    <Link
                                        key={link.name}
                                        to={link.href}
                                        className={`text-lg font-medium ${location.pathname === link.href ? 'text-primary' : 'text-medical-text'
                                            }`}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                )
                            ))}
                            <a
                                href="https://wa.me/919835843036?text=Hi,%20I%20wanted%20to%20enquire%20about%20wholesale%20prices%20and%20availability%20of%20your%20medicines.%20Could%20you%20please%20share%20the%20details?%20Thanks!"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-primary text-white px-6 py-3 rounded-xl font-bold text-center flex items-center justify-center gap-2"
                            >
                                <MessageCircle size={20} />
                                WhatsApp
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
