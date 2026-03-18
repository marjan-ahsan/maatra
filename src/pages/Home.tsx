import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '../components/Hero';
import CompanyCard from '../components/CompanyCard';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const subsidiaries = [
    {
        id: 'tech',
        name: 'BizFusionX Technology',
        category: 'IT & Software',
        description: 'Providing bleeding-edge enterprise software solutions, AI integration, and digital transformation for global corporations.',
        imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 'energy',
        name: 'BizFusionX Energy',
        category: 'Renewable Resources',
        description: 'Leading the transition to sustainable energy with massive solar arrays, wind farms, and next-gen grid infrastructure.',
        imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 'real-estate',
        name: 'BizFusionX Real Estate',
        category: 'Development',
        description: 'Developing iconic commercial towers and sustainable luxury residential projects in major global hubs.',
        imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'
    }
];

export default function Home() {
    const coreRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate Section Titles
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

            // Animate the company cards
            gsap.fromTo(
                '.company-grid .company-card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.company-grid',
                        start: 'top 75%',
                    }
                }
            );

            // Parallax effect for "Core Values" background
            if (coreRef.current) {
                gsap.to('.core-bg-parallax', {
                    yPercent: 30,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: coreRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    }
                });
            }

        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="home-page">
            <Hero />

            {/* Companies Section */}
            <section className="section bg-dark">
                <div className="container">
                    <div className="section-header">
                        <h2 className="title-md">Our <span className="text-gradient">Subsidiaries</span></h2>
                        <p className="section-desc">A diversified portfolio delivering excellence across major industries worldwide.</p>
                    </div>

                    <div className="company-grid">
                        {subsidiaries.map(sub => (
                            <CompanyCard key={sub.id} {...sub} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Principles */}
            <section className="section core-section" ref={coreRef}>
                <div className="core-bg">
                    <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" alt="Corporate background" className="core-bg-parallax" />
                    <div className="core-overlay"></div>
                </div>
                <div className="container">
                    <div className="section-header center">
                        <h2 className="title-md">The <span className="text-gradient-primary">Pillars</span> of BizFusionX</h2>
                        <p className="section-desc text-center">Built on uncompromising standards and a vision for continuous evolution.</p>
                    </div>

                    <div className="core-grid">
                        <div className="core-card glass-panel">
                            <div className="core-icon-wrapper">🚀</div>
                            <h3 className="core-title">Innovation First</h3>
                            <p className="core-desc">Continuously pushing boundaries and redefining industry standards with futuristic tech and strategies.</p>
                        </div>
                        <div className="core-card glass-panel">
                            <div className="core-icon-wrapper">🌍</div>
                            <h3 className="core-title">Global Impact</h3>
                            <p className="core-desc">Creating scalable solutions that solve real-world problems while driving community ecosystems forward.</p>
                        </div>
                        <div className="core-card glass-panel">
                            <div className="core-icon-wrapper">⚖️</div>
                            <h3 className="core-title">Integrity Always</h3>
                            <p className="core-desc">Upholding the highest ethical business standards, transparency, and accountability across all operations.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-box glass-panel">
                        <h2 className="title-md">Ready to build the <span className="text-gradient-primary">future together?</span></h2>
                        <p className="cta-desc">Partner with a conglomerate that knows no bounds. Discover how BizFusionX can scale your vision.</p>
                        <button className="btn btn-primary mt-4">Contact Our Corporate Team</button>
                    </div>
                </div>
            </section>
        </div>
    );
}
