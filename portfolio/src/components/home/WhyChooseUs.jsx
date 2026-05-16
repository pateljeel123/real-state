import { ShieldCheck, Home, Clock, FileText, IndianRupee, Handshake } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { icon: ShieldCheck, title: 'Trusted Agent', desc: 'RERA certified with a clean track record.' },
  { icon: Home, title: 'Wide Property Range', desc: 'From budget homes to ultra-luxury villas.' },
  { icon: Clock, title: '24/7 Support', desc: 'Always available to answer your queries.' },
  { icon: FileText, title: 'Legal Assistance', desc: 'Hassle-free documentation and registration.' },
  { icon: IndianRupee, title: 'Best Price Guarantee', desc: 'Expert negotiation for the right value.' },
  { icon: Handshake, title: 'End-to-End Help', desc: 'From search to moving in, we got you covered.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-bg">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">Why Choose Us</h2>
          <p className="text-muted font-sans max-w-2xl mx-auto">
            Experience a seamless, transparent, and rewarding property journey with our comprehensive services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-full flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-3">{feature.title}</h3>
                <p className="text-muted font-sans leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
