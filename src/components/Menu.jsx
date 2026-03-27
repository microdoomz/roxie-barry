import { motion } from 'framer-motion';

const menuItems = [
  {
    category: "Antipasti",
    items: [
      {
        name: "Mac & Cheese Croquettes",
        description: "Crispy golden exterior with a rich, creamy truffle mac and cheese center.",
        price: "₹450"
      },
      {
        name: "Fresh Burrata",
        description: "Apulian burrata, heirloom tomatoes, basil oil, aged balsamic glaze.",
        price: "₹650"
      },
      {
        name: "Palak Patta Chaat",
        description: "Crispy spinach leaves, sweetened yogurt, mint, tamarind chutney.",
        price: "₹380"
      }
    ]
  },
  {
    category: "Secondi",
    items: [
      {
        name: "Duck Confit",
        description: "Slow-cooked duck leg, creamy polenta, cherry gastrique.",
        price: "₹1,250"
      },
      {
        name: "Mutton Keema Pav",
        description: "Spiced minced mutton, butter-toasted pav, pickled onions.",
        price: "₹550"
      },
      {
        name: "Truffle Mushroom Risotto",
        description: "Arborio rice, wild mushrooms, parmesan, truffle oil.",
        price: "₹750"
      }
    ]
  },
  {
    category: "Dolci",
    items: [
      {
        name: "Classic Tiramisu",
        description: "Espresso-soaked ladyfingers, mascarpone cream, cocoa dust.",
        price: "₹480"
      },
      {
        name: "Lemon Tart",
        description: "Amalfi lemon curd, buttery crust, toasted meringue.",
        price: "₹420"
      }
    ]
  }
];

const Menu = () => {
  return (
    <section id="menu" className="py-24 md:py-32 px-6 lg:px-12 bg-[#F9F6F0]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sand-600 uppercase tracking-[0.2em] text-sm mb-4 font-semibold block">
            A Taste of the Coasts
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-espresso-950 mb-6">
            Curated Classics
          </h2>
          <p className="text-espresso-950/70 font-light text-lg max-w-2xl mx-auto">
            From the bustling streets of Bengaluru to the sun-drenched shores of Italy, 
            savor our meticulously crafted dishes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-12">
          {menuItems.map((category, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="flex flex-col"
            >
              <h3 className="text-2xl font-serif text-sand-800 border-b border-sand-300 pb-4 mb-8 text-center uppercase tracking-widest">
                {category.category}
              </h3>
              
              <div className="space-y-8 flex-grow">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="group">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-lg font-medium text-espresso-950 group-hover:text-sand-600 transition-colors">
                        {item.name}
                      </h4>
                      <div className="mx-4 flex-grow border-b border-dotted border-sand-300 opacity-50 relative top-[-6px]"></div>
                      <span className="text-md font-serif text-sand-700 whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-espresso-950/60 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <a 
            href="#" 
            className="inline-block px-10 py-4 border border-sand-400 text-espresso-950 hover:bg-sand-400 hover:text-sand-50 transition-colors duration-300 uppercase tracking-widest text-sm"
          >
            Download Full Menu
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Menu;