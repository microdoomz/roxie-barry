import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2940&auto=format&fit=crop")',
          filter: 'brightness(0.6)'
        }}
      />
      
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-espresso-950/40 via-transparent to-espresso-950/80" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center text-sand-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="block text-sm md:text-base tracking-[0.3em] uppercase mb-4 text-sand-200">
            A Tale of Two Coasts
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 font-serif">
            Roxie & Barry
          </h1>
          <p className="text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto text-sand-100">
            Where the citrus of Amalfi meets the rich olive groves of Apulia. 
            Experience the true essence of Italian culinary romance in Bengaluru.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="#menu" 
              className="px-8 py-4 bg-sand-500 hover:bg-sand-400 text-espresso-950 transition-colors duration-300 uppercase tracking-widest text-sm"
            >
              View Menu
            </a>
            <a 
              href="#booking" 
              className="px-8 py-4 border border-sand-200 hover:bg-sand-200 hover:text-espresso-950 transition-colors duration-300 uppercase tracking-widest text-sm text-sand-50"
            >
              Reserve a Table
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-sand-200"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <ChevronDown size={32} strokeWidth={1} />
      </motion.div>
    </section>
  );
};

export default Hero;