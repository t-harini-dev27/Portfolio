const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-black text-white px-5 md:px-10 py-10"
    >
      {/* Left Content */}
      <div className="w-full md:w-1/2 space-y-5 text-center md:text-left order-2 md:order-1">
        <h2 className="text-2xl md:text-3xl animate-pulse">
          Hello!
        </h2>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          I Am <span className="text-orange-500">Harini</span>
        </h1>

        <p className="text-lg md:text-xl leading-8 text-gray-300">
          I am Harini, a passionate Computer Science graduate.
          I love building clean, responsive websites using
          <span className="text-orange-500">
            {" "}HTML, Tailwind CSS, JavaScript and React JS.
          </span>
          {" "}Always eager to learn new technologies and grow as a web developer.
        </p>

        <a
          href="#contact"
          className="inline-block bg-orange-500 px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
        >
          Hire Me
        </a>
      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/2 flex justify-center mb-10 md:mb-0 order-1 md:order-2">
        <div className="w-96 h-96 bg-orange-500 rounded-tl-[120px] rounded-br-[120px] relative transition-all duration-500 hover:scale-105">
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

export default Home;
