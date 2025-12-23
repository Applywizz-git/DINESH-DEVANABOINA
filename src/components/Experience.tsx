




import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

const Experience: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences: ExperienceItem[] = [
    {
      company: 'AbbVie',
      role: 'Generative AI Engineer',
      period: 'Apr 2024 – Present',
      location: 'Austin, USA',
      responsibilities: [
        'Took ownership of building a production-grade RAG workflow using LangChain, LlamaIndex, FAISS and GPT-4, enabling teams to pull context-aware answers from clinical and regulatory archives which cut document search cycles by 40%.',
        'Introduced a domain-grounded LLM assistant that applied OpenAI GPT models with structured reasoning prompts and tool-use logic, allowing non-technical teams to interpret SOPs and study protocols faster and improving daily productivity.',
        'Improved vector retrieval by building a Hugging Face-based ingestion pipeline for cleaning, chunking and embedding clinical documents, boosting semantic match accuracy by 32%.',
        'Turned prompt governance by creating reusable patterns that leveraged role-based instructions, contextual memory and reason-steering techniques, ensuring LLM outputs stayed medically reliable.',
        'Evaluated retrieval and generation quality through RAGAS scoring and tuned embedding selection, chunk layouts and retriever depth which collectively raised factual accuracy and response reliability by 25%.',
        'Delivered scalable GenAI services by containerizing inference layers with Docker and deploying them through AWS Lambda and API Gateway, leading to a 28% reduction in cloud usage.',
        'Strengthened data compliance by integrating PII scrubbing, encrypted vector storage and RBAC-driven access paths to adhere to GxP, HIPAA and internal governance standards.',
        'Expanded automation capabilities by shaping agentic workflows in LangChain that coordinated multi-step tasks like cross-document consistency checks and metadata extraction.'
      ],
      technologies: [
        'GPT-4', 'LangChain', 'LlamaIndex', 'FAISS', 'AWS Lambda', 'Docker', 'Python', 'RAGAS'
      ]
    },
    {
      company: 'Quinbay',
      role: 'Machine Learning Intern',
      period: 'Mar 2021 – Dec 2022',
      location: 'Bengaluru, India',
      responsibilities: [
        'Prepared ML-ready datasets by cleaning transaction logs and user-journey patterns using Python, Pandas and SQL, improving experiment readiness by 33%.',
        'Applied logistic regression, random forests and decision trees to test recommendation ideas for the retail platform, and refined model parameters through cross-validation which increased early relevance scores by 20%.',
        'Strengthened model input quality by crafting features that captured browsing frequency, product affinity and session behavior using Python transformations.',
        'Automated labor-heavy product-tagging work by writing Python and regex-based scripts that standardized category labels and normalized text fields which cut manual cleanup requirements by 40%.',
        'Supported evaluation cycles by producing intuitive performance visuals with Matplotlib and Seaborn that compared precision, recall and uplift across model versions.',
        'Improved preprocessing speed by restructuring SQL joins, indexing strategies and table layouts in MySQL and PostgreSQL which brought down analytical query time by 28%.'
      ],
      technologies: [
        'Python', 'Pandas', 'SQL', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'PostgreSQL', 'MySQL'
      ]
    },
    {
      company: 'The University of Kansas',
      role: 'Technical Laboratory Assistant',
      period: 'Feb 2023 – Dec 2023',
      location: 'Lawrence, Kansas',
      responsibilities: [
        'Took charge of automating routine inspection steps by pairing RoboFlow vision models with Python scripts which reduced manual concrete-quality checks by 25%.',
        'Boosted the accuracy of internal strength-prediction models by preparing durability datasets with NumPy and Pandas, applying data validation rules and cleaning noisy entries.',
        'Helped research teams interpret experiment outcomes faster by building Python and Power BI dashboards that highlighted cracking patterns, stress responses and moisture variations.',
        'Enhanced data integrity by calibrating sensors, verifying incoming readings through Python anomaly checks and correcting irregular measurements.',
        'Reduced analysis turnaround time by examining bottlenecks in preprocessing scripts, restructuring data-loading routines and optimizing Python workflows.'
      ],
      technologies: [
        'RoboFlow', 'Python', 'NumPy', 'Pandas', 'Power BI', 'Computer Vision'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut' as const
      }
    }
  };

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 lg:py-32 bg-gradient-to-br from-neutral-50 to-primary-50/30 dark:from-neutral-800 dark:to-neutral-900 relative overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Background decorations */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-l from-primary-200/30 to-accent-200/30 dark:from-primary-800/20 dark:to-accent-800/20 rounded-full blur-3xl translate-x-1/2"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-r from-muted-200/30 to-secondary-200/30 dark:from-muted-800/20 dark:to-secondary-800/20 rounded-full blur-3xl -translate-x-1/2"></div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-6">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full" />
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative flex flex-col items-center justify-center"
        >
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 via-accent-400 to-muted-500 transform -translate-x-1/2"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative w-full max-w-2xl mb-16 flex flex-col items-center justify-center"
            >
              {/* Timeline dot */}


              {/* Content card */}
              <motion.div
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                }}
                className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm p-4 sm:p-6 md:p-8 rounded-2xl shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 group hover:border-primary-300/50 dark:hover:border-primary-600/50 transition-all duration-300 mt-8 text-left"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-display font-bold text-neutral-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-base sm:text-lg font-semibold text-primary-600 dark:text-primary-400 mb-2">
                      {exp.company}
                    </p>
                  </div>
                  <Briefcase className="w-6 h-6 text-primary-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                </div>

                {/* Meta info */}
                <div className="flex flex-wrap gap-2 sm:gap-4 mb-6 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-center justify-center mx-auto gap-2">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                  <div className="flex items-center justify-center mx-auto gap-2">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-3 mb-6">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start text-neutral-700 dark:text-neutral-300">
                      <ChevronRight className="w-4 h-4 text-primary-500 mt-1 mr-2 flex-shrink-0" />
                      <span className="text-sm md:text-base leading-relaxed">{responsibility}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap justify-center gap-2">
                  {exp.technologies.map((tech, techIdx) => (
                    <motion.span
                      key={techIdx}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 text-primary-700 dark:text-primary-300 rounded-full border border-primary-200/50 dark:border-primary-700/50 hover:shadow-md transition-all duration-200"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
