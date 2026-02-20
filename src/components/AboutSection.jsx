import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Truck } from 'lucide-react';

const AboutSection = () => {
    const highlights = [
        {
            icon: <ShieldCheck className="text-accent" size={32} />,
            title: "Licensed Wholesaler",
            desc: "Fully compliant with all pharmaceutical distribution regulations."
        },
        {
            icon: <Award className="text-accent" size={32} />,
            title: "Authorized Brands",
            desc: "Direct supply from leading pharmaceutical manufacturers."
        },
        {
            icon: <Truck className="text-accent" size={32} />,
            title: "Timely Delivery",
            desc: "Reliable logistics ensuring your supplies reach on time."
        }
    ];

    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2"
                    >
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6 leading-tight">
                            A Dedicated Partner in <br />
                            <span className="text-accent">Pharmaceutical Distribution</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            We are a premier B2B pharmaceutical wholesaler providing a reliable supply chain for pharmacies, hospitals, and clinics. With focus on authenticity and quality, we bridge the gap between top manufacturers and healthcare providers.
                        </p>
                        <div className="grid sm:grid-cols-1 gap-6">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    className="flex items-start gap-4 p-4 rounded-xl border border-slate-50 hover:border-accent/10 hover:bg-slate-50/50 transition-all group"
                                >
                                    <div className="p-3 bg-accent/5 rounded-lg group-hover:bg-accent/10 transition-colors">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-primary mb-1">{item.title}</h3>
                                        <p className="text-slate-500">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-slate-50">
                            <div className="bg-primary/5 aspect-square flex items-center justify-center p-12">
                                <div className="relative w-full h-full bg-white rounded-xl shadow-inner flex items-center justify-center">
                                    <ShieldCheck size={120} className="text-primary/10" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <p className="text-primary font-display font-bold text-2xl px-8 text-center">
                                            Excellence in Pharmaceutical Supply
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Background pattern */}
                        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-accent/5 rounded-full blur-2xl z-0"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
