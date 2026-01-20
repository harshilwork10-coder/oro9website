import { Layers, Server, Store, User } from 'lucide-react';

const EcosystemHierarchy = () => {
    return (
        <section id="ecosystem" style={{ padding: 'var(--spacing-section) 0', background: 'var(--color-surface)' }}>
            <div className="container">
                <h2 className="section-title">Multi-Tenant Hierarchy</h2>
                <p className="section-subtitle">
                    Built to scale. ORO 9's 4-Tier architecture ensures deep management and operational insights.
                </p>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2rem',
                    marginTop: '4rem',
                    position: 'relative'
                }}>
                    {/* Connector Line */}
                    <div style={{
                        position: 'absolute',
                        top: '0',
                        bottom: '0',
                        left: '50%',
                        width: '2px',
                        background: 'linear-gradient(to bottom, var(--color-primary), rgba(255, 107, 0, 0.2))',
                        transform: 'translateX(-50%)',
                        zIndex: 0
                    }}></div>

                    <div className="tier-card" style={cardStyle}>
                        <div style={iconBoxStyle}><Server size={24} /></div>
                        <div>
                            <h3 style={{ color: 'var(--color-primary)' }}>PROVIDER (ORO 9)</h3>
                            <p style={{ fontSize: '0.9rem' }}>Platform Root & System Admin</p>
                        </div>
                    </div>

                    <div className="tier-card" style={cardStyle}>
                        <div style={iconBoxStyle}><Layers size={24} /></div>
                        <div>
                            <h3 style={{ color: 'white' }}>FRANCHISOR</h3>
                            <p style={{ fontSize: '0.9rem' }}>Brand Owner & Catalog Config</p>
                        </div>
                    </div>

                    <div className="tier-card" style={cardStyle}>
                        <div style={iconBoxStyle}><Store size={24} /></div>
                        <div>
                            <h3 style={{ color: 'white' }}>FRANCHISE</h3>
                            <p style={{ fontSize: '0.9rem' }}>Business Entity Management</p>
                        </div>
                    </div>

                    <div className="tier-card" style={cardStyle}>
                        <div style={iconBoxStyle}><User size={24} /></div>
                        <div>
                            <h3 style={{ color: 'white' }}>LOCATION</h3>
                            <p style={{ fontSize: '0.9rem' }}>Physical Store & POS Terminals</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const cardStyle = {
    background: 'var(--color-bg)',
    border: '1px solid var(--color-border)',
    padding: '1.5rem 3rem',
    borderRadius: '100px',
    textAlign: 'center',
    width: '100%',
    maxWidth: '500px',
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
};

const iconBoxStyle = {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    background: 'var(--color-surface)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'var(--color-primary)',
    border: '1px solid var(--color-border)'
}

export default EcosystemHierarchy;
