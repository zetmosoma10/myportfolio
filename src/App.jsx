import About from "./components/About";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";

function App() {
  return (
    <main className="min-h-screen bg-dark">
      <Navbar />
      <Hero />
      <About />
      <Skills />
    </main>
  );
}

export default App;
