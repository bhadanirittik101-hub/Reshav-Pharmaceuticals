import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, MapPin, Clock, ShieldCheck, CheckCircle2, Truck, Users, ArrowRight } from 'lucide-react';

const ContactHero = () => (
    <section className="relative py-20 md:py-28 overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">Contact Us</h1>
                <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto mb-4">
                    Get in touch for stock inquiries and business partnerships.
                </p>
                <div className="w-20 h-1.5 bg-accent mx-auto mb-6 rounded-full"></div>
                <p className="text-blue-200/80 font-medium">
                    Serving pharmacies, hospitals, and healthcare providers.
                </p>
            </motion.div>
        </div>
    </section>
);

const QuickContactStrata = () => {
    const contacts = [
        {
            icon: <Phone className="w-8 h-8" />,
            title: "Call Us",
            value: "+91 12345 67890",
            href: "tel:+911234567890",
            note: "Mon–Sat | 9 AM – 8 PM",
            color: "text-primary",
            bg: "bg-primary/5"
        },
        {
            icon: <MessageCircle className="w-8 h-8" />,
            title: "WhatsApp",
            value: "Chat with Us",
            href: "https://wa.me/911234567890?text=Hello,%20I%20would%20like%20to%20inquire%20about%20medicine%20availability.",
            btnText: "Chat Now",
            color: "text-green-600",
            bg: "bg-green-50"
        },
        {
            icon: <Mail className="w-8 h-8" />,
            title: "Email Us",
            value: "contact@reshavpharma.com",
            href: "mailto:contact@reshavpharma.com",
            color: "text-accent",
            bg: "bg-accent/5"
        }
    ];

    return (
        <section className="py-12 -mt-12 relative z-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {contacts.map((c, i) => (
                        <motion.a
                            key={i}
                            href={c.href}
                            target={c.href.startsWith('http') ? "_blank" : undefined}
                            rel={c.href.startsWith('http') ? "noopener noreferrer" : undefined}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 flex flex-col items-center text-center group border border-slate-50 transition-all hover:border-accent/20"
                        >
                            <div className={`w-16 h-16 ${c.bg} ${c.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                {c.icon}
                            </div>
                            <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">{c.title}</h3>
                            {c.btnText ? (
                                <span className="bg-green-500 text-white px-8 py-2.5 rounded-full font-bold shadow-lg shadow-green-200 hover:bg-green-600 transition-colors">
                                    {c.btnText}
                                </span>
                            ) : (
                                <p className="text-primary text-xl font-bold">{c.value}</p>
                            )}
                            {c.note && <p className="mt-3 text-slate-400 text-sm">{c.note}</p>}
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

const ContactForm = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Send Us a Message</h2>
                        <div className="w-16 h-1 bg-accent mx-auto"></div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="bg-medical-bg p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-inner"
                    >
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all bg-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Business Name</label>
                                <input
                                    type="text"
                                    placeholder="Pharmacy/Hospital Name"
                                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all bg-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="+91 00000 00000"
                                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all bg-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all bg-white"
                                />
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Inquiry Type</label>
                                <select className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all bg-white appearance-none cursor-pointer">
                                    <option>Stock Availability</option>
                                    <option>Bulk Order Inquiry</option>
                                    <option>Brand Inquiry</option>
                                    <option>General Query</option>
                                </select>
                            </div>
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-sm font-bold text-primary ml-1">Your Message</label>
                                <textarea
                                    rows="5"
                                    placeholder="How can we help your business?"
                                    className="w-full px-5 py-4 rounded-xl border border-slate-200 focus:border-accent focus:ring-4 focus:ring-accent/10 outline-none transition-all bg-white resize-none"
                                ></textarea>
                            </div>
                            <div className="md:col-span-2 mt-4 text-center">
                                <button className="bg-primary text-white px-12 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all transform hover:-translate-y-1 inline-flex items-center gap-2">
                                    Send Inquiry
                                    <ArrowRight size={20} />
                                </button>
                                <p className="mt-6 text-slate-400 text-sm flex items-center justify-center gap-2">
                                    <ShieldCheck size={16} className="text-accent" />
                                    We supply medicines to registered healthcare providers only.
                                </p>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const LocationSection = () => (
    <section className="py-24 bg-medical-bg">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-4">Our Location</h2>
                <p className="text-slate-500">Visit us during business hours for direct inquiries.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-12 items-stretch">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:w-1/3 bg-white p-10 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-center"
                >
                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="p-3 bg-primary/5 text-primary h-fit rounded-xl">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-primary mb-2">Address</h4>
                                <p className="text-slate-600 leading-relaxed">
                                    123 Pharmaceutical Hub, <br />
                                    Medical Plaza, Sector 45, <br />
                                    Gaya, Bihar - 823001
                                </p>
                                <p className="mt-2 text-sm text-accent font-medium italic">Landmark: Near City General Hospital</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="p-3 bg-primary/5 text-primary h-fit rounded-xl">
                                <Clock size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-primary mb-2">Business Hours</h4>
                                <p className="text-slate-600">Monday – Saturday</p>
                                <p className="text-slate-600">09:00 AM – 08:00 PM</p>
                                <p className="text-sm text-slate-400 mt-1">Closed on Sundays & Public Holidays</p>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-50 space-y-2">
                            <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Registration Details</p>
                            <p className="text-sm font-mono text-slate-500">DL: DL-20/21/XXXXXX</p>
                            <p className="text-sm font-mono text-slate-500">GST: 10XXXXXXXXXXXXZ1</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:w-2/3 min-h-[400px] bg-slate-200 rounded-3xl overflow-hidden shadow-lg border-4 border-white"
                >
                    {/* Embedded Google Map Placeholder - Using a real iframe with a generic location */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57774.22384742442!2d84.97022216!3d24.7946979!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f32997193c76a5%3A0x86701890f84a868a!2sGaya%2C%20Bihar!5e0!3m2!1sen!2sin!4v1710520000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Office Location"
                    ></iframe>
                </motion.div>
            </div>
        </div>
    </section>
);

const TrustStrip = () => {
    const items = [
        { icon: <ShieldCheck size={28} />, text: "Licensed Pharmaceutical Wholesaler" },
        { icon: <CheckCircle2 size={28} />, text: "Genuine & Verified Stock" },
        { icon: <Truck size={28} />, text: "Fast Distribution Network" },
        { icon: <Users size={28} />, text: "Trusted by Retail Pharmacies" }
    ];

    return (
        <section className="py-12 bg-white border-y border-slate-100">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
                        >
                            <div className="text-accent">{item.icon}</div>
                            <span className="text-sm font-bold text-primary max-w-[150px] leading-tight">
                                {item.text}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const FinalCTAStrip = () => (
    <section className="py-16 bg-accent relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="text-center lg:text-left">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-2">Need urgent stock availability?</h2>
                    <p className="text-white/80 text-xl">Quick responses for business urgent requirements.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                    <a
                        href="tel:+911234567890"
                        className="px-10 py-5 bg-white text-accent font-bold rounded-2xl shadow-xl hover:bg-slate-50 transition-all text-center text-lg flex items-center justify-center gap-3"
                    >
                        <Phone size={24} />
                        Call Now
                    </a>
                    <a
                        href="https://wa.me/911234567890"
                        className="px-10 py-5 bg-primary text-white font-bold rounded-2xl shadow-xl hover:bg-primary-dark transition-all text-center text-lg flex items-center justify-center gap-3"
                    >
                        <MessageCircle size={24} />
                        WhatsApp Now
                    </a>
                </div>
            </div>
        </div>
    </section>
);

const ContactPage = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white"
        >
            <ContactHero />
            <QuickContactStrata />
            <ContactForm />
            <LocationSection />
            <TrustStrip />
            <FinalCTAStrip />

            {/* Small Compliance Hook for Footer Alignment */}
            <div className="py-8 bg-slate-50 text-center border-t border-slate-100">
                <p className="text-slate-400 text-sm italic">
                    "Information on this website is intended for medical professionals and businesses only."
                </p>
            </div>
        </motion.div>
    );
};

export default ContactPage;
