import React from 'react';
import { motion } from 'framer-motion';

const BrandsMarquee = () => {
    // Placeholder brand names
    const brands = [
        "MACLEODS", "MANKIND", "OMNI", "H&H", "LAPRISTINE", "SHIELD",
        "FOURTS", "BIOMICRON", "AUROB INDO", "BINTON", "REGALIZ SUNRISE",
        "SEAGULL", "AKUMENTIS", "DWD", "CANIXA", "GALDERMA", "HBC",
        "DELCURE", "LM", "GENKOMAX", "AUSTRA", "NOVAKIND", "MORPEN"
    ];

    const duplicatedBrands = [...brands, ...brands];

    return (
        <section id="brands" className="py-20 bg-medical-bg overflow-hidden">
            <div className="container mx-auto px-4 text-center mb-12">
                <h2 className="text-xl font-bold text-slate-400 uppercase tracking-widest mb-4">
                    Trusted Partners
                </h2>
                <p className="text-3xl font-display font-bold text-primary">
                    We work with leading pharmaceutical brands
                </p>
            </div>

            <div className="relative flex overflow-x-hidden group">
                <motion.div
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="flex whitespace-nowrap py-10"
                >
                    {duplicatedBrands.map((brand, index) => (
                        <div
                            key={index}
                            className="mx-8 md:mx-16 flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                        >
                            <div className="w-32 h-16 md:w-48 md:h-24 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-4">
                                <span className="text-2xl font-display font-black text-slate-300 group-hover:text-primary transition-colors italic">
                                    {brand}
                                </span>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default BrandsMarquee;
