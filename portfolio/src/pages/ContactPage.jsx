import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { LinkedinIcon as Linkedin, InstagramIcon as Instagram } from '../components/ui/Icons';
import agentData from '../data/agent.json';

export default function ContactPage() {
  return (
    <div className="pt-24 bg-bg min-h-screen">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Get In Touch</h1>
          <p className="text-lg font-sans text-muted">
            Ready to start your real estate journey? Contact me today for a consultation or to schedule a viewing.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <div className="w-full lg:w-1/3">
            <div className="bg-primary text-white p-8 h-full shadow-2xl relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-accent rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-white rounded-full opacity-10 blur-2xl"></div>
              
              <h3 className="text-2xl font-serif font-bold mb-8 relative z-10">Contact Information</h3>
              
              <div className="space-y-6 font-sans relative z-10">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Office Address</h4>
                    <p className="text-gray-300">Level 4, Business Tower,<br/>Vesu, Surat, Gujarat 395007</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Phone Number</h4>
                    <a href={`tel:${agentData.phone}`} className="text-gray-300 hover:text-white transition-colors">{agentData.phone}</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Email Address</h4>
                    <a href={`mailto:${agentData.email}`} className="text-gray-300 hover:text-white transition-colors">{agentData.email}</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold mb-1">Working Hours</h4>
                    <p className="text-gray-300">Mon - Sat: 9:00 AM - 7:00 PM<br/>Sun: By Appointment Only</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/20 relative z-10">
                <h4 className="font-bold font-sans mb-4">Follow Me</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                    <Linkedin className="w-5 h-5 text-white" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                    <Instagram className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-2/3 bg-white p-8 md:p-12 shadow-xl border border-gray-100">
            <h3 className="text-2xl font-serif font-bold text-primary mb-6">Send a Message</h3>
            
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Message sent successfully!'); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">First Name</label>
                  <input type="text" required className="w-full p-4 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white transition-colors font-sans" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">Last Name</label>
                  <input type="text" required className="w-full p-4 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white transition-colors font-sans" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">Email Address</label>
                  <input type="email" required className="w-full p-4 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white transition-colors font-sans" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">Phone Number</label>
                  <input type="tel" required className="w-full p-4 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white transition-colors font-sans" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">Inquiry Type</label>
                <select className="w-full p-4 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white transition-colors font-sans appearance-none">
                  <option>Buying a Property</option>
                  <option>Selling a Property</option>
                  <option>Renting</option>
                  <option>Investment Advisory</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 font-sans">Your Message</label>
                <textarea rows="5" required className="w-full p-4 border border-gray-200 bg-gray-50 outline-none focus:border-accent focus:bg-white transition-colors font-sans resize-none"></textarea>
              </div>

              <button type="submit" className="px-10 py-4 bg-primary text-white font-sans font-medium hover:bg-primary/90 transition-colors shadow-lg">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
