import PageHeader from '../components/PageHeader';

export default function Contact() {
    return (
        <div className="contact-page">
            <PageHeader
                title="Connect With Us"
                subtitle="Reach out for partnerships, inquiries, and corporate relations."
                bgImage="https://images.unsplash.com/photo-1505935428862-770b6f24f629?q=80&w=2067&auto=format&fit=crop"
            />
            <section className="section container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
                <div className="contact-info" style={{ padding: '40px', background: '#1a1a1a', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                    <h2 className="title-md mb-4" style={{ marginBottom: '20px', color: 'var(--color-text)' }}>Corporate Office</h2>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '30px', fontSize: '1.1rem' }}>
                        House-116, Road-11 (4th floor)<br />
                        Block-E, Banani, Dhaka-1213
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <strong style={{ display: 'block', color: 'var(--color-text)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px', marginBottom: '4px' }}>General Inquiries</strong>
                            <a href="mailto:info@maatraretail.com" style={{ color: 'var(--color-primary)', fontWeight: '500' }}>info@maatraretail.com</a>
                        </div>
                        <div>
                            <strong style={{ display: 'block', color: 'var(--color-text)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px', marginBottom: '4px' }}>Media & Partnerships</strong>
                            <a href="mailto:partnerships@maatraretail.com" style={{ color: 'var(--color-primary)', fontWeight: '500' }}>partnerships@maatraretail.com</a>
                        </div>
                        <div>
                            <strong style={{ display: 'block', color: 'var(--color-text)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px', marginBottom: '4px' }}>Phone</strong>
                            <a href="tel:+8801700000000" style={{ color: 'var(--color-primary)', fontWeight: '500' }}>+880 (17) 0000-0000</a>
                        </div>
                    </div>
                </div>

                <div className="contact-form" style={{ padding: '40px', background: '#1a1a1a', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                    <h2 className="title-md" style={{ marginBottom: '30px', color: 'var(--color-text)' }}>Send an Inquiry</h2>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Full Name" style={{ padding: '16px', background: '#111111', border: '1px solid var(--color-border)', color: 'var(--color-text)', borderRadius: '4px', fontFamily: 'var(--font-body)', outline: 'none' }} />
                        <input type="email" placeholder="Email Address" style={{ padding: '16px', background: '#111111', border: '1px solid var(--color-border)', color: 'var(--color-text)', borderRadius: '4px', fontFamily: 'var(--font-body)', outline: 'none' }} />
                        <select style={{ padding: '16px', background: '#111111', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)', borderRadius: '4px', fontFamily: 'var(--font-body)', outline: 'none' }}>
                            <option>General Inquiry</option>
                            <option>Corporate Partnership</option>
                            <option>Vendor Relations</option>
                            <option>Careers</option>
                        </select>
                        <textarea placeholder="Your Message" rows={5} style={{ padding: '16px', background: '#111111', border: '1px solid var(--color-border)', color: 'var(--color-text)', borderRadius: '4px', fontFamily: 'var(--font-body)', resize: 'vertical', outline: 'none' }}></textarea>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Submit Message</button>
                    </form>
                </div>
            </section>
        </div>
    );
}
