const Portfolio = () => {
  return (
    <section
      id="portfolio"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-black text-white px-5 md:px-10 py-10"
    >
      {/* Left Content */}
      <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-500">
          Portfolio
        </h1>

        {/* Project 1 */}
        <div className="bg-gray-900 p-4 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg">
          <h2 className="text-xl md:text-2xl font-semibold">
            Add User CRUD Project
          </h2>

          <p className="text-base mt-3 leading-6 text-gray-300">
            Built a React CRUD application with Add, Edit, Update and Delete
            functionalities using API integration.
          </p>

          <p className="text-base mt-3 mb-4 text-orange-500 font-semibold">
            React JS • JavaScript • Tailwind CSS • Fetch API
          </p>

          <a
            href="https://user-hub-green.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-orange-500 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105"
          >
            View Project
          </a>
        </div>

        {/* Project 2 */}
        <div className="bg-gray-900 p-4 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-lg">
          <h2 className="text-xl md:text-2xl font-semibold">
            Personal Portfolio Website
          </h2>

          <p className="text-base mt-3 leading-6 text-gray-300">
            Designed and developed a responsive single-page portfolio website
            to showcase my skills and projects.
          </p>

          <p className="text-base mt-3 mb-4 text-orange-500 font-semibold">
            React JS • Tailwind CSS • Responsive Design
          </p>

          <button className="bg-orange-500 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105">
            View Project
          </button>
        </div>
      </div>

      {/* Right Image - Desktop Only */}
      <div className="hidden md:flex md:w-1/2 justify-center">
        <div className="w-96 h-96 bg-orange-500 rounded-tl-[120px] rounded-br-[120px] flex items-end justify-center transition-all duration-500 hover:scale-105">
          <img
            src="/download (1).png"
            alt="Harini"
            className="h-[450px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Portfolio;