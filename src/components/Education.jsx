import { motion } from "framer-motion";

function Education() {
  const MotionTitle = motion.h2;
  const MotionSection = motion.div;
  const MotionSubtitle = motion.p;

  // Animation variants for framer-motion
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const cardHover = {
    whileHover: { scale: 1.05, boxShadow: "0 15px 30px rgba(0,0,0,0.3)" },
  };

  return (
    <section className="py-20 px-4 md:px-8 bg-linear-to-br from-slate-950 via-indigo-950 to-black text-white min-h-screen flex flex-col justify-center" id="education">
      
      {/* Title */}
      <div className="max-w-2xl mx-auto text-center mb-4">
        <MotionTitle
          className="text-3xl md:text-4xl font-bold text-white"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          Education
        </MotionTitle>

        {/* Catchy line */}
          <MotionSubtitle
          className="text-center text-gray-300 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          My academic journey that built a strong foundation in computer science,
          programming, and modern software development.
        </MotionSubtitle>
      </div>

      <div className="max-w-5xl mx-auto space-y-6 lg:space-y-8">

        {/* B.Tech */}
        <MotionSection
          className="bg-gray-950 p-8 rounded-2xl border border-gray-800 shadow-lg"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          {...cardHover}
        >
          <h3 className="text-2xl font-semibold text-white mb-2">
            Bachelor of Technology – Computer Science Engineering
          </h3>
          <p className="text-gray-400 mb-1">
            Lovely Professional University – Phagwara, Punjab
          </p>
          <p className="text-gray-400 mb-3">
            Aug 2023 – June 2027 (Expected)
          </p>
          <p className="text-gray-300 mb-2">
            Currently pursuing B.Tech in Computer Science Engineering with a focus on programming, data structures, and web development.
          </p>
          <p className="text-gray-300 font-medium">
            Current CGPA: 6.25
          </p>
        </MotionSection>

        {/* 12th */}
        <MotionSection
          className="bg-gray-950 p-8 rounded-2xl border border-gray-800 shadow-lg"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          {...cardHover}
        >
          <h3 className="text-2xl font-semibold text-white mb-2">
            Higher Secondary Education
          </h3>
          <p className="text-gray-400 mb-1">
            Sikh National Collegiate School – Banga, Punjab
          </p>
          <p className="text-gray-400 mb-3">
            Mar 2022 – May 2023
          </p>
          <p className="text-gray-300 mb-2">
            Completed higher secondary education with a focus on Information Technology and core science subjects.
          </p>
          <p className="text-gray-300 font-medium">
            Score: 81%
          </p>
        </MotionSection>

        {/* 10th */}
        <MotionSection
          className="bg-gray-950 p-8 rounded-2xl border border-gray-800 shadow-lg"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          {...cardHover}
        >
          <h3 className="text-2xl font-semibold text-white mb-2">
            Secondary Education
          </h3>
          <p className="text-gray-400 mb-1">
            St. Joseph Convent School – Nawanshahr, Punjab
          </p>
          <p className="text-gray-400 mb-3">
            Apr 2007 – May 2021
          </p>
          <p className="text-gray-300">
            Completed matriculation with 93% and gained foundational computer skills.
          </p>
        </MotionSection>

      </div>
    </section>
  );
}

export default Education;