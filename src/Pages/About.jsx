const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-black text-white px-5 md:px-10 py-10"
    >
      {/* Left Image - Desktop Only */}
      <div className="hidden md:flex md:w-1/2 justify-center">
        <div className="w-96 h-96 bg-orange-500 rounded-tl-[120px] rounded-br-[120px] relative transition-all duration-500 hover:scale-105">
          <img
            src="/download (1).png"
            alt="Harini"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[450px] object-contain"
          />
        </div>
      </div>

      {/* Right Content */}
      <div className="w-full md:w-1/2 space-y-5 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-500">
          About Me
        </h1>

        <p className="text-lg md:text-xl leading-8 text-gray-300">
          I am a passionate Computer Science graduate with a strong
          interest in frontend development and creating responsive,
          user-friendly web applications.
        </p>

        <p className="text-lg md:text-xl leading-8 text-gray-300">
          I enjoy working with HTML, CSS, Tailwind CSS, JavaScript
          and React JS. I am always eager to learn new technologies
          and improve my skills.
        </p>

        <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
          <div className="bg-gray-900 px-5 py-3 rounded-xl hover:bg-orange-500 transition-all duration-300">
            🎓 Graduate 2025
          </div>

          <div className="bg-gray-900 px-5 py-3 rounded-xl hover:bg-orange-500 transition-all duration-300">
            💻 Frontend Developer
          </div>

          <div className="bg-gray-900 px-5 py-3 rounded-xl hover:bg-orange-500 transition-all duration-300">
            🚀 React Enthusiast
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;