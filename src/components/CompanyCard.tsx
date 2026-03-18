import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './CompanyCard.css';

interface CompanyCardProps {
    id: string;
    name: string;
    category: string;
    description: string;
    imageUrl: string;
}

export default function CompanyCard({ id, name, category, description, imageUrl }: CompanyCardProps) {
    return (
        <div className="company-card group glass-panel">
            <div className="company-img-wrapper">
                <img src={imageUrl} alt={name} className="company-img" />
                <div className="company-category">{category}</div>
            </div>
            <div className="company-content">
                <h3 className="company-name">{name}</h3>
                <p className="company-desc">{description}</p>
                <Link to={`/companies/${id}`} className="company-link">
                    Explore Subsidiary <ArrowUpRight className="link-icon" size={18} />
                </Link>
            </div>
        </div>
    );
}
