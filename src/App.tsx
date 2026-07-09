/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PhilosophySection from './components/PhilosophySection';
import GallerySection from './components/GallerySection';
import PricingSection from './components/PricingSection';
import InquiryBuilder from './components/InquiryBuilder';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-volt selection:text-brand-dark font-sans scroll-smooth">
      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* HERO SECTION */}
        <HeroSection />

        {/* PHILOSOPHY & ABOUT SECTION */}
        <PhilosophySection />

        {/* GALLERY & INSTAGRAM INTEGRATION */}
        <GallerySection />

        {/* PRICING & SERVICES SECTION */}
        <PricingSection />

        {/* CUSTOM INTERACTIVE INQUIRY BUILDER */}
        <InquiryBuilder />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

