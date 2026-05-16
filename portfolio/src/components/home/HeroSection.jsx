import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function HeroSection() {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.append('city', location);
    if (type) params.append('type', type);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}
      >
        <div className="absolute inset-0 bg-primary/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center text-white mt-16">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight mb-6"
        >
          Find Your <span className="text-accent italic">Dream</span> Property
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl font-sans mb-12 max-w-2xl mx-auto text-gray-200"
        >
          Discover exclusive luxury homes, premium apartments, and commercial spaces with expert guidance.
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="max-w-4xl mx-auto bg-white rounded-none md:rounded-full p-2 shadow-2xl"
        >
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="w-full md:w-1/3 px-4 py-3">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 text-left">Location</label>
              <select 
                className="w-full bg-transparent text-text font-sans font-medium outline-none appearance-none cursor-pointer"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="">All Locations</option>
                <option value="Surat">Surat</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Pune">Pune</option>
                <option value="Ahmedabad">Ahmedabad</option>
              </select>
            </div>
            
            <div className="w-full md:w-1/3 px-4 py-3">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 text-left">Property Type</label>
              <select 
                className="w-full bg-transparent text-text font-sans font-medium outline-none appearance-none cursor-pointer"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="">Any Type</option>
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Commercial">Commercial</option>
                <option value="Plot">Plot</option>
              </select>
            </div>

            <div className="w-full md:w-1/3 p-2">
              <button 
                type="submit"
                className="w-full h-12 bg-accent hover:bg-accent/90 text-white font-sans font-medium flex items-center justify-center gap-2 transition-colors rounded-none md:rounded-full"
              >
                <Search className="w-5 h-5" />
                Search Properties
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
