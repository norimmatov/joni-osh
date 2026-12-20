import React from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import Locations from './components/Locations';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import StickyBar from './components/StickyBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { KazansLive } from './components/KazansLive';
import { SignatureCombo } from './components/SignatureCombo';
import './index.css';

const App = (): JSX.Element => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#FAF9F6] text-[#06402B] font-sans">
        <Navbar />
        <Hero />
        <KazansLive />
        <SignatureCombo />
        <section id="locations">
          <Locations />
        </section>
        <section id="reviews">
          <Reviews />
        </section>
        <Footer />
        <StickyBar />
      </div>
    </LanguageProvider>
  );
};

export default App;