import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import storefrontImg from '../assets/storefront.jpg';
import './Hero.css';

export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Intro animation
            gsap.fromTo(
                '.hero-stagger',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
            );

            gsap.fromTo(
                '.hero-media-img',
                { scale: 1.1, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out', delay: 0.4 }
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="hero" ref={heroRef}>
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="hero-badge hero-stagger">
                        <span className="badge-dot"></span>
                        A Premium Business Group
                    </div>
                    <h1 className="title-xl hero-stagger" style={{ color: 'var(--color-text)' }}>
                        Excellence in <br />
                        <span className="solid-text-primary">Retail & Culinary.</span>
                    </h1>
                    <p className="hero-desc hero-stagger">
                        Maatra Retail Ltd. curates and scales exceptional brands. As the proud parent of UpperCrust Patisserie, we are engineers of taste, elegance, and visionary business models.
                    </p>
                    <div className="hero-actions hero-stagger">
                        <button className="btn btn-primary">
                            Our Vision <ArrowRight size={20} />
                        </button>
                    </div>
                </div>

                <div className="hero-media">
                    <div className="hero-media-wrapper hero-stagger">
                        <img
                            src={storefrontImg}
                            alt="UpperCrust Storefront"
                            className="hero-media-img"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
