import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Award, Leaf, Heart } from 'lucide-react';

const experiences = [
  {
    icon: <Leaf className="w-8 h-8 text-sand-500 mb-4" strokeWidth={1.5} />,
    title: "Leafy Courtyard",
    description: "Dine under hanging lanterns surrounded by lush greenery, escaping the city bustle."
  },
  {
    icon: <Award className="w-8 h-8 text-sand-500 mb-4" strokeWidth={1.5} />,
    title: "Curated Ingredients",
    description: "From fresh Apulian olive oil to Amalfi-inspired citrus, we source the finest."
  },
  {
    icon: <Heart className="w-8 h-8 text-sand-500 mb-4" strokeWidth={1.5} />,
    title: "Romantic Ambiance",
    description: "A perfect fusion of western coastline vibrance and eastern rustic charm."
  }
];

const Experience = () => {
  return (
    <section className="bg-sand-50">
      {/* Experience / Why Choose Us */}
      <div className="py-24 px-6 lg:px-12 max-w-7xl mx-auto border-b border-sand-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col items-center"
            >
              {exp.icon}
              <h3 className="text-xl font-serif text-espresso-950 mb-3">{exp.title}</h3>
              <p className="text-espresso-950/70 font-light text-sm max-w-xs">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Location & Contact */}
      <div id="booking" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Info Box */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/3 flex flex-col"
        >
          <span className="text-sand-600 uppercase tracking-[0.2em] text-sm mb-4 font-semibold">
            Visit Us
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-espresso-950 mb-10">
            Location & Hours
          </h2>

          <div className="space-y-8 flex-grow">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-sand-500 mt-1 flex-shrink-0" strokeWidth={1.5} />
              <div>
                <h4 className="font-serif text-lg text-espresso-950 mb-1">Address</h4>
                <p className="text-espresso-950/70 font-light text-sm leading-relaxed">
                  Sarjapur Road,<br />
                  South Bengaluru, Karnataka<br />
                  560035, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-sand-500 mt-1 flex-shrink-0" strokeWidth={1.5} />
              <div>
                <h4 className="font-serif text-lg text-espresso-950 mb-1">Opening Hours</h4>
                <p className="text-espresso-950/70 font-light text-sm leading-relaxed">
                  Monday – Sunday<br />
                  12:00 PM – 1:00 AM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-sand-500 mt-1 flex-shrink-0" strokeWidth={1.5} />
              <div>
                <h4 className="font-serif text-lg text-espresso-950 mb-1">Reservations</h4>
                <p className="text-espresso-950/70 font-light text-sm leading-relaxed">
                  +91 98765 43210
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-sand-500 mt-1 flex-shrink-0" strokeWidth={1.5} />
              <div>
                <h4 className="font-serif text-lg text-espresso-950 mb-1">Enquiries</h4>
                <p className="text-espresso-950/70 font-light text-sm leading-relaxed">
                  hello@roxieandbarry.com
                </p>
              </div>
            </div>
          </div>
          
          <button className="mt-10 w-full py-4 bg-espresso-950 text-sand-50 hover:bg-espresso-900 transition-colors duration-300 uppercase tracking-widest text-sm">
            Book a Table
          </button>
        </motion.div>

        {/* Map Placeholder */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="lg:w-2/3 h-[400px] lg:h-auto min-h-[500px] relative bg-sand-200 overflow-hidden group"
        >
          {/* Aesthetic Map Image Replacement */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2940&auto=format&fit=crop")' }}
          />
          <div className="absolute inset-0 bg-espresso-950/40 mix-blend-multiply" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-sand-50">
             <MapPin className="w-12 h-12 mb-4 animate-bounce" strokeWidth={1} />
             <h3 className="text-2xl font-serif mb-2">Find Us in Bengaluru</h3>
             <p className="font-light text-sm max-w-sm mb-6">Sarjapur Road, nestled amidst the bustling heart of South Bengaluru.</p>
             <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="px-6 py-3 border border-sand-50 hover:bg-sand-50 hover:text-espresso-950 transition-colors uppercase text-xs tracking-widest">
               Open Google Maps
             </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Experience;