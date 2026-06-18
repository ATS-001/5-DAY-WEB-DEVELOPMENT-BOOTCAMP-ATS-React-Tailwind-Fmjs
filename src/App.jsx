import React, { useState } from 'react';
import { motion } from 'framer-motion';

function App() {
  const [showCard, setShowCard] = useState(false);
  const [darkTextMode, setDarkTextMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const toggleMenu = () => {
    if (window.innerWidth <= 768) {
      setIsMenuOpen(!isMenuOpen);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Name: " + formData.name);
    console.log("Email: " + formData.email);
    alert(`Form Submitted successfully for: ${formData.name}`);
  };

  // Button baseline styles with active pop interactions
  const btnClass = "inline-flex items-center justify-center px-4 py-2 bg-[#222222] text-white font-bold rounded-lg cursor-pointer transition-all duration-200 hover:bg-black hover:scale-105 active:scale-95";

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${darkTextMode ? "text-white" : "text-[#030303]"}`}>
      
      {/* HEADER SECTION - Smooth Slide Down Animation */}
      <motion.header 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center p-6 bg-[#ece05d] border-b border-gray-200"
      >
        <nav className="flex flex-col items-center mb-5 bg-gray-500 p-2.5 rounded-xl max-w-4xl mx-auto">
          <button 
            className="md:hidden bg-[#ece05d] text-[#030303] font-bold px-4 py-2 rounded-lg cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95" 
            onClick={toggleMenu}
          >
            Menu
          </button>
          
          <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-5 mt-2 md:mt-0 text-center w-full justify-center`}>
            <a href="#about" onClick={toggleMenu} className={`no-underline font-bold transition-colors hover:text-white ${darkTextMode ? 'text-white' : 'text-[#ece05d]'}`}>About</a>
            <a href="#projects" onClick={toggleMenu} className={`no-underline font-bold transition-colors hover:text-white ${darkTextMode ? 'text-white' : 'text-[#ece05d]'}`}>Projects & Skills</a>
            <a href="#contact" onClick={toggleMenu} className={`no-underline font-bold transition-colors hover:text-white ${darkTextMode ? 'text-white' : 'text-[#ece05d]'}`}>Contact</a>
          </div>
        </nav>
        <h1 className="text-3xl font-bold tracking-tight mb-2">My Portfolio</h1>
        <p className="text-sm opacity-90">Welcome to my Portfolio page. I'm a Web-Developer learning Web Development.</p>
      </motion.header>

      {/* HERO SECTION - Smooth Slide in from the Left Animation */}
      <motion.section 
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        className="bg-[#98eeba] text-[#222121] flex flex-col md:flex-row items-center p-8 md:py-12 gap-8 rounded-2xl m-4 shadow-sm"
      >
        <div className="flex-1 md:mx-12">
          <h1 className="text-4xl font-extrabold mb-4">Aaron Thalakkottor Sooraj</h1>
          <p className="text-lg italic font-medium">"Building creative digital systems where technology, AI, design, and storytelling intersect."</p>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <img 
            src="https://m.media-amazon.com/images/I/51pV9tRt+ZL._AC_UF1000,1000_QL80_.jpg" 
            alt="Profile" 
            className="max-w-full h-[250px] md:h-[300px] rounded-2xl object-cover shadow-md"
          />
        </div>
      </motion.section>

      {/* ABOUT SECTION - Fades up from below */}
      <motion.section 
        id="about" 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-center p-10 bg-[#97def3] rounded-2xl m-4 shadow-sm"
      >
        <h2 className="text-2xl font-bold mb-3">About</h2>
        <div className="max-w-[720px] mx-auto flex flex-col gap-2 opacity-90 font-medium">
          <p>I have built this dynamic web application using React.js components, active hooks, and states along with Tailwind CSS and Framer-Motion.</p>
          <p>I'm pursuing Btech CSE at Vidya Academy of Science and Technology, Thalakkottukara, Thrissur</p>
          <p>This Website is created for the cause of the Webinar series conducted by MuLearn GECI × INOVUS LABS IEDC on 12-16th June 2026</p>
        </div>
      </motion.section>

      {/* PROJECTS & SKILLS SECTION - Scale up animation */}
      <motion.section 
        id="projects" 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="flex flex-col md:flex-row justify-around p-10 bg-[#e7794a] rounded-2xl m-4 border-t border-b border-gray-200 gap-8"
      >
        <div className="flex-1 max-w-md bg-white/10 p-6 rounded-2xl backdrop-blur-xs">
          <h2 className="text-2xl font-bold mb-4 text-black">Projects</h2>
          <ul className="list-disc pl-5 flex flex-col gap-2 font-semibold">
            <li><a href="https://aaronts127pdz.vercel.app" className="text-black hover:underline hover:text-white transition-colors">Personal Portfolio/Resume</a></li>
            <li><a href="https://hexnicai.vercel.app" className="text-black hover:underline hover:text-white transition-colors">HexnicAI</a></li>
            <li><a href="https://sites.google.com/view/aja-ecca" className="text-black hover:underline hover:text-white transition-colors">ECCA</a></li>
            <li><a href="#" className="text-black hover:underline hover:text-white transition-colors">C-WATS</a></li>
            <li className="text-black">ETC.</li>
          </ul>
        </div>
        <div className="flex-1 max-w-md bg-white/10 p-6 rounded-2xl backdrop-blur-xs">
          <h2 className="text-2xl font-bold mb-4 text-black">Skills</h2>
          <ol className="list-decimal pl-5 flex flex-col gap-1 font-semibold text-black">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>Python</li>
            <li>C</li>
            <li>C#</li>
            <li>Linux ShellScript</li>
            <li>MySql</li>
            <li>React</li>
            <li>Tailwind Css</li>
            <li>Framer-Motion</li>
          </ol>
        </div>
      </motion.section>

      {/* CONTACT SECTION */}
      <motion.section 
        id="contact" 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="text-center p-10 bg-[#f5aeae] rounded-2xl m-4 shadow-sm"
      >
        <h2 className="text-2xl font-bold mb-4">Contact</h2>
        <form onSubmit={handleFormSubmit} className="flex flex-col max-w-[300px] mx-auto gap-2 text-left">
          <label className="font-semibold text-sm">Name :</label>
          <input 
            type="text" 
            className="p-2 border border-gray-300 rounded-lg bg-white text-[#030303] focus:outline-hidden focus:ring-2 focus:ring-gray-400"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <label className="font-semibold text-sm">Email :</label>
          <input 
            type="text" 
            className="p-2 border border-gray-300 rounded-lg bg-white text-[#030303] focus:outline-hidden focus:ring-2 focus:ring-gray-400"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <button type="submit" className={`${btnClass} mt-2`}>Send Message</button>
        </form>
      </motion.section>

      {/* FLOATING SOCIAL CARD ELEMENT - Dynamic animation when toggled */}
      {showCard && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="bg-white text-[#030303] p-6 text-center border border-gray-200 max-w-[320px] mx-auto my-6 rounded-2xl shadow-xl flex flex-col gap-2"
        >
          <h3 className="text-xl font-bold">Aaron Thalakkottor Sooraj</h3>
          <p className="text-sm font-semibold text-gray-500 bg-gray-100 py-0.5 px-2 rounded-md inline-block mx-auto">VibeCoder</p>
          <p className="font-bold text-sm mt-1">Socials</p>
          <div className="flex flex-wrap gap-2 justify-center items-center text-xs font-bold text-gray-700">
            <a href="https://aaronts127pdz.vercel.app" className="hover:text-blue-600 underline">Portfolio</a> • 
            <a href="https://www.linkedin.com/in/aaronts127pdz/" className="hover:text-blue-600 underline">LinkedIn</a> • 
            <a href="https://github.com/ATS-001/" className="hover:text-blue-600 underline">GitHub</a> • 
            <a href="https://x.com/ATSpdz" className="hover:text-blue-600 underline">X</a> • 
            <a href="https://youtube.com/@ats_pdz" className="hover:text-blue-600 underline">YouTube</a>
          </div>
        </motion.div>
      )}
      
      {/* FOOTER */}
      <footer className="flex flex-col items-center gap-3.5 p-8 bg-[#514f4f] text-[#f7f7f7] rounded-t-3xl mt-8 shadow-inner">
        <div className="flex flex-wrap gap-3 justify-center">
          <button onClick={() => window.location.href='https://aaronts127pdz.vercel.app/'} className={btnClass}>Visit My Website</button>
          <button onClick={() => setDarkTextMode(!darkTextMode)} className={btnClass}>Change Text Mode</button>
          <button onClick={() => setShowCard(!showCard)} className={btnClass}>My Card</button>
        </div>
        <span className="text-xs tracking-wider opacity-70 font-semibold mt-1">©ATS_PDZ Since 2023 | ALL RIGHTS RESERVED.</span>
      </footer>

    </div>
  );
}

export default App;
