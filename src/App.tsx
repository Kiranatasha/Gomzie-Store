import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { SeparatorSection } from './components/SeparatorSection';

function App() {
  return (
    <div className="min-h-screen bg-base text-white">
      <Navbar />
      <HeroSection />
      <SeparatorSection />
      <ProductsSection />
      <FooterSection />
    </div>
  );
}

export default App;
