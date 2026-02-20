import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Truck, HeartHandshake, CheckCircle2, Factory, ThermometerSnowflake, PackageCheck, ClipboardCheck, Activity } from 'lucide-react';

const AboutHero = () => (
    <section className="relative py-24 md:py-40 overflow-hidden bg-primary">
        {/* Background Placeholder */}
        <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-gradient-to-br from-primary via-primary-dark to-accent flex items-center justify-center">
                <span className="text-white/20 font-display font-medium tracking-widest uppercase">Hero Background Placeholder</span>
            </div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">About Us</h1>
                <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-medium">
                    Reliable Pharmaceutical Distribution Built on Trust and Compliance
                </p>
            </motion.div>
        </div>
    </section>
);

const CompanyOverview = () => (
    <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:w-1/2"
                >
                    <h2 className="text-3xl font-display font-bold text-primary mb-8 underline decoration-accent decoration-4 underline-offset-8">
                        Who We Are
                    </h2>
                    <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                        <p>
                            With over 15 years of excellence in the pharmaceutical industry, Reshav Pharmaceuticals stands as a cornerstone of reliable B2B distribution in the region. We specialize in bridging the gap between world-class manufacturers and local healthcare providers.
                        </p>
                        <p>
                            Our primary focus is serving retail pharmacies, hospitals, and specialized clinics with a dedicated commitment to delivering genuine, fast-moving, and life-saving medicines. We understand that behind every order is a patient in need, which is why we never compromise on quality or speed.
                        </p>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:w-1/2 space-y-8"
                >
                    {/* Facility Image Placeholder */}
                    <div className="aspect-video bg-slate-100 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-4 text-slate-400 overflow-hidden relative group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <Factory size={48} className="text-slate-300" />
                        <span className="font-medium">Facility / Warehouse Photo</span>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <div className="bg-medical-bg p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                            <div className="p-3 bg-primary/5 rounded-lg text-primary"><Factory size={24} /></div>
                            <p className="font-bold text-primary text-sm">Direct Factory-to-Wholesale Supply</p>
                        </div>
                        <div className="bg-medical-bg p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                            <div className="p-3 bg-accent/5 rounded-lg text-accent"><Award size={24} /></div>
                            <p className="font-bold text-primary text-sm">Authorized Distributor Status</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    </section>
);

const MissionValues = () => {
    const values = [
        { title: "Quality & Authenticity", icon: <ShieldCheck size={40} />, desc: "100% genuine products sourced directly from manufacturers." },
        { title: "Compliance & Transparency", icon: <ClipboardCheck size={40} />, desc: "Operating with full legal transparency and strict regulatory adherence." },
        { title: "Reliable Supply Chain", icon: <Truck size={40} />, desc: "Optimized logistics ensuring consistent product availability." },
        { title: "Long-Term Partnerships", icon: <HeartHandshake size={40} />, desc: "Building lasting trust with pharmacies and healthcare institutions." }
    ];

    return (
        <section className="py-24 bg-medical-bg">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Our Commitment</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((v, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-accent/30 transition-all text-center"
                        >
                            <div className="w-16 h-16 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto mb-6">
                                {v.icon}
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-4">{v.title}</h3>
                            <p className="text-slate-500">{v.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ComplianceSection = () => (
    <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8 md:p-12">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-display font-bold text-primary mb-4">Certifications & Compliance</h2>
                    <p className="text-slate-500">Formally licensed and registered for wholesale distribution.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
                        <div className="p-3 bg-primary/5 text-primary rounded-xl"><PackageCheck /></div>
                        <div>
                            <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Drug License No.</p>
                            <p className="text-lg font-mono font-bold text-primary uppercase">163927/163</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
                        <div className="p-3 bg-primary/5 text-primary rounded-xl"><Factory /></div>
                        <div>
                            <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">GST Registration</p>
                            <p className="text-lg font-mono font-bold text-primary uppercase">10AMLPB0684L1Z8</p>
                        </div>
                    </div>
                </div>
                <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 text-center">
                    <ShieldCheck className="mx-auto text-primary mb-4" size={32} />
                    <p className="text-primary font-medium italic">
                        "Operating in accordance with applicable pharmaceutical regulations and standards."
                    </p>
                </div>
            </div>
        </div>
    </section>
);

const QualityStandards = () => {
    const standards = [
        { title: "Proper storage conditions", icon: <PackageCheck className="text-accent" /> },
        { title: "Real-time temperature monitoring", icon: <ThermometerSnowflake className="text-accent" /> },
        { title: "Cold chain maintenance for sensitive biologics", icon: <Activity className="text-accent" /> },
        { title: "Regular inventory audits & shelf-life checks", icon: <CheckCircle2 className="text-accent" /> }
    ];

    return (
        <section className="py-24 bg-medical-bg">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8">Quality & Storage Standards</h2>
                        <div className="space-y-4">
                            {standards.map((s, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-sm border border-slate-100"
                                >
                                    {s.icon}
                                    <span className="text-slate-700 font-medium">{s.title}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <div className="md:w-1/2 flex justify-center">
                        <div className="w-full aspect-square max-w-md bg-white rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-6 text-slate-400 relative overflow-hidden group shadow-2xl shadow-primary/5">
                            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="w-24 h-24 bg-primary/5 rounded-full flex items-center justify-center text-primary">
                                <PackageCheck size={48} />
                            </div>
                            <div className="text-center">
                                <p className="font-bold text-primary mb-1">Quality Assurance Photo</p>
                                <p className="text-sm">Storage & Standards Visualization</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const SupplyProcessTimeline = () => {
    const steps = [
        { title: "Enquiry", desc: "Consult availability and pricing." },
        { title: "Verification", desc: "Rigorous order and license check." },
        { title: "Dispatch", desc: "Stock selection and secure packing." },
        { title: "Delivery", desc: "Timely arrival at your facility." }
    ];

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Our Supply Process</h2>
                </div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden lg:block absolute top-10 left-0 w-full h-0.5 bg-slate-100 z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-20 h-20 bg-white border-4 border-slate-100 rounded-full flex items-center justify-center mb-6 group-hover:border-accent transition-all">
                                    <span className="text-2xl font-display font-black text-primary">{i + 1}</span>
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-2">{step.title}</h3>
                                <p className="text-slate-500 text-sm max-w-xs">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <p className="text-slate-400 font-medium max-w-2xl mx-auto">
                        "Supplying healthcare providers across Bihar with reliability and integrity. Typical dispatch within 24–48 hours."
                    </p>
                </div>
            </div>
        </section>
    );
};

const AboutPage = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <AboutHero />
            <CompanyOverview />
            <MissionValues />
            <ComplianceSection />
            <QualityStandards />
            <SupplyProcessTimeline />

            {/* Final CTA for About Page */}
            <section className="py-24 px-4 bg-accent text-center relative overflow-hidden">
                <div className="container mx-auto relative z-10">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-10 leading-tight">
                        Partner with a Reliable Pharmaceutical Wholesaler
                    </h2>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <a href="tel:+919835843036" className="px-10 py-4 bg-white text-accent font-bold rounded-xl shadow-xl hover:bg-slate-50 transition-all">Contact Us</a>
                        <a
                            href="https://wa.me/919835843036?text=Hi,%20I%20wanted%20to%20enquire%20about%20wholesale%20prices%20and%20availability%20of%20your%20medicines.%20Could%20you%20please%20share%20the%20details?%20Thanks!"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-10 py-4 bg-primary text-white font-bold rounded-xl shadow-xl hover:bg-primary-dark transition-all"
                        >WhatsApp</a>
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default AboutPage;
