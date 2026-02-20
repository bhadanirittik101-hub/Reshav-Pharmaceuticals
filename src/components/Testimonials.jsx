import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            text: "Reshav Pharmaceuticals has been our primary supplier for 5 years. Their reliability in delivering genuine medicines on time is unmatched in the region.",
            name: "MediCare Pharmacy",
            location: "Patna"
        },
        {
            text: "The authorized brands they carry give us peace of mind about the quality we provide to our patients. Excellent B2B service.",
            name: "City Heart Hospital",
            location: "Gaya"
        },
        {
            text: "Smooth ordering process via WhatsApp and professional handling of bulk supplies. Highly recommended for clinical chains.",
            name: "LifeLine Clinic",
            location: "Bodh Gaya"
        }
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [testimonials.length]);

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center justify-center p-4 bg-primary/5 rounded-full mb-10">
                        <Quote size={40} className="text-primary fill-primary/10" />
                    </div>

                    <div className="relative min-h-[300px] flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.6 }}
                                className="px-6"
                            >
                                <p className="text-2xl md:text-3xl font-display font-medium text-primary mb-8 italic leading-relaxed">
                                    "{testimonials[activeIndex].text}"
                                </p>
                                <div>
                                    <h4 className="text-xl font-bold text-primary">{testimonials[activeIndex].name}</h4>
                                    <p className="text-accent font-medium">{testimonials[activeIndex].location}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex justify-center gap-3 mt-12">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveIndex(index)}
                                className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === index ? 'w-10 bg-primary' : 'w-2.5 bg-slate-200'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
