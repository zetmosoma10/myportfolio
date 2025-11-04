import About from "./components/About";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

function App() {
  return (
    <main className="min-h-screen bg-dark">
      <Navbar />
      <Hero />
      <About />
    </main>
  );
}

export default App;
