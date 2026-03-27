import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-24 md:py-32 px-6 lg:px-12 bg-sand-50">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Text Content */}
        <div className="lg:w-1/2 flex flex-col items-start text-left">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-sand-600 uppercase tracking-[0.2em] text-sm mb-4 font-semibold"
          >
            Our Story
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif text-espresso-950 mb-8 leading-tight"
          >
            A Romance Between <br /> The East & West
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6 text-espresso-950/80 font-light text-lg leading-relaxed"
          >
            <p>
              Imagine a traveller named Roxie, hailing from Amalfi—Italy's breathtaking western coast, where vibrant citrus and fresh seafood dominate the table. Roxie's partner, Barry, belongs to Apulia in eastern Italy, a region where olive oil, handmade pasta, and simple, ingredient-driven cooking have shaped everyday meals for centuries.
            </p>
            <p>
              Based on the tale of this imaginary couple—a hitchhiker from the west and a touring musician from the east who once met in Apulia—Roxie & Barry brings together the rich, contrasting flavours of Italy's two distinct coasts to the heart of Bengaluru.
            </p>
            <p>
              Step into our leafy courtyard, where cane-backed chairs sit under the gentle glow of hanging lanterns, and let us take you on a culinary journey across the Italian seas.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10"
          >
             <img src="/signature.png" alt="Signature" className="h-16 opacity-60 mix-blend-multiply" onError={(e) => e.target.style.display = 'none'} />
             <div className="font-serif italic text-xl text-sand-700 mt-2">Roxie & Barry</div>
          </motion.div>
        </div>

        {/* Image Collage */}
        <div className="lg:w-1/2 relative flex justify-center w-full h-[500px] md:h-[600px]">
          <motion.img 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2940&auto=format&fit=crop" 
            alt="Leafy Courtyard Ambiance"
            className="absolute top-0 right-0 w-[70%] h-[70%] object-cover rounded-sm shadow-xl z-10"
          />
          <motion.img 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            src="https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?q=80&w=2940&auto=format&fit=crop" 
            alt="Italian Coastal Vibe"
            className="absolute bottom-0 left-0 w-[60%] h-[55%] object-cover rounded-sm shadow-2xl z-20"
          />
          
          {/* Decorative element */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-sand-400 z-0 hidden md:block" />
        </div>

      </div>
    </section>
  );
};

export default About;