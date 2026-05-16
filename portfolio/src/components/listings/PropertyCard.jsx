import { Link } from 'react-router-dom';
import { BedDouble, Bath, Square, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PropertyCard({ property }) {
  const isForSale = property.status === 'For Sale';

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 group overflow-hidden"
    >
      <Link to={`/listings/${property.id}`} className="block relative overflow-hidden aspect-[4/3]">
        <img 
          src={property.images[0]} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider text-white ${isForSale ? 'bg-primary' : 'bg-accent'}`}>
            {property.status}
          </span>
          {property.featured && (
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-white bg-red-600">
              Featured
            </span>
          )}
        </div>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <div className="text-2xl font-serif font-bold drop-shadow-md">{property.priceLabel}</div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
      </Link>
      
      <div className="p-6">
        <h3 className="text-xl font-serif font-bold text-primary mb-2 line-clamp-1">
          <Link to={`/listings/${property.id}`} className="hover:text-accent transition-colors">
            {property.title}
          </Link>
        </h3>
        <div className="flex items-center text-muted mb-6 text-sm font-sans">
          <MapPin className="w-4 h-4 mr-1 shrink-0" />
          <span className="truncate">{property.address}</span>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-sm font-sans text-muted">
          {property.beds > 0 ? (
            <div className="flex items-center gap-1.5 tooltip" title="Bedrooms">
              <BedDouble className="w-4 h-4 text-primary" />
              <span>{property.beds} Beds</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <Square className="w-4 h-4 text-primary" />
              <span>Space</span>
            </div>
          )}
          
          <div className="flex items-center gap-1.5 tooltip" title="Bathrooms">
            <Bath className="w-4 h-4 text-primary" />
            <span>{property.baths} Baths</span>
          </div>
          
          <div className="flex items-center gap-1.5 tooltip" title="Square Footage">
            <Square className="w-4 h-4 text-primary" />
            <span>{property.sqft} sqft</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
