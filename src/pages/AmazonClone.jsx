import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import { FaGithub, FaArrowLeft } from "react-icons/fa"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"

function AmazonClone() {
  return (
    <>
      <Navbar />

      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen py-8 px-4 md:px-10 bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 text-white"
      >
        <div className="max-w-5xl mx-auto space-y-7">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200 font-medium"
          >
            <FaArrowLeft /> Back to Projects
          </Link>

          <div className="rounded-3xl border border-indigo-400/20 bg-slate-900 p-6 md:p-8 shadow-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">Amazon Clone</h1>
            <p className="text-cyan-300 font-semibold mb-2">Modern e-commerce app with Firebase and dynamic cart</p>
            <p className="text-gray-300 leading-relaxed">
              Built a responsive and scalable shopping platform with product pages, cart, and secure login.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.article whileHover={{ y: -5 }} className="rounded-2xl border border-blue-400/20 bg-slate-900 p-5 shadow-lg">
              <h2 className="text-2xl font-semibold text-blue-300 mb-3">Core Features</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-200">
                <li>Product listing with search and filters</li>
                <li>Shopping cart with quantity updates</li>
                <li>Firebase authentication and protected routes</li>
              </ul>
            </motion.article>

            <motion.article whileHover={{ y: -5 }} className="rounded-2xl border border-emerald-400/20 bg-slate-900 p-5 shadow-lg">
              <h2 className="text-2xl font-semibold text-emerald-300 mb-3">Impact</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-200">
                <li>Improved practical knowledge of full-stack development</li>
                <li>Built production-like multi-page shopping workflow</li>
                <li>Implemented persistent user sessions with Firebase</li>
              </ul>
            </motion.article>
          </div>

          <div className="rounded-2xl border border-cyan-400/20 bg-slate-900 p-5 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Project Link</h3>
            <a
              href="https://github.com/Sukhpreet7975/Amazon-clone"
              target="_blank"
              className="inline-flex items-center gap-2 bg-cyan-500 text-slate-900 px-4 py-2 rounded-lg font-semibold hover:bg-cyan-400"
            >
              <FaGithub /> GitHub Repository
            </a>
          </div>
        </div>
      </motion.section>

      <Footer />
    </>
  )
}

export default AmazonClone