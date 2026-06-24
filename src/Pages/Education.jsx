const Education = () => {
  return (
    <section
      id="education"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-black text-white px-5 md:px-10 py-10"
    >
      {/* Left Content */}
      <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-500">
          Education
        </h1>

        <div className="bg-gray-900 p-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg">
          <h2 className="text-2xl md:text-3xl font-semibold">
            B.Sc Computer Science
          </h2>

          <p className="text-lg md:text-xl mt-3 text-gray-300">
            Periyar University
          </p>

          <p className="text-base md:text-lg mt-2 text-gray-400">
            2022 - 2025
          </p>

          <p className="text-base md:text-lg mt-4 leading-7 text-gray-300">
            Completed my Bachelor's degree in Computer Science
            with a strong interest in Web Development and
            Frontend Technologies.
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg">
          <h2 className="text-2xl font-semibold">
            Continuous Learning
          </h2>

          <p className="text-base md:text-lg mt-3 text-gray-300">
            Learning React JS, Tailwind CSS and building projects
            to improve practical development skills.
          </p>
        </div>
      </div>

      {/* Right Image - Desktop Only */}
      <div className="hidden md:flex md:w-1/2 justify-center">
        <div className="w-96 h-94 bg-orange-500 rounded-tl-[120px] rounded-br-[120px] relative transition-all duration-500 hover:scale-105">
          <img
            src="/download (1).png"
            alt="Harini"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[450px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Education;