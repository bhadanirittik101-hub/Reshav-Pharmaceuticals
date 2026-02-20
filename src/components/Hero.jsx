import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-medical-bg">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute -top-24 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"
            ></motion.div>
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"
            ></motion.div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent font-bold text-sm rounded-full mb-6 border border-accent/20">
                            Authorized • Licensed • Reliable Supply
                        </span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-primary mb-6 leading-tight">
                            Trusted Pharmaceutical Wholesaler in <span className="text-accent">Gaya, Bihar</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl">
                            Distributing a wide range of genuine pharmaceutical products to pharmacies, hospitals, and clinics with a commitment to quality and timely delivery.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <motion.a
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="https://wa.me/911234567890"
                                className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-3 hover:bg-primary-dark transition-all"
                            >
                                <MessageCircle size={22} />
                                Check Availability on WhatsApp
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="tel:+911234567890"
                                className="bg-white text-primary border-2 border-primary/10 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-slate-50 transition-all"
                            >
                                <Phone size={22} />
                                Call Now
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Abstract Medical Shapes */}
            <div className="absolute right-0 bottom-0 w-full h-full pointer-events-none opacity-10">
                <svg viewBox="0 0 800 800" className="w-full h-full">
                    <circle cx="600" cy="400" r="150" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary" />
                    <circle cx="650" cy="450" r="100" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary" />
                    <path d="M400,100 L700,400 L400,700" fill="none" stroke="currentColor" strokeWidth="1" className="text-accent" />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
