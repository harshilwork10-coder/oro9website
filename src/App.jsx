import { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyOro9 from './components/WhyOro9';
import Verticals from './components/Verticals';
import Multistore from './components/Multistore';
import EcosystemHierarchy from './components/EcosystemHierarchy';
import Features from './components/Features';
import TechSecurity from './components/TechSecurity';
import Footer from './components/Footer';

function App() {
  const contactRef = useRef(null);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Header onContact={scrollToContact} />

      <main>
        <Hero onContact={scrollToContact} />
        <WhyOro9 />
        <Multistore />
        <Verticals />
        <EcosystemHierarchy />
        <Features />
        <TechSecurity />
      </main>

      <div ref={contactRef}>
        <Footer />
      </div>
    </div>
  );
}

export default App;
