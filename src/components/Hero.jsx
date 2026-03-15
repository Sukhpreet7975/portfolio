import { useEffect, useState } from "react"
import { FaGithub, FaLinkedin, FaFileDownload } from "react-icons/fa"

function Hero() {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="hero" className="text-center py-20 px-4 md:px-8 relative bg-linear-to-br from-indigo-900 via-slate-950 to-black text-white scroll-mt-28">

      {/* Profile Image */}
      <img
        src="/profile.jpeg"
        className={`w-48 h-48 rounded-full mx-auto mb-8 border-4 border-blue-500 
          transition-all duration-1000 ease-out 
          ${animate ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}
      />

      {/* Name */}
      <h1 className={`text-5xl md:text-6xl font-bold transition-all duration-1000 ease-out delay-200
        ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        Sukhpreet Singh
      </h1>

      {/* Role */}
      <p className={`text-2xl md:text-3xl text-gray-400 mt-4 transition-all duration-1000 ease-out delay-400
        ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        Full Stack Developer | MERN Stack Developer
      </p>

      {/* Short Description */}
      <p className={`max-w-2xl mx-auto mt-6 text-lg md:text-xl text-gray-300 transition-all duration-1000 ease-out delay-600
        ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        Building scalable web applications, one line of code at a time.
      </p>

      {/* Buttons */}
      <div className={`flex flex-col md:flex-row justify-center gap-4 mt-10 transition-all duration-1000 ease-out delay-800
        ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>

        <a
          href="https://github.com/Sukhpreet7975"
          target="_blank"
          className="bg-slate-100 text-slate-900 px-5 py-3 rounded-xl flex items-center gap-2 hover:bg-slate-200 transition-all shadow-lg"
        >
          <FaGithub className="text-slate-900" />
          <span className="font-semibold text-slate-900">GitHub</span>
        </a>

        <a
          href="https://linkedin.com/in/sukhpreet-singh7975"
          target="_blank"
          className="bg-linear-to-r from-blue-500 to-cyan-500 px-5 py-3 rounded-xl flex items-center gap-2 hover:scale-105 transition-transform shadow-md shadow-blue-500/30"
        >
          <FaLinkedin /> LinkedIn
        </a>

        <a
          href="/Sukhpreet_Singh_Resume.pdf"
          download
          className="bg-linear-to-r from-green-500 to-emerald-500 px-5 py-3 rounded-xl flex items-center gap-2 hover:scale-105 transition-transform shadow-md shadow-green-500/30"
        >
          <FaFileDownload /> Resume
        </a>

      </div>

    </section>
  )
}

export default Hero