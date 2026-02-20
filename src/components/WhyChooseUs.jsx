import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const WhyChooseUs = () => {
    const points = [
        "Authorized & licensed wholesaler",
        "Genuine fast-moving medicines",
        "Proper storage & quality handling",
        "Timely delivery & reliable supply",
        "Trusted by pharmacies & clinics"
    ];

    return (
        <section className="py-24 bg-medical-bg relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-6 leading-tight">
                            Why Partner With <span className="text-accent">Reshav Pharmaceuticals?</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                            We understand the critical nature of pharmaceutical supply. Our operations are designed to ensure safety, reliability, and speed for every order.
                        </p>
                        <div className="space-y-6">
                            {points.map((point, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-center gap-4 py-4 px-6 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-accent/20 transition-all group"
                                >
                                    <CheckCircle2 size={24} className="text-accent group-hover:scale-110 transition-transform" />
                                    <span className="text-primary font-bold text-lg">{point}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="md:w-1/2 relative">
                        <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl"></div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative bg-white p-2 rounded-[2rem] shadow-2xl border-4 border-white overflow-hidden aspect-[4/3] flex items-center justify-center"
                        >
                            <div className="w-full h-full bg-slate-50 flex items-center justify-center">
                                <div className="relative">
                                    <div className="w-32 h-32 bg-primary/10 rounded-full animate-ping absolute"></div>
                                    <CheckCircle2 size={96} className="text-primary relative z-10" />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
