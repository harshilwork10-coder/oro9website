const TechSecurity = () => {
    return (
        <section style={{ padding: '4rem 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
            <div className="container text-center">
                <h3 style={{ marginBottom: '2rem' }}>Powered by Modern Tech Stack</h3>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', opacity: 0.7 }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Next.js 16+</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>React 19</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>PostgreSQL</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Prisma</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>AWS S3</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Twilio</span>
                </div>
            </div>
        </section>
    );
};
export default TechSecurity;
