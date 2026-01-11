import React from 'react';
import { Helmet } from 'react-helmet';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import SocialSection from './components/SocialSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <>
      <Helmet>
        <title>Parangi Suresh - Web Developer & Cyber Security Expert</title>
        <meta 
          name="description" 
          content="Portfolio of Parangi Suresh, a skilled Web Developer and Cyber Security Expert specializing in React, JavaScript, Node.js, Network Security, and Ethical Hacking." 
        />
      </Helmet>
      
      <div className="min-h-screen bg-gray-900">
        <HeroSection />
        <SkillsSection />
        <SocialSection />
        <ContactSection />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;