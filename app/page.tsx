import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Benefits from "./components/Benefits";
import Products from "./components/Products";
import Contact from "./components/Contact";
import Maps from "./components/Maps";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="font-sans antialiased scroll-smooth">
      <Header />
      <Hero /> 
      <About />
      <Benefits />
      <Products />
      <Contact />
      <Maps />
      <Footer />
    </main>
  );
}
