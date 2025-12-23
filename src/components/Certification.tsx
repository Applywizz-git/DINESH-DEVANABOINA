import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Calendar, ExternalLink } from 'lucide-react';

interface Certification {
  title: string;
  organization: string;
  date: string;
  logo: string;
  color: 'primary' | 'secondary' | 'accent' | 'muted';
}

const Certifications: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const certifications: Certification[] = [
    {
      title: 'LangChain for LLM Applications',
      organization: 'DeepLearning.AI',
      date: '2024',
      logo: '/Certification2.webp',
      color: 'primary'
    },
    {
      title: 'Generative AI for Everyone',
      organization: 'DeepLearning.AI',
      date: '2024',
      logo: '/ibm.png',
      color: 'accent'
    },
    {
      title: 'Agentic AI Workflows',
      organization: 'DeepLearning.AI',
      date: '2024',
      logo: '/Certification2.webp',
      color: 'muted'
    },
    {
      title: 'Building Applications with Vector Databases',
      organization: 'DataCamp',
      date: '2024',
      logo: '/ibm.png',
      color: 'secondary'
    },
    {
      title: 'Building and Evaluating Advanced RAG Systems',
      organization: 'Coursera',
      date: '2024',
      logo: '/Certification2.webp',
      color: 'primary'
    },
    {
      title: 'Prompt Engineering for Generative AI',
      organization: 'LinkedIn Learning',
      date: '2024',
      logo: '/ibm.png',
      color: 'accent'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      primary: 'from-primary-400 to-primary-600',
      secondary: 'from-secondary-400 to-secondary-600',
      accent: 'from-accent-400 to-accent-600',
      muted: 'from-muted-400 to-muted-600'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.primary;
  };

  return (
    <section
      id="certifications"
      ref={ref}
      className="py-20 lg:py-32 bg-white dark:bg-neutral-900 relative overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-6">
            Licenses & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full mb-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white dark:bg-neutral-800 rounded-2xl p-4 sm:p-6 shadow-lg border border-neutral-100 dark:border-neutral-700 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${getColorClasses(cert.color)} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Award className="w-6 h-6" />
                </div>
                <div className="flex items-center text-sm font-medium text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-700/50 px-3 py-1 rounded-full">
                  <Calendar className="w-3 h-3 mr-1.5" />
                  {cert.date}
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                {cert.title}
              </h3>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-medium mb-4">
                {cert.organization}
              </p>

              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-700 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                  Credential
                </span>
                <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-primary-500 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
