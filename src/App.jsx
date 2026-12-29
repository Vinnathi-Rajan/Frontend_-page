import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Founders from './components/Founders';
import PerformanceVideos from './components/PerformanceVideos';
import DanceClasses from './components/DanceClasses';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Events from './components/Events';
import InstagramSection from './components/InstagramSection';
import DemoRegistration from './components/DemoRegistration';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [preselectedClass, setPreselectedClass] = useState('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-ivory text-umber">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <About />
          <Founders />
          <PerformanceVideos />
          <DanceClasses onSelectClass={setPreselectedClass} />
          <WhyChooseUs />
          <Gallery />
          <Testimonials />
          <Events />
          <InstagramSection />
          <DemoRegistration preselectedClass={preselectedClass} />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
