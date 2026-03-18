import PageHeader from '../components/PageHeader';
import CompanyCard from '../components/CompanyCard';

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
    },
    {
        id: 'health',
        name: 'BizFusionX Health',
        category: 'Healthcare & Bio',
        description: 'Pioneering biotechnology research and managing a network of state-of-the-art medical facilities across three continents.',
        imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9db0c2075?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 'finance',
        name: 'BizFusionX Capital',
        category: 'Financial Services',
        description: 'Investment banking, wealth management, and strategic corporate financing supporting the entire group and external partners.',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
    },
    {
        id: 'auto',
        name: 'BizFusionX Mobility',
        category: 'Automotive & EV',
        description: 'Designing and manufacturing the next generation of electric vehicles, autonomous transit systems, and smart city transport solutions.',
        imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=2071&auto=format&fit=crop'
    }
];

export default function Companies() {
    return (
        <div className="companies-page">
            <PageHeader
                title="Our Subsidiaries"
                subtitle="Explore our diverse portfolio of industry-leading companies shaping the global economy."
                bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            />
            <section className="section container">
                <div className="company-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
                    {subsidiaries.map(sub => (
                        <CompanyCard key={sub.id} {...sub} />
                    ))}
                </div>
            </section>
        </div>
    );
}
