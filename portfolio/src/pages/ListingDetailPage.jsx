import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { MapPin, BedDouble, Bath, Square, Calendar, Car, Check, Phone, MessageCircle, ArrowLeft } from 'lucide-react';
import listingsData from '../data/listings.json';
import agentData from '../data/agent.json';
import { motion } from 'framer-motion';

export default function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = listingsData.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!property) {
    return (
      <div className="pt-32 pb-20 text-center min-h-[60vh]">
        <h2 className="text-3xl font-serif text-primary mb-4">Property Not Found</h2>
        <button onClick={() => navigate('/listings')} className="text-accent underline">Back to Listings</button>
      </div>
    );
  }

  const isForSale = property.status === 'For Sale';

  return (
    <div className="pt-24 pb-20 bg-bg min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Breadcrumb & Back */}
        <div className="mb-6 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="flex items-center text-muted hover:text-primary transition-colors font-sans text-sm">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </button>
          <div className="text-sm font-sans text-muted">
            <Link to="/">Home</Link> &gt; <Link to="/listings">Properties</Link> &gt; {property.title}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Details */}
          <div className="w-full lg:w-2/3">
            
            {/* Header */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider text-white ${isForSale ? 'bg-primary' : 'bg-accent'}`}>
                  {property.status}
                </span>
                <span className="text-sm font-sans text-muted px-3 py-1 border border-gray-200">
                  {property.type}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                {property.title}
              </h1>
              <div className="flex items-center text-muted font-sans mb-6">
                <MapPin className="w-5 h-5 mr-1.5 text-accent" />
                <span className="text-lg">{property.address}</span>
              </div>
              <div className="text-3xl md:text-4xl font-serif font-bold text-accent">
                {property.priceLabel}
              </div>
            </div>

            {/* Gallery */}
            <div className="mb-12">
              <div className="aspect-[16/9] mb-4 overflow-hidden bg-gray-100 border border-gray-200">
                <motion.img 
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  src={property.images[activeImage]} 
                  alt={property.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {property.images.map((img, index) => (
                  <button 
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`shrink-0 w-24 md:w-32 aspect-video border-2 transition-all ${
                      activeImage === index ? 'border-accent opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${index}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Key Info Strip */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 py-6 border-y border-gray-200 mb-12 bg-white px-6">
              <div className="flex flex-col items-center justify-center text-center">
                <BedDouble className="w-6 h-6 text-primary mb-2" />
                <span className="text-sm font-sans text-muted">Bedrooms</span>
                <span className="font-bold text-primary">{property.beds || '-'}</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <Bath className="w-6 h-6 text-primary mb-2" />
                <span className="text-sm font-sans text-muted">Bathrooms</span>
                <span className="font-bold text-primary">{property.baths || '-'}</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <Square className="w-6 h-6 text-primary mb-2" />
                <span className="text-sm font-sans text-muted">Square Ft.</span>
                <span className="font-bold text-primary">{property.sqft}</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <Calendar className="w-6 h-6 text-primary mb-2" />
                <span className="text-sm font-sans text-muted">Year Built</span>
                <span className="font-bold text-primary">{property.yearBuilt || '-'}</span>
              </div>
              <div className="flex flex-col items-center justify-center text-center">
                <Car className="w-6 h-6 text-primary mb-2" />
                <span className="text-sm font-sans text-muted">Parking</span>
                <span className="font-bold text-primary">{property.parking || '-'}</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-12">
              <h3 className="text-2xl font-serif font-bold text-primary mb-6">Property Description</h3>
              <p className="font-sans text-muted leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="mb-12">
              <h3 className="text-2xl font-serif font-bold text-primary mb-6">Amenities & Features</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-sans text-text">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Agent Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-24">
              
              {/* Agent Card */}
              <div className="bg-white border border-gray-100 shadow-xl p-8 mb-8">
                <h3 className="text-xl font-serif font-bold text-primary mb-6 text-center">Contact Agent</h3>
                <div className="flex flex-col items-center mb-6">
                  <img 
                    src={agentData.photo} 
                    alt={agentData.name} 
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md mb-4"
                  />
                  <h4 className="font-serif font-bold text-lg text-primary">{agentData.name}</h4>
                  <p className="font-sans text-sm text-muted">{agentData.title}</p>
                </div>

                <div className="flex flex-col gap-3 mb-8">
                  <a href={`tel:${agentData.phone}`} className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-white font-sans font-medium hover:bg-primary/90 transition-colors">
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                  <a href={`https://wa.me/${agentData.whatsapp}?text=Hi, I am interested in ${property.title}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white font-sans font-medium hover:bg-[#128C7E] transition-colors">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>

                {/* Enquiry Form */}
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully!'); }}>
                  <h4 className="font-sans font-bold text-sm text-primary uppercase tracking-wider mb-2">Request Info</h4>
                  <input type="text" placeholder="Your Name" required className="w-full p-3 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white text-sm font-sans" />
                  <input type="tel" placeholder="Your Phone" required className="w-full p-3 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white text-sm font-sans" />
                  <input type="email" placeholder="Your Email" className="w-full p-3 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white text-sm font-sans" />
                  <textarea placeholder="I am interested in this property..." rows="3" required className="w-full p-3 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white text-sm font-sans resize-none"></textarea>
                  <button type="submit" className="w-full py-3 bg-accent text-white font-sans font-medium hover:bg-accent/90 transition-colors">
                    Send Message
                  </button>
                </form>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
