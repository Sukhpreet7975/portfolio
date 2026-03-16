import { SiGmail, SiGithub } from "react-icons/si";
import { TbBrandLinkedin } from "react-icons/tb";
import { FiPhone, FiMapPin } from "react-icons/fi";

function Contact() {
  return (
    <section id="contact" className="py-20 px-4 md:px-6 bg-linear-to-br from-indigo-950 via-slate-900 to-black text-white min-h-screen flex flex-col justify-center">
      <div className="max-w-2xl mx-auto text-center mb-3">
        <h2 className="text-3xl font-bold">Contact</h2>
        <h3 className="text-xl text-gray-300 mt-2">Get in touch with me</h3>
      </div>

      <p className="text-center text-gray-400 max-w-2xl mx-auto mb-12">
        I’m currently open to internship and full-time opportunities. If you
        have a question, a project idea, or would simply like to connect, feel
        free to reach out — I’d be happy to hear from you.
      </p>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* Email */}
        <div className="flex items-center gap-4 p-5 border border-gray-700 rounded-xl hover:border-red-400 transition">
          <div className="p-3 bg-gray-800 rounded-lg border border-gray-700">
            <SiGmail className="text-red-500 text-xl" />
          </div>
          <a
            href="mailto:sukhpreet7975@gmail.com"
            className="text-gray-300 hover:text-red-400"
          >
            sukhpreet7975@gmail.com
          </a>
        </div>

        {/* GitHub */}
        <div className="flex items-center gap-4 p-5 border border-gray-700 rounded-xl hover:border-gray-400 transition">
          <div className="p-3 bg-gray-800 rounded-lg border border-gray-700">
            <SiGithub className="text-white text-xl" />
          </div>
          <a
            href="https://github.com/Sukhpreet7975"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-gray-200"
          >
            github.com/Sukhpreet7975
          </a>
        </div>

        {/* LinkedIn */}
        <div className="flex items-center gap-4 p-5 border border-gray-700 rounded-xl hover:border-blue-500 transition">
          <div className="p-3 bg-gray-800 rounded-lg border border-gray-700">
            <TbBrandLinkedin className="text-blue-500 text-xl" />
          </div>
          <a
            href="https://linkedin.com/in/sukhpreet-singh7975"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-blue-400"
          >
            linkedin.com/in/sukhpreet-singh7975
          </a>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-4 p-5 border border-gray-700 rounded-xl hover:border-green-400 transition">
          <div className="p-3 bg-gray-800 rounded-lg border border-gray-700">
            <FiPhone className="text-green-400 text-xl" />
          </div>
          <p className="text-gray-300">+91 8146857975</p>
        </div>

        {/* Location */}
        <div className="flex items-center gap-4 p-5 border border-gray-700 rounded-xl md:col-span-2 hover:border-yellow-400 hover:scale-105 hover:shadow-lg transition">
          <div className="p-3 bg-gray-800 rounded-lg border border-gray-700">
            <FiMapPin className="text-yellow-400 text-xl" />
          </div>
          <p className="text-gray-300">Nawanshahr, Punjab</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
