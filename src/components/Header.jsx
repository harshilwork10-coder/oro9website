import { useState, useEffect } from 'react';
import logo from '../assets/oro9_final_logo.jpg';

const Header = ({ onContact }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            padding: scrolled ? '1rem 0' : '1.5rem 0',
            background: scrolled ? 'rgba(11, 11, 11, 0.95)' : 'transparent',
            backdropFilter: 'blur(10px)',
            zIndex: 100,
            borderBottom: scrolled ? '1px solid var(--color-border)' : 'none',
            transition: 'all 0.3s ease'
        }}>
            <div className="container flex justify-between items-center">
                {/* Logo */}
                <div style={{
                    fontSize: '2rem',
                    fontWeight: '900',
                    letterSpacing: '-1px',
                    display: 'flex',
                    alignItems: 'center'
                }}>
                    <img
                        src={logo}
                        alt="ORO 9"
                        style={{ height: '60px', display: 'block', borderRadius: '8px' }}
                    />
                </div>

                <div className="flex items-center" style={{ gap: '2.5rem' }}>
                    <a href="#why-oro9" className="nav-link">Why ORO 9</a>
                    <a href="#ecosystem" className="nav-link">Ecosystem</a>
                    <a href="#multistore" className="nav-link">Multistore</a>
                    <button onClick={onContact} className="btn">Contact Us</button>
                </div>
            </div>
            <style>{`
        .nav-link {
          font-weight: 500;
          font-size: 0.95rem;
          opacity: 0.8;
          color: white;
          text-decoration: none;
        }
        .nav-link:hover {
          opacity: 1;
          color: var(--color-primary);
        }
      `}</style>
        </nav>
    );
};

export default Header;
