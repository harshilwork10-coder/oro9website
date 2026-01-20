import { Globe, BarChart3, Settings } from 'lucide-react';

const Multistore = () => {
    return (
        <section id="multistore" style={{ padding: 'var(--spacing-section) 0' }}>
            <div className="container">
                <div className="flex" style={{ flexWrap: 'wrap', alignItems: 'center', gap: '4rem' }}>

                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <h2 style={{
                            fontSize: '3rem',
                            lineHeight: 1.1,
                            marginBottom: '1.5rem',
                            backgroundImage: 'linear-gradient(45deg, #fff, #666)',
                            backgroundClip: 'text',
                            color: 'transparent'
                        }}>
                            Manage 5,000+ Stores<br />
                            <span className="text-primary">As Easily As One.</span>
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                            Deep hierarchical management designed for massive franchise operations. Control everything from the brand layer down to the individual shelf.
                        </p>

                        <div className="feature-list">
                            <div className="item">
                                <Globe className="icon" />
                                <div>
                                    <h4>Centralized Catalog</h4>
                                    <p>Push updates to all locations instantly. Maintain brand consistency effortlessly.</p>
                                </div>
                            </div>
                            <div className="item">
                                <BarChart3 className="icon" />
                                <div>
                                    <h4>Hierarchical Reporting</h4>
                                    <p>Drill down from Brand > Region > Franchise > Store level analytics.</p>
                                </div>
                            </div>
                            <div className="item">
                                <Settings className="icon" />
                                <div>
                                    <h4>Granular Control</h4>
                                    <p>Configure feature flags specifically for a Station, Location, LLC, or HQ.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{
                        flex: 1,
                        minWidth: '300px',
                        background: 'linear-gradient(135deg, #222, #000)',
                        borderRadius: '24px',
                        padding: '2rem',
                        border: '1px solid var(--color-border)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                    }}>
                        {/* Abstract visual representing dashboard/map */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '1rem',
                            textAlign: 'center'
                        }}>
                            <div className="stat-card">
                                <div className="val text-primary">5,420</div>
                                <div className="label">Active Stores</div>
                            </div>
                            <div className="stat-card">
                                <div className="val">$12.4M</div>
                                <div className="label">Daily Volume</div>
                            </div>
                            <div className="stat-card" style={{ gridColumn: 'span 2' }}>
                                <div className="val">99.99%</div>
                                <div className="label">Uptime Guarantee</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <style>{`
        .feature-list {
           display: flex;
           flex-direction: column;
           gap: 1.5rem;
        }
        .feature-list .item {
          display: flex;
          gap: 1rem;
        }
        .feature-list .icon {
          color: var(--color-primary);
          flex-shrink: 0;
        }
        .feature-list h4 { margin-bottom: 0.2rem; }
        .feature-list p { font-size: 0.9rem; color: var(--color-text-muted); }
        
        .stat-card {
           background: rgba(255,255,255,0.05);
           padding: 1.5rem;
           borderRadius: 12px;
        }
        .stat-card .val {
          font-size: 2rem;
          font-weight: 800;
          color: white;
        }
        .stat-card .label {
          font-size: 0.9rem;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
      `}</style>
        </section>
    );
};

export default Multistore;
