import { useRef, useEffect } from 'react';

const Hero = ({ onContact }) => {
    const videoRef = useRef(null);

    useEffect(() => {
        // Placeholder for when we have a video background
        // if(videoRef.current) videoRef.current.play();
    }, []);

    return (
        <section className="hero" style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: `
        linear-gradient(rgba(11, 11, 11, 0.8), rgba(11, 11, 11, 0.9)),
        url('https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80') center/cover
      `,
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Abstract Orange Glow */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '60vw',
                height: '60vw',
                background: 'radial-gradient(circle, rgba(255, 107, 0, 0.15) 0%, rgba(0,0,0,0) 70%)',
                pointerEvents: 'none'
            }}></div>

            <div className="container text-center" style={{ position: 'relative', zIndex: 10 }}>
                <h1 style={{
                    fontSize: '4rem',
                    fontWeight: '800',
                    marginBottom: '1.5rem',
                    letterSpacing: '-2px'
                }}>
                    The Comprehensive<br />
                    <span className="text-primary">Multi-Tenant POS</span> Ecosystem.
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--color-text-muted)',
                    maxWidth: '800px',
                    margin: '0 auto 2.5rem'
                }}>
                    Scale from a single storefront to 5,000+ locations. One Binary, Multiple Verticals.
                    Powering Liquor, Vape, Salon, Restaurant, and Retail operations.
                </p>
                <div className="flex justify-center" style={{ gap: '1rem' }}>
                    <button className="btn" style={{ fontSize: '1.2rem', padding: '1rem 3rem' }} onClick={onContact}>
                        Get Started
                    </button>
                    <button className="btn" style={{
                        background: 'transparent',
                        border: '1px solid var(--color-border)',
                        fontSize: '1.2rem',
                        padding: '1rem 3rem'
                    }} onClick={() => document.getElementById('verticals').scrollIntoView({ behavior: 'smooth' })}>
                        Explore Ecosystem
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
