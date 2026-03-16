import certificate from "../assets/cipher-dsa-certificate.jpg";

function Training() {
  return (
    <section id="training" className="py-20 px-4 md:px-10 bg-linear-to-br from-violet-950 via-indigo-950 to-slate-900 text-white min-h-screen flex flex-col justify-center">

      <div className="max-w-6xl mx-auto">

        <div className="max-w-2xl mx-auto text-center mb-4">
          <h2 className="text-3xl font-bold">Training</h2>
          <p className="text-gray-300 mt-2">Sharpening problem-solving skills through algorithms and data structures</p>
        </div>

        <div className="bg-linear-to-br from-slate-900 via-gray-900 to-indigo-900 p-8 rounded-3xl shadow-2xl border border-white/10">

          {/* Flex container */}
          <div className="flex flex-col lg:flex-row gap-10 items-start">

            {/* Certificate Left */}
            <div className="lg:w-1/2 flex justify-center">
              <img
                src={certificate}
                alt="Ciperschools DSA Certificate"
                className="rounded-xl shadow-2xl border border-gray-700 w-full max-w-lg"
              />
            </div>

            {/* Content Right */}
            <div className="lg:w-1/2">

              <h3 className="text-xl font-semibold">
                Data Structures & Algorithms – Ciperschools
              </h3>

              <p className="text-gray-400 mt-1">
                Jun 2025 – Jul 2025
              </p>

              <p className="text-gray-300 mt-6 leading-relaxed">
                Completed an intensive training program focused on building strong
                algorithmic and problem-solving skills using C++. The program
                emphasized writing efficient code, understanding algorithm
                complexity, and applying data structures to solve real-world
                computational problems.
              </p>

              <h4 className="text-lg font-semibold mt-8 mb-4">
                Key Highlights
              </h4>

              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  Analyzed algorithm performance using Big-O time and space complexity to design optimized solutions.
                </li>
                <li>
                  Solved multiple constrained programming problems under timed conditions, improving coding efficiency and problem-solving speed.
                </li>
                <li>
                  Implemented core data structures in C++ through extensive hands-on practice.
                </li>
                <li>
                  Applied DSA concepts by developing a Mental Health Simulator project, strengthening logical thinking and algorithmic understanding.
                </li>
              </ul>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Training;