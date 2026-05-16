import { SlidersHorizontal, RotateCcw } from 'lucide-react';

export default function FilterBar({ filters, onFilterChange, onReset, resultCount }) {
  return (
    <div className="bg-white p-4 shadow-sm border border-gray-100 flex flex-col gap-4">
      <div className="flex items-center gap-2 pb-4 border-b border-gray-100 text-primary font-serif font-bold text-lg">
        <SlidersHorizontal className="w-5 h-5" />
        Filters
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {/* City Filter */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">City</label>
          <select 
            className="w-full p-2 border border-gray-200 rounded-none bg-transparent outline-none focus:border-accent text-sm font-sans"
            value={filters.city}
            onChange={(e) => onFilterChange('city', e.target.value)}
          >
            <option value="All">All Cities</option>
            <option value="Surat">Surat</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Pune">Pune</option>
            <option value="Ahmedabad">Ahmedabad</option>
          </select>
        </div>

        {/* Type Filter */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Type</label>
          <select 
            className="w-full p-2 border border-gray-200 rounded-none bg-transparent outline-none focus:border-accent text-sm font-sans"
            value={filters.type}
            onChange={(e) => onFilterChange('type', e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="Commercial">Commercial</option>
            <option value="Plot">Plot</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Status</label>
          <select 
            className="w-full p-2 border border-gray-200 rounded-none bg-transparent outline-none focus:border-accent text-sm font-sans"
            value={filters.status}
            onChange={(e) => onFilterChange('status', e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
          </select>
        </div>

        {/* Bedrooms Filter */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Bedrooms</label>
          <select 
            className="w-full p-2 border border-gray-200 rounded-none bg-transparent outline-none focus:border-accent text-sm font-sans"
            value={filters.bedrooms}
            onChange={(e) => onFilterChange('bedrooms', e.target.value)}
          >
            <option value="Any">Any</option>
            <option value="1BHK">1 BHK</option>
            <option value="2BHK">2 BHK</option>
            <option value="3BHK">3 BHK</option>
            <option value="4BHK+">4+ BHK</option>
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Sort By</label>
          <select 
            className="w-full p-2 border border-gray-200 rounded-none bg-transparent outline-none focus:border-accent text-sm font-sans"
            value={filters.priceSort}
            onChange={(e) => onFilterChange('priceSort', e.target.value)}
          >
            <option value="Newest">Newest First</option>
            <option value="Price: Low to High">Price: Low to High</option>
            <option value="Price: High to Low">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between mt-2 pt-4 border-t border-gray-100">
        <div className="text-sm font-sans text-muted">
          Showing <span className="font-bold text-primary">{resultCount}</span> properties
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-1.5 text-sm font-sans font-medium text-muted hover:text-primary transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset Filters
        </button>
      </div>
    </div>
  );
}
