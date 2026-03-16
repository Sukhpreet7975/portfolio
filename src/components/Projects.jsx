import { FaGithub, FaArrowRight } from "react-icons/fa"
import { Link } from "react-router-dom"

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-4 md:px-10 bg-linear-to-br from-slate-950 via-indigo-950 to-black text-white min-h-screen flex flex-col justify-center"
    >

      <div className="max-w-3xl mx-auto text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">Projects</h2>
        <p className="text-gray-300 mt-3">
          A selection of projects showcasing practical full-stack builds, clean UI, and real-world user value.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">

        {/* Splity */}
        <div className="bg-slate-900/90 border border-cyan-500/15 p-6 rounded-2xl flex flex-col justify-between shadow-lg shadow-cyan-500/10 hover:-translate-y-1 transform transition-all duration-300">
          <div>
            <h3 className="text-xl font-semibold mb-2 text-white">
              Splity – Expense Tracker
            </h3>

            <p className="text-gray-300 font-medium mb-2">
              Smartly track, split, and settle shared expenses
            </p>

            <p className="text-gray-400">
              A full-stack web application that allows groups to track shared
              expenses and automatically calculate who owes whom.
            </p>

            <p className="text-sm mt-4 text-gray-500">
              Tech Stack:
            </p>

            <p className="text-sm text-gray-500">
              React • Node • Express • MongoDB • Tailwind
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <Link
              to="/projects/splity"
              className="flex items-center gap-2 bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-cyan-400 transition"
            >
              Read More <FaArrowRight />
            </Link>

            <a
              href="https://github.com/Sukhpreet7975/Splity"
              target="_blank"
              className="flex items-center gap-2 border border-slate-500 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition"
            >
              <FaGithub className="text-white" /> GitHub
            </a>
          </div>
        </div>

        {/* Amazon Clone */}
        <div className="bg-slate-900/90 border border-cyan-500/15 p-6 rounded-2xl flex flex-col justify-between shadow-lg shadow-cyan-500/10 hover:-translate-y-1 transform transition-all duration-300">
          <div>
            <h3 className="text-xl font-semibold mb-2 text-white">
              Amazon Clone
            </h3>

            <p className="text-gray-300 font-medium mb-2">
              A modern e-commerce web experience inspired by Amazon
            </p>

            <p className="text-gray-400">
              A fully responsive e-commerce web application that replicates
              core Amazon features including product listings, cart
              management, user authentication, and order history.
            </p>

            <p className="text-sm mt-4 text-gray-500">
              Tech Stack:
            </p>

            <p className="text-sm text-gray-500">
              Next.js • Firebase • Tailwind CSS • React
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <Link
              to="/projects/amazon-clone"
              className="flex items-center gap-2 bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-cyan-400 transition"
            >
              Read More <FaArrowRight />
            </Link>

            <a
              href="https://github.com/Sukhpreet7975/Amazon-clone"
              target="_blank"
              className="flex items-center gap-2 border border-slate-500 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition"
            >
              <FaGithub className="text-white" /> GitHub
            </a>
          </div>
        </div>

        {/* CPU Scheduling */}
        <div className="bg-slate-900/90 border border-cyan-500/15 p-6 rounded-2xl flex flex-col justify-between shadow-lg shadow-cyan-500/10 hover:-translate-y-1 transform transition-all duration-300">
          <div>
            <h3 className="text-xl font-semibold mb-2 text-white">
              CPU Scheduling Algorithm Simulator
            </h3>

            <p className="text-gray-300 font-medium mb-2">
              Visualizing how operating systems schedule processes
            </p>

            <p className="text-gray-400">
              An interactive web-based simulator that demonstrates CPU
              scheduling algorithms and visualizes their execution using
              Gantt charts while calculating key performance metrics.
            </p>

            <p className="text-sm mt-4 text-gray-500">
              Tech Stack:
            </p>

            <p className="text-sm text-gray-500">
              HTML • CSS • JavaScript
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <Link
              to="/projects/cpu-scheduler"
              className="flex items-center gap-2 bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-cyan-400 transition"
            >
              Read More <FaArrowRight />
            </Link>

            <a
              href="https://github.com/Sukhpreet7975/CPU-Scheduling-Algorithm-Simulator"
              target="_blank"
              className="flex items-center gap-2 border border-slate-500 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-slate-700 transition"
            >
              <FaGithub className="text-white" /> GitHub
            </a>
          </div>
        </div>

      </div>

    </section>
  )
}

export default Projects