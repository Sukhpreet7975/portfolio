import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { FaGithub, FaArrowLeft } from "react-icons/fa"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

function CPUScheduler() {
  return (
    <>
      <Navbar />

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.62 }}
        className="min-h-screen py-8 px-4 md:px-10 bg-linear-to-br from-slate-950 via-indigo-950 to-black text-white"
      >
        <div className="max-w-5xl mx-auto space-y-7">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200 font-medium"
          >
            <FaArrowLeft /> Back to Home
          </Link>

          <div className="rounded-3xl border border-violet-500/20 bg-slate-900 p-6 md:p-8 shadow-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">CPU Scheduling Simulator</h1>
            <p className="text-cyan-300 font-semibold mb-2">Interactive OS scheduling visualizer with metrics</p>
            <p className="text-gray-300 leading-relaxed">
              Simulates FCFS, SJF, Priority, and Round Robin algorithms with dynamic Gantt chart rendering.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div whileHover={{ y: -6 }} className="rounded-2xl border border-blue-400/20 bg-slate-900 p-5 shadow-lg">
              <h2 className="text-2xl font-semibold text-blue-300 mb-3">Features</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-200">
                <li>Input and run multiple process scheduling scenarios</li>
                <li>Real-time Gantt chart generation and metrics</li>
                <li>Supports common OS scheduling algorithms for learning</li>
              </ul>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-2xl border border-emerald-400/20 bg-slate-900 p-5 shadow-lg">
              <h2 className="text-2xl font-semibold text-emerald-300 mb-3">Learnings</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-200">
                <li>Translated theoretical scheduling logic to practical simulation</li>
                <li>Implemented interactive UI with controlled forms and data visualization</li>
                <li>Deepened understanding of CPU time-sharing and process metrics</li>
              </ul>
            </motion.div>
          </div>

          <div className="rounded-2xl border border-cyan-400/20 bg-slate-900 p-5 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Project Repository</h3>
            <a
              href="https://github.com/Sukhpreet7975/CPU-Scheduling-Algorithm-Simulator"
              target="_blank"
              className="inline-flex items-center gap-2 bg-cyan-500 text-slate-900 px-4 py-2 rounded-lg font-semibold hover:bg-cyan-400"
            >
              <FaGithub className="text-base" /> View on GitHub
            </a>
          </div>
        </div>
      </motion.section>

      <Footer />
    </>
  )
}

export default CPUScheduler