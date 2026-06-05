import { About } from './components/About.jsx'
import { Contact } from './components/Contact.jsx'
import { Footer } from './components/Footer.jsx'
import { Hero } from './components/Hero.jsx'
import { Highlights } from './components/Highlights.jsx'
import { Navbar } from './components/Navbar.jsx'
import { Projects } from './components/Projects.jsx'
import { Skills } from './components/Skills.jsx'

export function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-bg font-inter text-text selection:bg-accent selection:text-bg">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Highlights />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
