import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../components/Hero';
import CompanyCard from '../components/CompanyCard';
import bannerImg from '../assets/banner.jpg';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const subsidiaries = [
    {
        id: 'uppercrust',
        name: 'UpperCrust Patisserie',
        category: 'Flagship F&B',
        description: 'An elite culinary destination in Dhaka, offering world-class baked goods, artisanal breads, and a refined dining experience.',
        imageUrl: bannerImg
    }
];

export default function Home() {
    useEffect(() => {
        const ctx = gsap.context(() => {
            // Fade up section headers
            gsap.utils.toArray('.section-header').forEach((header: any) => {
                gsap.fromTo(
                    header,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: header,
                            start: 'top 80%',
                        }
                    }
                );
            });

        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="home-page">
            <Hero />

            {/* Companies Section */}
            <section className="horizontal-section">
                <div className="container" style={{ paddingBottom: '20px' }}>
                    <div className="section-header">
                        <h2 className="title-md">Our <span className="solid-text-primary">Portfolio</span></h2>
                        <p className="section-desc">From our flagship patisserie to expansive retail ventures, experience the Maatra standard.</p>
                    </div>
                </div>

                <div className="scroll-wrapper">
                    <div className="horizontal-list">
                        {subsidiaries.map(sub => (
                            <div className="horizontal-item" key={sub.id}>
                                <CompanyCard {...sub} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Principles */}
            <section className="section core-section" style={{ backgroundColor: 'var(--color-bg-light)' }}>
                <div className="container">
                    <div className="section-header center">
                        <h2 className="title-md">The <span className="solid-text-primary">Philosophy</span></h2>
                        <p className="section-desc text-center">We believe true luxury is a blend of unmatched quality and timeless aesthetics.</p>
                    </div>

                    <div className="core-grid">
                        <div className="core-card">
                            <h3 className="core-title">Exquisite Craftsmanship</h3>
                            <p className="core-desc">Whether baking a croissant or designing a retail space, every detail is meticulously perfected.</p>
                        </div>
                        <div className="core-card">
                            <h3 className="core-title">Curated Experiences</h3>
                            <p className="core-desc">We go beyond transactions; we build environments and products that elevate everyday living.</p>
                        </div>
                        <div className="core-card">
                            <h3 className="core-title">Sustainable Expansion</h3>
                            <p className="core-desc">Growing our portfolio purposefully ensures that our high standards scale seamlessly.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-box">
                        <h2 className="title-md">Venture into the <span className="solid-text-primary">Extraordinary.</span></h2>
                        <p className="cta-desc">Discover partnership opportunities with one of the region's fastest-growing retail groups.</p>
                        <button className="btn btn-primary mt-4">Contact Corporate Office</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
