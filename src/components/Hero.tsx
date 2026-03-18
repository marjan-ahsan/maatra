import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const mediaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Intro animation
            gsap.fromTo(
                '.hero-stagger',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out', delay: 0.2 }
            );

            // Media float animation
            gsap.to('.hero-media-wrapper', {
                y: -20,
                duration: 4,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1
            });

            // Background particle rotation
            gsap.to('.bg-glow', {
                rotate: 360,
                duration: 50,
                ease: 'linear',
                repeat: -1
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="hero" ref={heroRef}>
            <div className="hero-bg">
                <div className="bg-glow glow-1"></div>
                <div className="bg-glow glow-2"></div>
                <div className="grid-overlay"></div>
            </div>

            <div className="container hero-container">
                <div className="hero-content" ref={textRef}>
                    <div className="hero-badge hero-stagger">
                        <span className="badge-dot"></span>
                        A Global Business Conglomerate
                    </div>
                    <h1 className="title-xl hero-stagger">
                        Shaping the <br />
                        <span className="text-gradient-primary">Future of Industry.</span>
                    </h1>
                    <p className="hero-desc hero-stagger">
                        BizFusionX represents a portfolio of industry-leading companies spanning technology, energy, real estate, and healthcare. We engineer sustainable solutions for a rapidly evolving world.
                    </p>
                    <div className="hero-actions hero-stagger">
                        <button className="btn btn-primary">
                            Explore Our Ventures <ArrowRight size={20} />
                        </button>
                        <button className="btn btn-outline">
                            Corporate Overview
                        </button>
                    </div>

                    <div className="hero-stats hero-stagger">
                        <div className="stat-item">
                            <span className="stat-value">25+</span>
                            <span className="stat-label">Years of Legacy</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">14</span>
                            <span className="stat-label">Global Subsidiaries</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">120+</span>
                            <span className="stat-label">Countries Served</span>
                        </div>
                    </div>
                </div>

                <div className="hero-media" ref={mediaRef}>
                    <div className="hero-media-wrapper hero-stagger">
                        <div className="glass-panel media-panel main-panel">
                            <img
                                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                                alt="Corporate Tower"
                                className="media-img"
                            />
                            <div className="panel-overlay">
                                <div className="panel-text">Global Headquarters</div>
                            </div>
                        </div>
                        <div className="glass-panel media-panel side-panel panel-left">
                            <img
                                src="https://images.unsplash.com/photo-1541889812484-bc92d113cbb8?q=80&w=1965&auto=format&fit=crop"
                                alt="Tech Innovations"
                                className="media-img"
                            />
                        </div>
                        <div className="glass-panel media-panel side-panel panel-right">
                            <img
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                                alt="Corporate Culture"
                                className="media-img"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
