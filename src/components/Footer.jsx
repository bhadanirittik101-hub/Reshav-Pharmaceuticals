import React from 'react';
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-slate-800 pb-16">
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <img
                                src="/images/logo.png"
                                alt="Reshav Pharmaceuticals Logo"
                                className="h-20 w-auto object-contain brightness-0 invert"
                            />
                        </div>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            A trusted B2B pharmaceutical wholesaler based in Gaya, Bihar. Dedicated to providing genuine medicines and reliable supply chains to healthcare professionals.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li><a href="#" className="hover:text-accent transition-colors">Home</a></li>
                            <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
                            <li><a href="#brands" className="hover:text-accent transition-colors">Brands</a></li>
                            <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Contact Info</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-slate-400">
                                <MapPin size={20} className="text-accent shrink-0 mt-1" />
                                <span>Gaya, Bihar, India</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <Phone size={20} className="text-accent shrink-0" />
                                <span>+91 9835843036</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <MessageCircle size={20} className="text-accent shrink-0" />
                                <span>+91 9835843036</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <Mail size={20} className="text-accent shrink-0" />
                                <span>Reshavpharmaceuticals@gmail.com</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-wider">Legal</h4>
                        <p className="text-xs text-slate-500 leading-loose">
                            Information on this website is intended for registered medical professionals and licensed pharmacies only. <br /><br />
                            All brand names and logos are property of their respective owners.
                        </p>
                    </div>
                </div>

                <div className="text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} Reshav Pharmaceuticals. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
