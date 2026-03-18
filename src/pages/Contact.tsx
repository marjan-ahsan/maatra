import PageHeader from '../components/PageHeader';

export default function Contact() {
    return (
        <div className="contact-page">
            <PageHeader
                title="Global Reach"
                subtitle="Connect with our corporate headquarters or explore collaboration opportunities with our subsidiaries."
                bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
            />
            <section className="section container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
                <div className="contact-info glass-panel" style={{ padding: '40px' }}>
                    <h2 className="title-md mb-4" style={{ marginBottom: '20px' }}>Corporate HQ</h2>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '30px' }}>
                        BizFusionX Tower, 100 Innovation Avenue<br />
                        Financial District, Global City, GC 10001
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div>
                            <strong style={{ display: 'block', color: 'var(--color-text)' }}>General Inquiries</strong>
                            <a href="mailto:info@bizfusionx.com" style={{ color: 'var(--color-primary)' }}>info@bizfusionx.com</a>
                        </div>
                        <div>
                            <strong style={{ display: 'block', color: 'var(--color-text)' }}>Investor Relations</strong>
                            <a href="mailto:investors@bizfusionx.com" style={{ color: 'var(--color-primary)' }}>investors@bizfusionx.com</a>
                        </div>
                        <div>
                            <strong style={{ display: 'block', color: 'var(--color-text)' }}>Phone</strong>
                            <a href="tel:+18005550199" style={{ color: 'var(--color-primary)' }}>+1 (800) 555-0199</a>
                        </div>
                    </div>
                </div>

                <div className="contact-form glass-panel" style={{ padding: '40px' }}>
                    <h2 className="title-md" style={{ marginBottom: '30px' }}>Send a Message</h2>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Full Name" style={{ padding: '15px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '8px', fontFamily: 'var(--font-body)' }} />
                        <input type="email" placeholder="Corporate Email Address" style={{ padding: '15px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '8px', fontFamily: 'var(--font-body)' }} />
                        <select style={{ padding: '15px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--color-text-muted)', borderRadius: '8px', fontFamily: 'var(--font-body)' }}>
                            <option>General Inquiry</option>
                            <option>Partnership Proposal</option>
                            <option>Media & Press</option>
                            <option>Career Opportunities</option>
                        </select>
                        <textarea placeholder="Your Message" rows={5} style={{ padding: '15px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', borderRadius: '8px', fontFamily: 'var(--font-body)', resize: 'vertical' }}></textarea>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '15px' }}>Submit Inquiry</button>
                    </form>
                </div>
            </section>
        </div>
    );
}
