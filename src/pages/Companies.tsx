import PageHeader from '../components/PageHeader';
import CompanyCard from '../components/CompanyCard';
import bannerImg from '../assets/banner.jpg';

const subsidiaries = [
    {
        id: 'uppercrust',
        name: 'UpperCrust Patisserie',
        category: 'Flagship F&B',
        description: 'An elite culinary destination in Dhaka, offering world-class baked goods, artisanal breads, and a refined dining experience.',
        imageUrl: bannerImg
    }
];

export default function Companies() {
    return (
        <div className="companies-page">
            <PageHeader
                title="Our Divisions"
                subtitle="Explore the carefully curated portfolio of brands under Maatra Retail Ltd."
                bgImage="https://images.unsplash.com/photo-1555507036-ab1d4075cfff?q=80&w=2081&auto=format&fit=crop"
            />
            <section className="section container">
                <div className="company-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '3rem' }}>
                    {subsidiaries.map(sub => (
                        <div key={sub.id} style={{ height: '100%' }}>
                            <CompanyCard {...sub} />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
