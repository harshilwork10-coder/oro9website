import { Monitor, Smartphone, LayoutGrid, Zap } from 'lucide-react';

const WhyOro9 = () => {
    return (
        <section id="why-oro9" style={{ padding: 'var(--spacing-section) 0', background: 'var(--color-surface)' }}>
            <div className="container">
                <h2 className="section-title">Why ORO 9?</h2>
                <p className="section-subtitle">
                    The only true All-in-One Ecosystem designed for the modern franchise.
                </p>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', marginTop: '4rem' }}>

                    <div className="why-card">
                        <div className="icon-box"><LayoutGrid size={32} /></div>
                        <h3>One Stop Shop</h3>
                        <p>Forget fragmented tools. We provide the Web App, Android POS, Kiosk, and Customer Display in one unified platform.</p>
                    </div>

                    <div className="why-card">
                        <div className="icon-box"><Monitor size={32} /></div>
                        <h3>Cross-Platform Harmony</h3>
                        <p>Start a transaction on the tablet, finish it on the web. Real-time sync across all devices ensures data is always accurate.</p>
                    </div>

                    <div className="why-card">
                        <div className="icon-box"><Zap size={32} /></div>
                        <h3>Future-Proof Tech</h3>
                        <p>Built on Next.js 16+, React 19, and Cloud PostgreSQL. Speed, security, and scalability are baked into the core.</p>
                    </div>

                </div>
            </div>
            <style>{`
        .why-card {
          padding: 2rem;
          border-radius: 12px;
          background: linear-gradient(145deg, #1e1e1e, #141414);
          border: 1px solid var(--color-border);
          transition: transform 0.3s ease;
        }
        .why-card:hover {
          transform: translateY(-5px);
          border-color: var(--color-primary);
        }
        .icon-box {
          color: var(--color-primary);
          margin-bottom: 1rem;
          background: rgba(255, 107, 0, 0.1);
          width: fit-content;
          padding: 10px;
          border-radius: 8px;
        }
        .why-card h3 {
          margin-bottom: 0.5rem;
          font-size: 1.25rem;
        }
        .why-card p {
          color: var(--color-text-muted);
          font-size: 0.95rem;
        }
      `}</style>
        </section>
    );
};

export default WhyOro9;
