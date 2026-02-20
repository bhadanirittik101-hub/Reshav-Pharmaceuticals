import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';

const FinalCTA = () => {
    return (
        <section id="contact" className="py-24 px-4 bg-accent relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white opacity-5 rounded-full pointer-events-none"></div>

            <div className="container mx-auto relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto"
                >
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
                        Looking for a medicine or brand not listed?
                    </h2>
                    <p className="text-xl text-white/90 mb-12">
                        Contact us today for availability, bulk pricing, and specialized pharmaceutical requirements.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <motion.a
                            whileHover={{ y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://wa.me/911234567890"
                            className="bg-white text-accent px-10 py-5 rounded-xl font-bold text-xl shadow-2xl flex items-center justify-center gap-3 hover:bg-slate-50 transition-all"
                        >
                            <MessageCircle size={24} />
                            WhatsApp Us
                        </motion.a>
                        <motion.a
                            whileHover={{ y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            href="tel:+911234567890"
                            className="bg-primary text-white border-2 border-primary px-10 py-5 rounded-xl font-bold text-xl flex items-center justify-center gap-3 hover:bg-primary-dark transition-all shadow-xl shadow-primary/20"
                        >
                            <Phone size={24} />
                            Call Now
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FinalCTA;
