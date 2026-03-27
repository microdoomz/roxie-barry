import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Experience from './components/Experience';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-sand-50 min-h-screen font-sans antialiased text-espresso-950 selection:bg-sand-300 selection:text-espresso-950">
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Experience />
      <Footer />
    </div>
  );
}

export default App;