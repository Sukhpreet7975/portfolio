
import { FaPython, FaJava, FaHtml5, FaCss3Alt, FaReact, FaGitAlt, FaGithub, FaNodeJs, FaFigma } from "react-icons/fa"
import { SiJavascript, SiCplusplus, SiC, SiTailwindcss, SiMysql, SiFirebase, SiMongodb, SiPostman, SiPhp } from "react-icons/si"
import { VscVscode } from "react-icons/vsc"

function Skills() {
  return (
    <section id="skills" className="py-20 px-4 md:px-10 bg-linear-to-br from-slate-950 via-gray-900 to-indigo-950 min-h-screen flex flex-col justify-center">

      <div className="max-w-2xl mx-auto text-center mb-5">
        <h2 className="text-3xl font-bold text-white">Skills & Tools</h2>
        <p className="text-gray-300 mt-2 text-sm md:text-base">Technologies and tools I use to build production-ready apps.</p>
      </div>

      <p className="text-center text-gray-400 mb-12 text-lg tracking-widest font-mono">
        Code. Debug. Learn. Repeat.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">

        {/* Programming */}
        <div className="border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition">
          <h3 className="text-xl font-semibold mb-5 text-center text-gray-100">Programming</h3>
          <div className="grid grid-cols-2 gap-6 text-center text-gray-300">

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-400/60">
                <SiC size={40} className="text-blue-600" />
              </div>
              <span className="transition-colors duration-300 hover:text-blue-600">C</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-500/60">
                <SiCplusplus size={40} className="text-blue-400" />
              </div>
              <span className="transition-colors duration-300 hover:text-blue-400">C++</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-yellow-400/60">
                <FaPython size={40} className="text-yellow-400" />
              </div>
              <span className="transition-colors duration-300 hover:text-yellow-400">Python</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-red-500/60">
                <FaJava size={40} className="text-red-500" />
              </div>
              <span className="transition-colors duration-300 hover:text-red-500">Java</span>
            </div>

          </div>
        </div>

        {/* Frontend */}
        <div className="border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition">
          <h3 className="text-xl font-semibold mb-5 text-center text-gray-100">Frontend</h3>
          <div className="grid grid-cols-2 gap-6 text-center text-gray-300">

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-orange-500/60">
                <FaHtml5 size={40} className="text-orange-500" />
              </div>
              <span className="transition-colors duration-300 hover:text-orange-500">HTML5</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-500/60">
                <FaCss3Alt size={40} className="text-blue-500" />
              </div>
              <span className="transition-colors duration-300 hover:text-blue-500">CSS3</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-yellow-400/60">
                <SiJavascript size={40} className="text-yellow-400" />
              </div>
              <span className="transition-colors duration-300 hover:text-yellow-400">JavaScript</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-cyan-400/60">
                <FaReact size={40} className="text-cyan-400" />
              </div>
              <span className="transition-colors duration-300 hover:text-cyan-400">React.js</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-sky-400/60">
                <SiTailwindcss size={40} className="text-sky-400" />
              </div>
              <span className="transition-colors duration-300 hover:text-sky-400">Tailwind CSS</span>
            </div>

          </div>
        </div>

        {/* Backend */}
        <div className="border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition">
          <h3 className="text-xl font-semibold mb-5 text-center text-gray-100">Backend</h3>
          <div className="grid grid-cols-2 gap-6 text-center text-gray-300">

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-green-500/60">
                <FaNodeJs size={40} className="text-green-500" />
              </div>
              <span className="transition-colors duration-300 hover:text-green-500">Node.js</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-indigo-400/60">
                <SiPhp size={40} className="text-indigo-400" />
              </div>
              <span className="transition-colors duration-300 hover:text-indigo-400">PHP</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-400/60">
                <SiMysql size={40} className="text-blue-400" />
              </div>
              <span className="transition-colors duration-300 hover:text-blue-400">MySQL</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-yellow-500/60">
                <SiFirebase size={40} className="text-yellow-500" />
              </div>
              <span className="transition-colors duration-300 hover:text-yellow-500">Firebase</span>
            </div>

          </div>
        </div>

        {/* Tools & Technologies */}
        <div className="border border-gray-700 rounded-lg p-6 hover:border-blue-500 transition">
          <h3 className="text-xl font-semibold mb-5 text-center text-gray-100">Tools & Technologies</h3>
          <div className="grid grid-cols-2 gap-6 text-center text-gray-300">

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-blue-400/60">
                <VscVscode size={40} className="text-blue-400" />
              </div>
              <span className="transition-colors duration-300 hover:text-blue-400">VS Code</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-orange-500/60">
                <FaGitAlt size={40} className="text-orange-500" />
              </div>
              <span className="transition-colors duration-300 hover:text-orange-500">Git</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-gray-300/60">
                <FaGithub size={40} className="text-gray-300" />
              </div>
              <span className="transition-colors duration-300 hover:text-gray-300">GitHub</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-green-500/60">
                <SiMongodb size={40} className="text-green-500" />
              </div>
              <span className="transition-colors duration-300 hover:text-green-500">MongoDB</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-orange-400/60">
                <SiPostman size={40} className="text-orange-400" />
              </div>
              <span className="transition-colors duration-300 hover:text-orange-400">Postman</span>
            </div>

            <div className="flex flex-col items-center space-y-2 cursor-pointer transform transition duration-300 hover:scale-110">
              <div className="border border-gray-600 rounded-lg p-3 inline-flex transition-shadow duration-300 hover:shadow-lg hover:shadow-pink-500/60">
                <FaFigma size={40} className="text-pink-500" />
              </div>
              <span className="transition-colors duration-300 hover:text-pink-500">Figma</span>
            </div>

          </div>
        </div>

      </div>

    </section>
  )
}

export default Skills
