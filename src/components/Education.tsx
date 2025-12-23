import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';

const Education: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const education = [
    {
      degree: 'Master of Science in Computer Science',
      school: 'The University of Kansas',
      location: 'Lawrence, KS',
      period: 'Jan 2023 – Dec 2024',
      description:
        'Specialized in Artificial Intelligence, Machine Learning, and Big Data Analytics. Conducted research on RAG systems and LLM optimization.',
      highlights: [
        'Artificial Intelligence & Machine Learning',
        'Big Data Analytics & Cloud Computing',
        'Algorithm Design & Analysis',
        'Database Management Systems'
      ]
    },
    {
      degree: 'Master of Technology in Software Engineering',
      school: 'Vellore Institute of Technology',
      location: 'Chennai, India',
      period: 'Jun 2017 – Apr 2022',
      description:
        'Advanced study in software engineering principles, system design, and enterprise application development.',
      highlights: [
        'Software Architecture & Design',
        'Enterprise Application Development',
        'Data Structures & Algorithms',
        'Advanced Database Systems'
      ]
    }
  ];

  return (
    <section
      id="education"
      ref={ref}
      className="py-20 lg:py-32 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-neutral-900 dark:to-neutral-800 relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200/20 dark:bg-primary-900/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-200/20 dark:bg-accent-900/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Education
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Academic background and specialized coursework.
          </p>
        </motion.div>

        <div className="space-y-12">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
              className="bg-white/50 dark:bg-neutral-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-700 shadow-xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 dark:bg-primary-900/20 rounded-bl-full -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-110"></div>

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {edu.degree}
                    </h3>
                    <div className="flex items-center text-base sm:text-lg text-primary-600 dark:text-primary-400 font-medium">
                      <GraduationCap className="w-5 h-5 mr-2" />
                      {edu.school}
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end gap-2 text-neutral-500 dark:text-neutral-400 text-sm font-medium">
                    <div className="flex items-center bg-white dark:bg-neutral-900 px-3 py-1 rounded-full shadow-sm border border-neutral-200 dark:border-neutral-700">
                      <Calendar className="w-4 h-4 mr-2 text-primary-500" />
                      {edu.period}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {edu.location}
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                  {edu.description}
                </p>

                <div>
                  <h4 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider mb-3 flex items-center">
                    <BookOpen className="w-4 h-4 mr-2 text-accent-500" />
                    Key Coursework
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-2 sm:px-3 py-1 text-xs sm:text-sm bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 rounded-lg border border-neutral-200 dark:border-neutral-700 shadow-sm hover:border-primary-300 dark:hover:border-primary-700 transition-colors"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
