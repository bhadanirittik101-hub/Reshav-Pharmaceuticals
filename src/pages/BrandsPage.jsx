import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, ArrowUpRight, ShieldCheck, Zap, Activity, HeartPulse, Pill, Thermometer } from 'lucide-react';

const BrandsHero = () => (
    <section className="relative py-24 md:py-32 overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Brands & Best-Selling Medicines</h1>
                <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-4">
                    Supplying fast-moving and trusted pharmaceutical products from global leaders.
                </p>
                <div className="w-24 h-1 bg-accent mx-auto mb-8 rounded-full"></div>
                <p className="text-blue-200/60 text-sm font-medium uppercase tracking-widest">
                    This page showcases selected fast-moving products. Contact us for full availability.
                </p>
            </motion.div>
        </div>
    </section>
);

const BrandGrid = ({ brands }) => (
    <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Our Partner Brands</h2>
                <p className="text-slate-500">Trusted quality from world-renowned pharmaceutical manufacturers.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {brands.map((brand, i) => (
                    <motion.a
                        key={i}
                        href={`#brand-${brand.id}`}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="group bg-medical-bg p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center text-center transition-all hover:border-accent/30 hover:shadow-xl hover:shadow-primary/5"
                    >
                        <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center p-4 mb-6 shadow-sm group-hover:shadow-md transition-all">
                            <span className="text-primary font-black text-2xl filter grayscale group-hover:grayscale-0 transition-all">{brand.logo}</span>
                        </div>
                        <h3 className="text-lg font-bold text-primary mb-2">{brand.name}</h3>
                        <p className="text-xs text-slate-500 mb-4 px-2">{brand.desc}</p>
                        <div className="flex flex-wrap justify-center gap-1.5 mt-auto">
                            {brand.tags.map((tag, j) => (
                                <span key={j} className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-white text-slate-400 rounded-full border border-slate-100">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.a>
                ))}
            </div>
        </div>
    </section>
);

const MedicineSection = ({ brand }) => (
    <section id={`brand-${brand.id}`} className="py-24 bg-medical-bg border-t border-slate-100 scroll-mt-24">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-primary mb-4">{brand.name}</h2>
                    <p className="text-slate-500 text-lg">Frequently ordered fast-moving medicines</p>
                </div>
                <div className="h-1 bg-accent/20 flex-grow mx-8 hidden lg:block rounded-full"></div>
                <div className="text-primary/30 font-display font-black text-6xl opacity-20 hidden md:block select-none">
                    {brand.name.split(' ')[0]}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {brand.medicines.map((med, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all group flex flex-col"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="bg-primary/5 p-3 rounded-2xl text-primary group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                {med.icon}
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-accent text-white rounded-full flex items-center gap-1">
                                <Zap size={10} />
                                {med.badge}
                            </span>
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-2">{med.name}</h3>
                        <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                            <span>{med.category}</span>
                            <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
                            <span>{med.form}</span>
                        </div>
                        <a
                            href={`https://wa.me/911234567890?text=Hello,%20I%20would%20like%20to%20check%20availability%20of%20${encodeURIComponent(med.name)}.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-auto w-full py-4 bg-medical-bg text-primary font-bold rounded-2xl border border-slate-100 flex items-center justify-center gap-2 hover:bg-accent hover:text-white hover:border-accent transition-all group"
                        >
                            Check Availability
                            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </motion.div>
                ))}
            </div>
            <p className="mt-12 text-center text-slate-400 text-sm italic">
                "Availability may vary. Please contact us for confirmation."
            </p>
        </div>
    </section>
);

const CategoryStrip = () => {
    const categories = [
        { title: "Cardiac Care", icon: <HeartPulse className="w-10 h-10 text-rose-500" /> },
        { title: "Diabetic Care", icon: <Activity className="w-10 h-10 text-sky-500" /> },
        { title: "Antibiotics", icon: <Pill className="w-10 h-10 text-emerald-500" /> },
        { title: "Pain Relief", icon: <Thermometer className="w-10 h-10 text-amber-500" /> }
    ];

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-display font-bold text-primary text-center mb-16 underline decoration-accent decoration-4 underline-offset-8">Popular Categories</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {categories.map((cat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex flex-col items-center group"
                        >
                            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner border border-slate-100">
                                {cat.icon}
                            </div>
                            <h3 className="font-bold text-primary text-center">{cat.title}</h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const BrandsPage = () => {
    const brandData = [
        {
            id: "abbott",
            name: "Abbott Limited",
            logo: "AL",
            desc: "Specializing in cardiac and metabolic care.",
            tags: ["Cardiac", "Metabolic", "Nutrition"],
            medicines: [
                { name: "Thyronorm", category: "Thyroid", form: "Tablet", badge: "Fast Moving", icon: <Activity size={24} /> },
                { name: "Vertin", category: "Vertigo", form: "Tablet", badge: "High Demand", icon: <Zap size={24} /> },
                { name: "Udiliv", category: "Liver", form: "Tablet", badge: "Fast Moving", icon: <Pill size={24} /> }
            ]
        },
        {
            id: "cipla",
            name: "Cipla Ltd",
            logo: "CL",
            desc: "Leader in respiratory and antibiotic medications.",
            tags: ["Respiratory", "Antibiotics", "Critical Care"],
            medicines: [
                { name: "Azee 500", category: "Antibiotic", form: "Tablet", badge: "Fast Moving", icon: <Pill size={24} /> },
                { name: "Asthalin", category: "Respiratory", form: "Inhaler", badge: "High Demand", icon: <Activity size={24} /> },
                { name: "Montair LC", category: "Anti-Allergic", form: "Tablet", badge: "Fast Moving", icon: <Activity size={24} /> }
            ]
        },
        {
            id: "sunpharma",
            name: "Sun Pharma",
            logo: "SP",
            desc: "Focus on specialty and chronic treatments.",
            tags: ["Chronic", "Gastro", "Psychiatry"],
            medicines: [
                { name: "Pantocid", category: "Gastric", form: "Tablet", badge: "Fast Moving", icon: <Zap size={24} /> },
                { name: "Revital H", category: "Healthcare", form: "Capsule", badge: "High Demand", icon: <HeartPulse size={24} /> },
                { name: "Gemcal", category: "Supplements", form: "Tablet", badge: "Fast Moving", icon: <Pill size={24} /> }
            ]
        }
    ];

    return (
        <div className="bg-white">
            <BrandsHero />
            <BrandGrid brands={brandData} />
            {brandData.map((brand, i) => (
                <MedicineSection key={i} brand={brand} />
            ))}
            <CategoryStrip />

            {/* Trust Note */}
            <section className="py-16 bg-white text-center border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <ShieldCheck size={48} className="text-accent mx-auto mb-6" />
                    <p className="text-xl md:text-2xl text-primary font-bold max-w-2xl mx-auto italic">
                        "Supplying genuine and fast-moving medicines to healthcare providers across the region with full legal compliance."
                    </p>
                </div>
            </section>

            {/* Final CTA Strip */}
            <section className="py-20 bg-accent relative overflow-hidden">
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">Looking for a medicine not listed here?</h2>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <a
                            href="https://wa.me/911234567890?text=Hello,%20I%20am%20looking%20for%20a%20specific%20medicine..."
                            className="px-10 py-5 bg-primary text-white font-bold rounded-2xl shadow-xl hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
                        >
                            <MessageCircle size={24} />
                            WhatsApp Now
                        </a>
                        <a
                            href="tel:+911234567890"
                            className="px-10 py-5 bg-white text-accent font-bold rounded-2xl shadow-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                        >
                            <Phone size={24} />
                            Call Now
                        </a>
                    </div>
                </div>
            </section>

            {/* Compliance Note */}
            <div className="py-8 bg-slate-50 text-center text-slate-400 text-xs italic">
                Information intended for registered medical professionals and businesses only.
            </div>
        </div>
    );
};

export default BrandsPage;
