
const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-black text-white px-5 md:px-10 py-10"
    >
      {/* Left Content */}
      <div className="w-full md:w-1/2 space-y-6 text-center md:text-left order-2 md:order-1">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-500">
          Contact Me
        </h1>

        <p className="text-lg md:text-xl text-gray-300 leading-8">
          Thank you for visiting my portfolio. Feel free to connect with me through the following platforms.
        </p>

        <div className="space-y-4">
          <div className="bg-gray-900 p-5 rounded-2xl transition-all duration-300 hover:scale-105 hover:border hover:border-orange-500">
            <h2 className="text-xl font-semibold">
              📧 Email
            </h2>
             <a href="mailto:harinithiya14@gmail.com">
              <p className="text-gray-300 mt-2">
             harinithiya14@gmail.com
            </p>
             </a>
            
          </div>

          <div className="bg-gray-900 p-5 rounded-2xl transition-all duration-300 hover:scale-105 hover:border hover:border-orange-500">
            <h2 className="text-xl font-semibold">
              💻 GitHub
            </h2>

            <a href="https://github.com/">
             <p className="text-gray-300 mt-2">
              harini/github.com
            </p>
            </a>
           
          </div>

          <div className="bg-gray-900 p-5 rounded-2xl transition-all duration-300 hover:scale-105 hover:border hover:border-orange-500">
            <h2 className="text-xl font-semibold">
              🔗 LinkedIn
            </h2>

            <a href="https://www.linkedin.com/in/harini-t-499609254/">
            <p className="text-gray-300 mt-2">
              linkedin.com/in/harini-t-499609254/
            </p>
            </a>
          </div>
        </div>

        <a
  href="mailto:harinithiya14@gmail.com"
  className="inline-block bg-orange-500 px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
>
  Let's Connect
</a>
      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/2 flex justify-center mb-10 md:mb-0 order-1 md:order-2">
        <div className="w-72 h-72 md:w-96 md:h-96 bg-orange-500 rounded-tl-[100px] md:rounded-tl-[120px] rounded-br-[100px] md:rounded-br-[120px] relative transition-all duration-500 hover:scale-105">
          <img
            src="/download (1).png"
            alt="Harini"
            className="absolute bottom-0 left-4 md:left-8 h-320px md:h-450px"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;