import { LiaCertificateSolid } from "react-icons/lia";
import { TbCertificate } from "react-icons/tb";

function Certificates() {
  return (
    <section
      id="certificates"
      className="py-20 px-4 md:px-10 bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white min-h-screen flex flex-col justify-center"
    >

      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center mb-12 opacity-0 fade-in-up">
        <h2 className="text-3xl md:text-4xl font-bold">Certificates</h2>
        <p className="text-gray-300 mt-3">
          Recognized programs and certificates that prove my practical skills in AI, full-stack, and software engineering.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">

        {/* Certificate 1 */}
        <div className="bg-slate-900/90 border border-cyan-500/15 p-5 rounded-2xl flex flex-col justify-between shadow-lg shadow-cyan-500/10 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30 opacity-0 fade-in-up md:h-full">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-300 font-semibold mb-3">
              <TbCertificate /> Certificate
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">
              Computational Theory: Language Principle & Finite Automata Theory
            </h3>

            <p className="text-gray-400">
              Infosys
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Certificate • Aug 2025
            </p>
          </div>

          <a
            href="https://drive.google.com/file/d/1EihCBRGcpOA3gAbO-1-4EgSIsjR0_gib/view"
            target="_blank"
            className="flex items-center justify-center gap-2 mt-6 bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-cyan-400 transition"
          >
            <LiaCertificateSolid /> View Certificate
          </a>
        </div>

        {/* Certificate 2 */}
        <div className="bg-slate-900/90 border border-cyan-500/15 p-5 rounded-2xl flex flex-col justify-between shadow-lg shadow-cyan-500/10 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30 opacity-0 fade-in-up delay-75 md:h-full">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-300 font-semibold mb-3">
              <TbCertificate /> Certificate
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">
              Build Generative AI Apps and Solutions with No-Code Tool
            </h3>

            <p className="text-gray-400">
              Infosys
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Certificate • Aug 2025
            </p>
          </div>

          <a
            href="https://drive.google.com/file/d/1AcmEdg7IPORh9O74DTHBWeNTb2VBMQQg/view"
            target="_blank"
            className="flex items-center justify-center gap-2 mt-6 bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-cyan-400 transition"
          >
            <LiaCertificateSolid /> View Certificate
          </a>
        </div>

        {/* Certificate 3 */}
        <div className="bg-slate-900/90 border border-cyan-500/15 p-5 rounded-2xl flex flex-col justify-between shadow-lg shadow-cyan-500/10 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30 opacity-0 fade-in-up delay-150 md:h-full">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-300 font-semibold mb-3">
              <TbCertificate /> Certificate
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">
              ChatGPT-4 Prompt Engineering: Chatgpt, Generative AI & LLM
            </h3>

            <p className="text-gray-400">
              Infosys
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Certificate • Aug 2025
            </p>
          </div>

          <a
            href="https://drive.google.com/file/d/1fGFAJUGcUwZz1xlXZ2dss5RrucbmKq94/view"
            target="_blank"
            className="flex items-center justify-center gap-2 mt-6 bg-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-cyan-400 transition"
          >
            <LiaCertificateSolid /> View Certificate
          </a>
        </div>

      </div>

    </section>
  )
}

export default Certificates