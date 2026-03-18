import PageHeader from '../components/PageHeader';

export default function About() {
    return (
        <div className="about-page">
            <PageHeader
                title="Our Vision"
                subtitle="A heritage of crafting unparalleled retail and culinary destinations."
                bgImage="https://images.unsplash.com/photo-1542314986-caab2fb75b5b?q=80&w=2070&auto=format&fit=crop"
            />
            <section className="section container">
                <div className="section-header center">
                    <h2 className="title-md">Message from the <span className="solid-text-primary">Leadership</span></h2>
                </div>
                <div className="glass-panel" style={{ padding: '60px', maxWidth: '900px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--color-text-muted)', lineHeight: '1.8', border: 'none', background: 'transparent' }}>
                    <p style={{ marginBottom: '20px' }}>
                        "At Maatra Retail Ltd, our journey began with a simple yet profound vision: to elevate everyday experiences. Through UpperCrust Patisserie, we introduced Dhaka to a new echelon of culinary craftsmanship, blending authentic techniques with uncompromising quality."
                    </p>
                    <p style={{ marginBottom: '20px' }}>
                        "As we expand our portfolio into lifestyle and premium retail sectors, our foundational ethos remains unchanged. Every brand under the Maatra umbrella is designed to inspire, delight, and define a standard of excellence that resonates globally."
                    </p>
                    <p style={{ color: 'var(--color-text)', fontWeight: '600', marginTop: '40px', fontFamily: 'var(--font-heading)', fontSize: '1.2rem' }}>
                        — Managing Director, Maatra Retail Ltd.
                    </p>
                </div>
            </section>
        </div>
    );
}
