import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { FaGithub, FaArrowLeft } from "react-icons/fa"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

function Splity() {
  return (
    <>
      <Navbar />

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen py-8 px-4 md:px-10 bg-linear-to-br from-slate-950 via-indigo-900 to-black text-white"
      >
        <div className="max-w-5xl mx-auto space-y-7">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200 font-medium"
          >
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="bg-slate-900/80 backdrop-blur rounded-3xl p-6 md:p-8 border border-cyan-500/20 shadow-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-3">
              Splity — Expense Tracker
            </h1>
            <p className="text-cyan-300 font-semibold mb-2">MERN-based group expense manager</p>
            <p className="text-gray-300 leading-relaxed">
              A clean full-stack app to split expenses, calculate debts, and settle payments between friends.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.article whileHover={{ y: -6 }} className="rounded-2xl border border-indigo-500/30 bg-slate-900 p-5 shadow-lg">
              <h2 className="text-2xl font-bold text-cyan-300 mb-3">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind', 'REST API'].map((tag) => (
                  <span key={tag} className="bg-slate-800 px-3 py-1 rounded-full text-sm text-gray-200">{tag}</span>
                ))}
              </div>
            </motion.article>

            <motion.article whileHover={{ y: -6 }} className="rounded-2xl border border-green-500/30 bg-slate-900 p-5 shadow-lg">
              <h2 className="text-2xl font-bold text-emerald-300 mb-3">Highlights</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-200">
                <li>Shared expense tracking with group balance calculation</li>
                <li>Secure authentication and CRUD operations</li>
                <li>Responsive UI with modern card-based layout</li>
              </ul>
            </motion.article>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.article whileHover={{ scale: 1.02 }} className="rounded-2xl border border-violet-500/30 bg-slate-900 p-5 shadow-lg">
              <h3 className="text-xl font-semibold text-violet-300 mb-2">Features</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-200">
                <li>Create groups and add expense members</li>
                <li>Categorize expenses and see who owes whom</li>
                <li>Track history and balances in real-time</li>
              </ul>
            </motion.article>

            <motion.article whileHover={{ scale: 1.02 }} className="rounded-2xl border border-amber-500/30 bg-slate-900 p-5 shadow-lg">
              <h3 className="text-xl font-semibold text-amber-300 mb-2">Challenges</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-200">
                <li>Implementing accurate split and owed calculations</li>
                <li>Keeping data consistent across frontend and backend</li>
                <li>Ensuring smooth responsive behavior across screen sizes</li>
              </ul>
            </motion.article>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-slate-900 p-5 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Links</h3>
            <a
              href="https://github.com/Sukhpreet7975/Splity"
              target="_blank"
              className="inline-flex items-center gap-2 bg-cyan-500 text-slate-900 px-4 py-2 rounded-lg font-semibold hover:bg-cyan-400"
            >
              <FaGithub className="text-base" /> View Code
            </a>
          </div>
        </div>
      </motion.section>

      <Footer />
    </>
  )
}

export default Splity