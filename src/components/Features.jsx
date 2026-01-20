import { ShieldCheck, WifiOff, RefreshCw, Smartphone } from 'lucide-react';

const Features = () => {
    return (
        <section id="features" style={{ padding: 'var(--spacing-section) 0' }}>
            <div className="container">
                <h2 className="section-title">Core Capability</h2>
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', marginTop: '3rem' }}>

                    <div className="feature-item">
                        <WifiOff size={40} className="text-primary" style={{ marginBottom: '1rem' }} />
                        <h3>Hybrid Persistence</h3>
                        <p style={{ color: 'var(--color-text-muted)' }}>
                            Works seamlessly offline. Cloud PostgreSQL backbone with local SQLite caching ensures you never stop selling.
                        </p>
                    </div>

                    <div className="feature-item">
                        <ShieldCheck size={40} className="text-primary" style={{ marginBottom: '1rem' }} />
                        <h3>Hardened Security</h3>
                        <p style={{ color: 'var(--color-text-muted)' }}>
                            Transaction Immutability, unified AuditLog, and strict Role-Based Access Control (RBAC).
                        </p>
                    </div>

                    <div className="feature-item">
                        <Smartphone size={40} className="text-primary" style={{ marginBottom: '1rem' }} />
                        <h3>Cross-Platform</h3>
                        <p style={{ color: 'var(--color-text-muted)' }}>
                            Native Android POS, Web Dashboard, and Customer Kiosks. All connected in real-time.
                        </p>
                    </div>

                    <div className="feature-item">
                        <RefreshCw size={40} className="text-primary" style={{ marginBottom: '1rem' }} />
                        <h3>Real-Time Sync</h3>
                        <p style={{ color: 'var(--color-text-muted)' }}>
                            Instant updates across all terminals. Smart Home Tiles for dynamic product suggestions.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Features;
