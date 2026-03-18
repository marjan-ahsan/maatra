import PageHeader from '../components/PageHeader';

export default function About() {
    return (
        <div className="about-page">
            <PageHeader
                title="Our Legacy"
                subtitle="Two decades of pioneering scalable business frameworks and defining the standards of true corporate excellence."
                bgImage="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop"
            />
            <section className="section container">
                <div className="section-header center">
                    <h2 className="title-md">Message from the <span className="text-gradient">Chairman</span></h2>
                </div>
                <div className="glass-panel" style={{ padding: '60px', maxWidth: '900px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--color-text-muted)', lineHeight: '1.8' }}>
                    <p style={{ marginBottom: '20px' }}>
                        "At BizFusionX, we don't just participate in industries — we redefine them. From our early days as a nascent investment group to our current stature as a global conglomerate, our philosophy has always been centered around sustainable growth, integrity, and relentless innovation."
                    </p>
                    <p style={{ marginBottom: '20px' }}>
                        "Every subsidiary under the BizFusionX umbrella shares a common DNA: the pursuit of excellence and the commitment to driving value for our stakeholders and the communities we operate in."
                    </p>
                    <p style={{ color: 'var(--color-text)', fontWeight: '600', marginTop: '40px' }}>
                        — John Doe, Chairman & CEO
                    </p>
                </div>
            </section>
        </div>
    );
}
