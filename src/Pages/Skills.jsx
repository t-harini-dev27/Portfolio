import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import { MdOutlineDesktopWindows } from "react-icons/md";

const Skills = () => {
  const skills = [
    {
      name: "HTML",
      icon: <FaHtml5 className="text-orange-500" />,
    },
    {
      name: "CSS",
      icon: <FaCss3Alt className="text-blue-500" />,
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss className="text-cyan-400" />,
    },
    {
      name: "JavaScript",
      icon: <FaJs className="text-yellow-400" />,
    },
    {
      name: "React JS",
      icon: <FaReact className="text-cyan-400" />,
    },
    {
      name: "Git",
      icon: <FaGitAlt className="text-orange-600" />,
    },
    {
      name: "GitHub",
      icon: <FaGithub className="text-white" />,
    },
    {
      name: "Responsive Design",
      icon: <MdOutlineDesktopWindows className="text-orange-400" />,
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-black text-white px-5 md:px-10 py-10"
    >
      {/* Left Side Image */}
      <div className="hidden md:flex md:w-1/2 justify-center mb-10 md:mb-0">
        <div className="w-72 h-72 md:w-96 md:h-96 bg-orange-500 rounded-tl-[120px] rounded-br-[120px] relative transition-all duration-500 hover:scale-105">
          <img
            src="/download (1).png"
            alt="Harini"
            className="absolute bottom-0 left-8 h-[320px] md:h-[450px]"
          />
        </div>
      </div>

      {/* Right Side Content */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-8">
          Skills
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-8 leading-8">
          These are the technologies and tools I use to build responsive and
          user-friendly web applications.
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-xl mx-auto md:mx-0">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-4 border border-gray-700 bg-black px-5 py-4 rounded-xl transition-all duration-300 hover:border-orange-500 hover:scale-105 cursor-pointer"
            >
              <span className="text-3xl">{skill.icon}</span>

              <span className="text-lg md:text-xl font-medium">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;