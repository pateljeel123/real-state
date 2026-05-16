import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import PropertyCard from '../components/listings/PropertyCard';
import FilterBar from '../components/listings/FilterBar';
import listingsData from '../data/listings.json';
import { motion } from 'framer-motion';
import { FileSearch } from 'lucide-react';

export default function ListingsPage() {
  const location = useLocation();
  
  // Parse query params for initial state
  const queryParams = new URLSearchParams(location.search);
  const initialCity = queryParams.get('city') || 'All';
  const initialType = queryParams.get('type') || 'All';

  const [filters, setFilters] = useState({
    city: initialCity,
    type: initialType,
    status: 'All',
    bedrooms: 'Any',
    priceSort: 'Newest'
  });

  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const filteredListings = useMemo(() => {
    let result = [...listingsData];

    if (filters.city !== 'All') {
      result = result.filter(item => item.city === filters.city);
    }
    if (filters.type !== 'All') {
      result = result.filter(item => item.type === filters.type);
    }
    if (filters.status !== 'All') {
      result = result.filter(item => item.status === filters.status);
    }
    if (filters.bedrooms !== 'Any') {
      if (filters.bedrooms === '4BHK+') {
        result = result.filter(item => item.beds >= 4);
      } else {
        const bedCount = parseInt(filters.bedrooms);
        result = result.filter(item => item.beds === bedCount);
      }
    }

    // Sorting
    if (filters.priceSort === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.priceSort === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    } // 'Newest' just keeps default array order (assuming JSON is newest first)

    return result;
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      city: 'All',
      type: 'All',
      status: 'All',
      bedrooms: 'Any',
      priceSort: 'Newest'
    });
  };

  return (
    <div className="pt-24 pb-20 bg-bg min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-primary mb-2">All Properties</h1>
          <p className="text-muted font-sans">Home &gt; Properties</p>
        </div>

        {/* Filter Bar */}
        <FilterBar 
          filters={filters} 
          onFilterChange={handleFilterChange} 
          onReset={resetFilters}
          resultCount={filteredListings.length}
        />

        {/* Grid/List Properties */}
        {filteredListings.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8"
          >
            {filteredListings.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
              <FileSearch className="w-10 h-10 text-muted" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-primary mb-2">No properties found</h3>
            <p className="text-muted font-sans">Try adjusting your filters or search criteria.</p>
            <button 
              onClick={resetFilters}
              className="mt-6 px-6 py-2 bg-primary text-white font-sans text-sm hover:bg-primary/90 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
