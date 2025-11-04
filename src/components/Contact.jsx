import { BsTwitterX } from "react-icons/bs";
import { FiGithub, FiLinkedin } from "react-icons/fi";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-gradient-to-b from-[#0b1120] via-[#0a0f1a] to-[#05080f]"
    >
      <div className="w-full max-w-4xl space-y-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-transparent md:text-5xl font-heading bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400">
          Get In Touch
        </h2>

        {/* Subtext */}
        <p className="max-w-xl mx-auto font-sans text-gray-400">
          Whether you want to talk about web development, collaborate on a
          project, or just say hi — my inbox is always open.
        </p>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-6 text-gray-400">
          <a
            href="https://github.com/"
            target="_blank"
            className="hover:text-white hover:drop-shadow-[0_0_6px_#6b9dfc] hover:scale-105 transition"
          >
            <FiGithub size={28} />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            className="hover:text-[#0A66C2] hover:drop-shadow-[0_0_6px_#0A66C2] hover:scale-105 transition"
          >
            <FiLinkedin size={28} />
          </a>
          <a
            href="https://twitter.com/"
            target="_blank"
            className="hover:text-[#1DA1F2] hover:drop-shadow-[0_0_6px_#1DA1F2] hover:scale-105 transition"
          >
            <BsTwitterX size={28} />
          </a>
        </div>

        {/* Contact Form */}
        <form className="grid w-full max-w-xl gap-5 mx-auto mt-10">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 rounded-lg font-sans bg-[#0e1627] border border-indigo-900 text-gray-200 focus:outline-none focus:border-indigo-500 transition"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded-lg font-sans bg-[#0e1627] border border-indigo-900 text-gray-200 focus:outline-none focus:border-indigo-500 transition"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="p-3 rounded-lg font-sans bg-[#0e1627] border border-indigo-900 text-gray-200 focus:outline-none focus:border-indigo-500 transition"
          ></textarea>
          <button className="px-6 py-3 font-sans font-semibold text-white transition rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
