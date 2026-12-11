import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import FeaturedProjects from '../components/FeaturedProjects';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Certifications from '../components/Certifications';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-dvh flex flex-col bg-[#0d1117] text-[#f0f6fc]">
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <FeaturedProjects />
        <Skills />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
