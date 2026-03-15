import { FaGithub, FaArrowRight } from "react-icons/fa"
import { Link } from "react-router-dom"

function Projects() {
  return (
    <section id="projects" className="py-20 px-4 md:px-10 bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">

      <h2 className="text-3xl font-bold text-center mb-12">
        Projects
      </h2>

      <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">

        {/* Splity */}
        <div className="bg-gray-900 p-6 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">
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
        <div className="bg-gray-900 p-6 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">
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
        <div className="bg-gray-900 p-6 rounded-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">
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