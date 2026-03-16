import { useState } from "react"
import { HiMenu, HiX } from "react-icons/hi"

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-linear-to-r from-slate-950 via-indigo-950 to-black/95 border-b border-white/10 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#hero" className="text-xl font-extrabold text-cyan-300 hover:text-cyan-200 transition">
          Sukhpreet Singh
        </a>

        <div className="hidden md:flex items-center gap-5 text-sm text-gray-200">
          <a href="#about" className="hover:text-cyan-300 transition">About</a>
          <a href="#skills" className="hover:text-cyan-300 transition">Skills</a>
          <a href="#certificates" className="hover:text-cyan-300 transition">Certificates</a>
          <a href="#projects" className="hover:text-cyan-300 transition">Projects</a>
          <a href="#training" className="hover:text-cyan-300 transition">Training</a>
          <a href="#education" className="hover:text-cyan-300 transition">Education</a>
          <a href="#contact" className="hover:text-cyan-300 transition">Contact</a>
        </div>

        <button
          className="md:hidden text-cyan-300 p-2 rounded-md bg-slate-800/70 hover:bg-slate-700/80"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-slate-900/95 border-t border-white/10 px-4 py-3">
          <div className="flex flex-col gap-3 text-sm text-gray-200">
              <a href="#about" className="hover:text-cyan-300">About</a>
            <a href="#skills" className="hover:text-cyan-300">Skills</a>
            <a href="#certificates" className="hover:text-cyan-300">Certificates</a>
            <a href="#projects" className="hover:text-cyan-300">Projects</a>
            <a href="#training" className="hover:text-cyan-300">Training</a>
            <a href="#education" className="hover:text-cyan-300">Education</a>
            <a href="#contact" className="hover:text-cyan-300">Contact</a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar