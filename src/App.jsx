// src/App.jsx
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Footer from './components/Footer';


function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
       
      <Navigation />

      <main>
        
        <Hero />
        <Services />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;