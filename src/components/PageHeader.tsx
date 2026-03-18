import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './PageHeader.css';

interface PageHeaderProps {
    title: string;
    subtitle: string;
    bgImage?: string;
}

export default function PageHeader({ title, subtitle, bgImage = 'https://images.unsplash.com/photo-1555507036-ab1d4075cfff?q=80&w=2081&auto=format&fit=crop' }: PageHeaderProps) {
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.page-header-stagger',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out', delay: 0.1 }
            );
        }, headerRef);

        return () => ctx.revert();
    }, [title]);

    return (
        <div className="page-header" ref={headerRef}>
            <div
                className="page-header-bg"
                style={{ backgroundImage: `url(${bgImage})` }}
            >
                <div className="page-header-overlay"></div>
            </div>
            <div className="container page-header-content">
                <h1 className="title-lg page-header-stagger" style={{ color: 'white' }}>{title}</h1>
                <p className="page-header-desc page-header-stagger" style={{ color: 'rgba(255,255,255,0.8)' }}>{subtitle}</p>
            </div>
        </div>
    );
}
