const Resume = () => {
  return (
    <section
      id="resume"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-black text-white px-5 md:px-10 py-10"
    >
      {/* Left Image - Desktop only */}
      <div className="hidden md:flex md:w-1/2 justify-center mb-10 md:mb-0">
        <div className="w-72 h-72 md:w-96 md:h-96 bg-orange-500 rounded-tl-[100px] md:rounded-tl-[120px] rounded-br-[100px] md:rounded-br-[120px] relative transition-all duration-500 hover:scale-105">
          <img
            src="/download (1).png"
            alt="Harini"
            className="absolute bottom-0 left-8 h-[320px] md:h-[450px]"
          />
        </div>
      </div>

      {/* Right Content */}
      <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-500">
          Resume
        </h1>

        <p className="text-lg md:text-xl text-gray-300 leading-8">
          Download my resume to know more about my education,
          technical skills, certifications, and projects.
        </p>

        <div className="bg-gray-900 p-6 rounded-2xl transition-all duration-300 hover:scale-105">
          <h2 className="text-2xl font-semibold mb-4">
            My Resume
          </h2>

          <p className="text-gray-300 leading-7">
            You can add your resume PDF file later and enable
            the download button.
          </p>

          {/* Resume PDF add pannumbothu href maathiko */}
          <a
  href="/Resume.pdf"
  download="Harini_Resume.pdf"
  className="inline-block bg-orange-500 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-orange-600 transition-all duration-300 mt-4"
>
  Download Resume
</a>
        </div>
      </div>
    </section>
  );
};

export default Resume;
