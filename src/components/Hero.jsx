import { useEffect, useState } from "react"
import { FaGithub, FaLinkedin, FaFileDownload } from "react-icons/fa"

function Hero() {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="hero"
      className="text-center px-6 md:px-12 relative bg-linear-to-br from-indigo-900 via-slate-950 to-black text-white scroll-mt-28 min-h-screen flex items-center justify-center"
    >
      <div className="max-w-6xl w-full mx-auto bg-slate-900/40 border border-slate-500/30 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl">

        {/* Profile Image */}
        <img
          src="/profile.png"
          alt="profile"
          className={`w-44 h-44 md:w-48 md:h-48 rounded-full mx-auto mb-10 border-4 border-blue-500 
          transition-all duration-1000 ease-out 
          ${animate ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}
        />

        {/* Name */}
        <h1
          className={`text-5xl md:text-6xl lg:text-7xl font-bold transition-all duration-1000 ease-out delay-200
          ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          Sukhpreet Singh
        </h1>

        {/* Role */}
        <p
          className={`text-2xl md:text-3xl text-gray-400 mt-6 transition-all duration-1000 ease-out delay-400
          ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          Full Stack Developer | MERN Stack Developer
        </p>

        {/* Short Description */}
        <p
          className={`max-w-3xl mx-auto mt-6 text-lg md:text-xl text-gray-300 leading-relaxed transition-all duration-1000 ease-out delay-600
          ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          Building scalable web applications, one line of code at a time.
        </p>

        {/* Buttons */}
        <div
          className={`flex flex-wrap justify-center gap-5 mt-12 transition-all duration-1000 ease-out delay-800
          ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >

          <a
            href="#projects"
            className="bg-cyan-500/90 text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/30"
          >
            Explore Projects
          </a>

          <a
            href="https://github.com/Sukhpreet7975"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-100 text-slate-900 px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-slate-200 transition-all shadow-lg"
          >
            <FaGithub className="text-slate-900" />
            <span className="font-semibold text-slate-900">GitHub</span>
          </a>

          <a
            href="https://linkedin.com/in/sukhpreet-singh7975"
            target="_blank"
            rel="noreferrer"
            className="bg-linear-to-r from-blue-500 to-cyan-500 px-6 py-3 rounded-xl flex items-center gap-2 hover:scale-105 transition-transform shadow-md shadow-blue-500/30"
          >
            <FaLinkedin /> LinkedIn
          </a>

          <a
            href="/Resume.pdf"
            download
            className="bg-linear-to-r from-green-500 to-emerald-500 px-6 py-3 rounded-xl flex items-center gap-2 hover:scale-105 transition-transform shadow-md shadow-green-500/30"
          >
            <FaFileDownload /> Resume
          </a>

        </div>

      </div>
    </section>
  )
}

export default Hero