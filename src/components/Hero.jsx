import { IoArrowDown } from "react-icons/io5";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-[#0b1120] via-[#0a0f1a] to-[#05080f] px-6"
    >
      {/* Greeting */}
      <p className="font-sans font-medium tracking-wide text-indigo-400">
        Hi, I’m Zet 👋
      </p>

      {/* Heading */}
      <h1 className="mt-4 text-4xl font-bold text-transparent font-heading md:text-6xl bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400">
        Full-stack Developer & Designer
      </h1>

      {/* Subtitle */}
      <p className="max-w-xl mt-6 font-sans text-gray-400">
        I build beautiful, modern, and responsive web experiences with React,
        TailwindCSS, and Node.js — focusing on clean code and smooth user
        experiences.
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-10">
        <a
          href="#projects"
          className="px-6 py-3 font-sans font-semibold text-white transition rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400"
        >
          View My Work
        </a>
        <a
          href="#contact"
          className="px-6 py-3 font-sans font-semibold text-indigo-400 transition border border-indigo-500 rounded-lg hover:bg-indigo-500/10"
        >
          Contact Me
        </a>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute text-indigo-400 bottom-10 animate-bounce">
        <IoArrowDown size={28} />
      </div>
    </section>
  );
};

export default Hero;
