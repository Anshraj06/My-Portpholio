import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Ability from "./Components/Ability";
import Contacts from "./Components/Contacts";
import Footer from "./Components/Footer";

function App() {
  return (
     <div className="min-h-screen bg-gray-900 text-pink-400">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Ability />
      <Contacts />
      <Footer />
    </div>
  );
}

export default App;
