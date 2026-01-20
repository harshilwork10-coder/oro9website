import { Mail, MapPin } from 'lucide-react';
import ContactForm from './ContactForm';

const Footer = () => {
    return (
        <footer style={{ background: '#050505', padding: '5rem 0 2rem' }}>
            <div className="container">
                <div className="footer-layout">

                    <div style={{ maxWidth: '400px' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: 1 }}>
                            Ready to <span className="text-primary">Scale?</span>
                        </h2>
                        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                            Join the ecosystem that powers the future of retail. No fragmentation, just growth.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <a href="mailto:mike@oro9app.com" className="contact-link">
                                <Mail size={20} className="text-primary" />
                                mike@oro9app.com
                            </a>
                            <div className="contact-link">
                                <MapPin size={20} className="text-primary" />
                                6262 Nugget Cir, Hanover Park, IL 60133
                            </div>
                        </div>
                    </div>

                    <div style={{ flex: 1, maxWidth: '500px' }}>
                        <ContactForm />
                    </div>

                </div>

                <div className="text-center" style={{
                    marginTop: '4rem',
                    paddingTop: '2rem',
                    borderTop: '1px solid #222',
                    color: '#555',
                    fontSize: '0.9rem'
                }}>
                    &copy; {new Date().getFullYear()} Oro POS Systems. All Rights Reserved.
                </div>
            </div>
            <style>{`
        .footer-layout {
          display: flex;
          justify-content: space-between;
          gap: 4rem;
          flex-wrap: wrap;
        }
        .contact-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: #ccc;
          font-size: 1.1rem;
          transition: color 0.2s;
        }
        .contact-link:hover {
          color: var(--color-primary);
        }
        @media (max-width: 768px) {
          .footer-layout {
            flex-direction: column;
          }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
