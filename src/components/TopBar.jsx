import React from 'react';
import { Phone, Mail } from 'lucide-react';

const TopBar = () => {
    return (
        <div className="bg-white border-b border-slate-100 py-2 hidden sm:block sticky top-0 z-50">
            <div className="container mx-auto px-4 flex justify-between items-center text-xs md:text-sm text-slate-600">
                <div className="flex items-center gap-4">
                    <a href="tel:+919835843036" className="flex items-center gap-2 hover:text-primary transition-colors duration-200">
                        <Phone size={14} className="text-primary" />
                        <span>+91 9835843036</span>
                    </a>
                </div>
                <div className="flex-1 text-center font-bold text-primary tracking-widest">
                    RESHAV PHARMACEUTICALS
                </div>
                <div className="flex items-center gap-4">
                    <a href="mailto:Reshavpharmaceuticals@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors duration-200">
                        <Mail size={14} className="text-primary" />
                        <span>Reshavpharmaceuticals@gmail.com</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default TopBar;
