import { motion } from 'framer-motion';

const images = [
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2940&auto=format&fit=crop", // Italian Food / Pasta
  "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2940&auto=format&fit=crop", // Courtyard
  "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=2940&auto=format&fit=crop", // Fine Dining Setting
  "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2940&auto=format&fit=crop", // Cocktails
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2940&auto=format&fit=crop", // Gourmet Dish
  "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?q=80&w=2940&auto=format&fit=crop"  // Cafe vibe
];

const Gallery = () => {
  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 bg-espresso-950 text-sand-50">
      <div className="max-w-7xl mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sand-400 uppercase tracking-[0.2em] text-sm mb-4 font-semibold block">
            Visual Story
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-sand-100 mb-6">
            The Ambiance
          </h2>
          <p className="text-sand-200/70 font-light text-lg max-w-2xl mx-auto">
            A visual journey through our leafy courtyard, elegant interiors, and meticulously crafted dishes.
          </p>
        </motion.div>

        {/* Masonry-like Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden group cursor-pointer 
                ${index === 0 ? "sm:col-span-2 lg:col-span-2 sm:row-span-2 aspect-square md:aspect-auto" : "aspect-square"}
              `}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url(${src})` }}
              />
              <div className="absolute inset-0 bg-espresso-950/20 group-hover:bg-espresso-950/0 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, delay: 0.4 }}
           className="mt-16 text-center"
        >
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 text-sand-400 hover:text-sand-200 transition-colors duration-300 uppercase tracking-widest text-sm font-medium"
            >
              Follow Us on Instagram
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Gallery;