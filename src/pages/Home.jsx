import React from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import StatsSection from '../components/StatsSection';
import BrandsMarquee from '../components/BrandsMarquee';
import CategoryGrid from '../components/CategoryGrid';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import FinalCTA from '../components/FinalCTA';

const Home = () => {
    return (
        <main>
            <Hero />
            <AboutSection />
            <StatsSection />
            <BrandsMarquee />
            <CategoryGrid />
            <WhyChooseUs />
            <Testimonials />
            <FinalCTA />
        </main>
    );
};

export default Home;
