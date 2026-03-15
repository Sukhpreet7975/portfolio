function About() {
  return (
    <section
      id="about"
      className="min-h-screen px-4 md:px-10 py-20 max-w-6xl mx-auto grid md:grid-cols-3 gap-8 lg:gap-12 items-center bg-linear-to-br from-slate-900 via-indigo-950 to-black text-white rounded-3xl shadow-2xl border border-white/10"
    >
      {/* Left Column: Text */}
      <div className="md:col-span-2 flex flex-col justify-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          About Sukhpreet Singh
        </h2>

        <p className="text-gray-300 leading-relaxed text-lg md:text-xl mb-4">
          I am a passionate Full Stack Web Developer and a B.Tech Computer
          Science student at Lovely Professional University, driven by curiosity
          and a strong interest in building modern web applications. My journey
          into technology began with a fascination for how software can solve
          real-world problems, which gradually turned into a passion for
          developing impactful digital solutions.
        </p>

        <p className="text-gray-300 leading-relaxed text-lg md:text-xl">
          With experience in technologies such as React.js, Node.js, JavaScript,
          and MongoDB, I enjoy building responsive and scalable web applications
          that combine functionality with clean and intuitive user experiences.
        </p>
      </div>

      {/* Right Column: Profile Image */}
      <div className="flex justify-center md:justify-end">
        <img
          src="/profile2.jpeg"
          alt="Sukhpreet Singh"
          className="max-w-xs md:max-w-sm rounded-3xl ring-2 ring-cyan-400/50 shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
        />
      </div>
    </section>
  );
}

export default About;
