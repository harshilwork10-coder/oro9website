import { Home, Coffee, Scissors, Wine, ShoppingBag } from 'lucide-react';

const VerticalCard = ({ icon: Icon, title, description, features }) => (
    <div style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        padding: '2rem',
        borderRadius: '16px',
        transition: 'transform 0.3s ease, border-color 0.3s ease'
    }} className="vertical-card">
        <div style={{
            width: '60px',
            height: '60px',
            background: 'rgba(255, 107, 0, 0.1)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
            color: 'var(--color-primary)'
        }}>
            <Icon size={32} />
        </div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', minHeight: '3rem' }}>
            {description}
        </p>
        <ul style={{ listStyle: 'none' }}>
            {features.map((feature, idx) => (
                <li key={idx} style={{
                    marginBottom: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    color: '#eee',
                    fontSize: '0.9rem'
                }}>
                    <span style={{ color: 'var(--color-primary)', marginRight: '0.5rem' }}>•</span>
                    {feature}
                </li>
            ))}
        </ul>
    </div>
);

const Verticals = () => {
    const verticals = [
        {
            icon: Wine,
            title: "Liquor Stores",
            description: "Optimized for high-volume transactions with integrated compliance tools.",
            features: ["Age Verification", "Dual Pricing (Cash/Card)", "Inventory Tracking"]
        },
        {
            icon: ShoppingBag,
            title: "Vape Shops",
            description: "Manage complex product catalogs and regulatory requirements effortlessly.",
            features: ["Compliance Features", "Product Catalogs", "Smart Home Tiles"]
        },
        {
            icon: Scissors,
            title: "Salons & Barbers",
            description: "Service-oriented features for booking, scheduling, and client management.",
            features: ["Appointment Booking", "Service Catalog", "Employee Scheduling"]
        },
        {
            icon: Coffee,
            title: "Restaurants",
            description: "Streamline operations from menu management to table ordering.",
            features: ["Menu Management", "Table Ordering", "Split Payments"]
        },
        {
            icon: Home,
            title: "General Retail",
            description: "A robust solution for any retail environment, big or small.",
            features: ["Full POS Features", "Customer Loyalty", "Real-time Sales"]
        }
    ];

    return (
        <section id="verticals" style={{ padding: 'var(--spacing-section) 0' }}>
            <div className="container">
                <h2 className="section-title">One Binary. Multiple Verticals.</h2>
                <p className="section-subtitle">
                    ORO 9 utilizes a Single-App Multi-Vertical Strategy, allowing dynamic UI reconfiguration for any business type.
                </p>
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                    {verticals.map((v, i) => <VerticalCard key={i} {...v} />)}
                </div>
            </div>
        </section>
    );
};

export default Verticals;
