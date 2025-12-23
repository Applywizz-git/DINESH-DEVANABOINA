


import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download, Eye } from 'lucide-react';
import * as Scroll from 'react-scroll';

const { scroller } = Scroll;

const Hero: React.FC = () => {
  const [currentTech, setCurrentTech] = useState(0);
  const technologies = ['Generative AI', 'LLMs', 'RAG Systems', 'AI Agents', 'Machine Learning'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTech((prev) => (prev + 1) % technologies.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    scroller.scrollTo('projects', {
      duration: 800,
      delay: 0,
      smooth: 'easeInOutQuart',
      offset: -80
    });
  };

  const scrollToAbout = () => {
    scroller.scrollTo('about', {
      duration: 800,
      delay: 0,
      smooth: 'easeInOutQuart',
      offset: -80
    });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-50 via-primary-50 to-muted-50 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900"
    >
      {/* Animated Background */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <h2 className="text-base sm:text-lg md:text-xl font-medium text-muted-600 dark:text-muted-400 mb-2">
                Hello, I'm
              </h2>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-black text-neutral-900 dark:text-white leading-tight">
                DINESH
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-muted-500">
                  DEVANABOINA
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-4 sm:mb-6 h-auto sm:h-16 md:h-20 flex items-center justify-center lg:justify-start"
            >
              <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-display font-bold text-neutral-700 dark:text-neutral-300">
                Building Scalable AI Solutions with{' '}
                <motion.span
                  key={currentTech}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400"
                >
                  {technologies[currentTech]}
                </motion.span>
              </h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-400 mb-6 md:mb-8 leading-relaxed max-w-2xl"
            >
              Result-driven Generative AI Engineer with 3+ years of experience building RAG systems, LLM-powered applications, AI agents, and ML pipelines across enterprise environments. Skilled in GPT-4, LLaMA, LangChain, and deploying scalable GenAI services.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
            >
              <motion.button
                onClick={scrollToProjects}
                whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(212, 165, 116, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base bg-gradient-to-r from-primary-400 to-primary-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <Eye className="mr-2" size={20} />
                View Projects
              </motion.button>

              <motion.a
                href="/RESUME_DINESH DEVANABOINA_GEN AI 1 (1).pdf"
                download
                whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(90, 90, 90, 0.2)' }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white border-2 border-neutral-200 dark:border-neutral-700 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <Download className="mr-2" size={20} />
                Download Resume
              </motion.a>
            </motion.div>
          </div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4, type: 'spring', stiffness: 100 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glowing background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-400/20 via-accent-400/20 to-muted-500/20 rounded-3xl blur-2xl transform rotate-6 scale-110"></div>

              {/* Profile photo */}
              <div className="relative w-64 h-80 sm:w-80 sm:h-96 md:w-96 md:h-auto bg-gradient-to-br from-primary-200 via-accent-200 to-muted-200 dark:from-primary-800 dark:via-accent-800 dark:to-muted-800 rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/50 to-transparent"></div>
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                  <div className="text-white font-display font-bold text-lg sm:text-xl">GenAI Engineer</div>
                  <div className="text-white/80 text-xs sm:text-sm">LLMs • RAG • Agents</div>
                </div>
                <img
                  src="/profile_photo.png"
                  alt="Dinesh Devanaboina"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        whileHover={{ y: 5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-neutral-400 hover:text-primary-400 transition-colors duration-300"
      >
        <ChevronDown size={32} className="animate-bounce" />
      </motion.button>
    </section>
  );
};

export default Hero;
