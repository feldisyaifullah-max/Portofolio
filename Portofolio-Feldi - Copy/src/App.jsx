import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Project from './components/Project'
import Services from './components/Services'
import Contact from './components/Contact'
import About from './components/About'

function App() {
  return (
    <div className="bg-background-dark text-white font-display overflow-x-hidden relative min-h-screen">
      {/* Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="blob bg-primary w-[600px] h-[600px] top-[-200px] left-[-100px] animate-pulse-slow"></div>
        <div className="blob bg-neon-purple w-[500px] h-[500px] bottom-[-100px] right-[-100px] opacity-30"></div>
        <div className="blob bg-neon-cyan w-[300px] h-[300px] top-[40%] left-[30%] opacity-20"></div>
      </div>

      <Navbar />

      <main className="relative z-10 flex flex-col w-full">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Project />
        <Services />
        <Contact />
      </main>

      <footer className="py-6 border-t border-white/5 bg-[#0f0d1a] text-center relative z-10">
        <p className="text-gray-500 text-sm">© 2024 Feldi. Designed with Neon & Code.</p>
      </footer>
    </div>
  )
}

export default App
