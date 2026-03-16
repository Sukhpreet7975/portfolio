import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import About from "../components/About"
import Skills from "../components/Skills"
import Projects from "../components/Projects"
import Training from "../components/Training"
import Education from "../components/Education"
import Certificates from "../components/Ceritificates"
import Contact from "../components/Contact"
import Footer from "../components/Footer"

function App() {
  return (
    <div className="bg-gray-950 text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Certificates />
      <Projects />
      <Training />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}

export default App