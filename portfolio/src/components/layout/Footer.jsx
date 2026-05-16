import { Link } from 'react-router-dom';
import { Home, Phone, Mail, MapPin } from 'lucide-react';
import { LinkedinIcon as Linkedin, InstagramIcon as Instagram } from '../ui/Icons';
import agentData from '../../data/agent.json';
import logoImg from '../../assets/logo.jpeg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-6 bg-white p-2 rounded-md">
              <img src={logoImg} alt="Madhav Group Logo" className="h-14 w-auto object-contain" />
            </Link>
            <p className="text-gray-300 mb-6 font-sans leading-relaxed">
              Premium real estate services for discerning clients. Find your dream home or next big investment with expert guidance.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 font-sans">
              <li><Link to="/" className="text-gray-300 hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/listings" className="text-gray-300 hover:text-accent transition-colors">Properties</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Specializations</h4>
            <ul className="space-y-3 font-sans text-gray-300">
              <li>Luxury Villas</li>
              <li>Premium Apartments</li>
              <li>Commercial Spaces</li>
              <li>Plot & Land</li>
              <li>Investment Advisory</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 font-sans text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>Level 4, Business Tower,<br/>Vesu, Surat, Gujarat 395007</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href={`tel:${agentData.phone}`} className="hover:text-white transition-colors">{agentData.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href={`mailto:${agentData.email}`} className="hover:text-white transition-colors">{agentData.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-sm text-gray-400">
          <p>&copy; {currentYear} Madhav Group Real Estate. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
