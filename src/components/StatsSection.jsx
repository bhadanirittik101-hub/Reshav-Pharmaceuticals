import React from 'react';
import { motion } from 'framer-motion';

const StatsSection = () => {
    const stats = [
        { label: "Years of Experience", value: 15, suffix: "+" },
        { label: "Brands Supplied", value: 200, suffix: "+" },
        { label: "Coverage Areas", value: 50, suffix: "+" },
        { label: "Regular Dispatches", value: 500, suffix: "+" }
    ];

    return (
        <section className="py-20 bg-primary overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <svg fill="currentColor" viewBox="0 0 100 100" className="w-full h-full text-white">
                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-4xl md:text-5xl font-display font-extrabold text-white mb-2">
                                {stat.value}{stat.suffix}
                            </div>
                            <div className="text-blue-200 text-sm md:text-base font-medium">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
