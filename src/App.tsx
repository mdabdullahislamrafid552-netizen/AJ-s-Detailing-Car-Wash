/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import Services from './components/Services';
import Packages from './components/Packages';
import ParallaxBreak from './components/ParallaxBreak';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileCTA from './components/MobileCTA';

export default function App() {
  return (
    <main className="bg-black min-h-screen text-white overflow-x-hidden">
      <Cursor />
      <Navbar />
      <Hero />
      <TrustBanner />
      <Services />
      <Packages />
      <ParallaxBreak />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <MobileCTA />
    </main>
  );
}
