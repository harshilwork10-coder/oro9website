import { useState } from 'react';

const ContactForm = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you ${formData.name}! We will contact you at ${formData.email} shortly.`);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div style={{
            background: 'var(--color-surface)',
            padding: '2rem',
            borderRadius: '16px',
            border: '1px solid var(--color-border)'
        }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Get in Touch</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                <div className="form-group">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                    />
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                    />
                </div>

                <div className="form-group">
                    <label>Message</label>
                    <textarea
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Tell us about your franchise..."
                    ></textarea>
                </div>

                <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>
                    Send Message
                </button>

            </form>
            <style>{`
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .form-group label {
          font-size: 0.9rem;
          color: var(--color-text-muted);
        }
        .form-group input, .form-group textarea {
          background: var(--color-bg);
          border: 1px solid var(--color-border);
          padding: 0.8rem;
          border-radius: 6px;
          color: white;
          font-family: inherit;
        }
        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: var(--color-primary);
        }
      `}</style>
        </div>
    );
};

export default ContactForm;
