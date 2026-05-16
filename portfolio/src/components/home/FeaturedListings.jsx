import { Link } from 'react-router-dom';
import PropertyCard from '../listings/PropertyCard';
import listingsData from '../../data/listings.json';
import { ArrowRight } from 'lucide-react';

export default function FeaturedListings() {
  const featured = listingsData.filter(p => p.featured).slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Featured Properties</h2>
            <p className="text-muted font-sans max-w-2xl">
              Handpicked selection of premium properties offering exceptional value and unparalleled luxury.
            </p>
          </div>
          <Link 
            to="/listings" 
            className="inline-flex items-center text-primary font-medium hover:text-accent transition-colors shrink-0"
          >
            View All Properties <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
