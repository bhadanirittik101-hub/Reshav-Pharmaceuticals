import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, Activity, Pill, ActivitySquare, Thermometer } from 'lucide-react';

const CategoryGrid = () => {
    const categories = [
        { title: "Cardiac", icon: <HeartPulse size={32} />, subtitle: "Fast-moving medicines" },
        { title: "Diabetic", icon: <Activity size={32} />, subtitle: "Fast-moving medicines" },
        { title: "Antibiotics", icon: <Pill size={32} />, subtitle: "Fast-moving medicines" },
        { title: "Pain Management", icon: <Thermometer size={32} />, subtitle: "Fast-moving medicines" },
        { title: "General Medicines", icon: <ActivitySquare size={32} />, subtitle: "Fast-moving medicines" }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">
                        Best-Selling Categories
                    </h2>
                    <p className="text-slate-500 max-w-xl">
                        Explore our most requested pharmaceutical categories, reliably supplied to healthcare providers.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -10 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-medical-bg p-8 rounded-2xl border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl hover:shadow-primary/5 hover:border-accent/10 transition-all cursor-pointer"
                        >
                            <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all mb-6">
                                {cat.icon}
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-2">{cat.title}</h3>
                            <p className="text-slate-400 text-sm">{cat.subtitle}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryGrid;
