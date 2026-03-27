import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-espresso-950 text-sand-50 py-16 px-6 lg:px-12 border-t border-espresso-900">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Branding */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center md:items-start"
        >
          <h2 className="text-3xl font-serif text-sand-100 mb-2">Roxie & Barry</h2>
          <p className="text-sand-400 text-xs tracking-widest uppercase">Bengaluru</p>
        </motion.div>

        {/* Links */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-8 text-sm font-light text-sand-200/60"
        >
          <a href="#" className="hover:text-sand-50 transition-colors">Menu</a>
          <a href="#" className="hover:text-sand-50 transition-colors">Story</a>
          <a href="#" className="hover:text-sand-50 transition-colors">Gallery</a>
          <a href="#booking" className="hover:text-sand-50 transition-colors">Reservations</a>
        </motion.div>

        {/* Copyright */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center md:text-right text-xs font-light text-sand-200/40"
        >
          &copy; {new Date().getFullYear()} Roxie & Barry.<br className="md:hidden" /> All rights reserved.
        </motion.div>

      </div>
    </footer>
  );
};

export default Footer;