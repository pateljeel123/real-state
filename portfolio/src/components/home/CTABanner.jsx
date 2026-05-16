import { Link } from 'react-router-dom';

export default function CTABanner() {
  return (
    <section className="relative py-24 bg-center bg-cover bg-no-repeat bg-fixed" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}>
      <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center text-white">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
          Ready to Find Your Next Home?
        </h2>
        <p className="text-lg md:text-xl font-sans mb-10 max-w-2xl mx-auto text-gray-200">
          Whether you're looking to buy, sell, or invest, I'm here to provide expert guidance and unparalleled service.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link 
            to="/listings" 
            className="w-full sm:w-auto px-8 py-4 bg-accent text-white font-sans font-medium hover:bg-accent/90 transition-colors shadow-xl"
          >
            Browse Listings
          </Link>
          <Link 
            to="/contact" 
            className="w-full sm:w-auto px-8 py-4 bg-white text-primary font-sans font-medium hover:bg-gray-100 transition-colors shadow-xl"
          >
            Contact Me Today
          </Link>
        </div>
      </div>
    </section>
  );
}
