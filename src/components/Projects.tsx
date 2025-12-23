

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Parallax, Autoplay } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/parallax';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  previewUrl?: string;
  githubUrl?: string;
  features: string[];
}

const Projects: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects: Project[] = [
    {
      id: 1,
      title: 'Evidence-Based Biomedical RAG Assistant',
      description:
        'Built a biomedical RAG pipeline over PubMed Central OA using LangChain, Hugging Face embeddings, and FAISS for precise retrieval.',
      longDescription:
        'Built a biomedical RAG pipeline over PubMed Central OA by parsing XML articles, applying domain-aware chunking and generating dense embeddings with Hugging Face models. Indexed literature embeddings with FAISS and designed retrieval strategies that prioritized recency, journal quality and section type. Orchestrated end-to-end query flows that combined retrieved passages, citation-aware prompts and LLM reasoning which produced evidence-backed answers suitable for research exploration.',
      image: '/biomedical_rag.png',
      technologies: ['LangChain', 'Hugging Face', 'FAISS', 'LLMs', 'Python', 'RAG'],
      features: [
        'Parsed PubMed Central OA XML articles',
        'Domain-aware chunking and dense embeddings',
        'Citation-aware prompts for evidence-backed answers',
        'Reduced off-topic responses from LLM'
      ]
    },
    {
      id: 2,
      title: 'Marketing Funnel Analysis Agent',
      description:
        'Designed a LangGraph-based multi-agent workflow for automated funnel analysis on Google Merchandise Store GA360 data.',
      longDescription:
        'Designed a LangGraph-based multi-agent workflow where dedicated agents handled SQL planning, query execution and narrative generation. Connected planning agents to BigQuery and structured queries to compute session-level metrics, conversion steps and drop-off rates. Generated automated KPI summaries and visualization-ready outputs that highlighted underperforming funnel segments.',
      image: '/marketing_funnel.png',
      technologies: ['LangGraph', 'Multi-Agent Systems', 'BigQuery', 'SQL', 'Python'],
      features: [
        'Multi-agent workflow for automated analysis',
        'Automated KPI summaries and visualization',
        'Identified underperforming funnel segments',
        'Reduced manual data exploration time'
      ]
    },
    {
      id: 3,
      title: 'AI-Powered Vehicle Detection & Speed Estimation',
      description:
        'Built a real-time video pipeline with OpenCV and Haar cascades for vehicle detection and speed estimation.',
      longDescription:
        'Built a real-time video pipeline with OpenCV, NumPy and Haar cascades for vehicle detection, applying Kalman filtering and multi-object tracking. Calculated accurate speed estimates using frame-to-world homography and time-stamped tracking data while optimizing detection thresholds to minimize false positives in urban traffic feeds. Deployed end-to-end inference scripts.',
      image: '/vehicle_detection.png',
      technologies: ['OpenCV', 'NumPy', 'Kalman Filtering', 'Computer Vision', 'Python'],
      features: [
        'Real-time vehicle detection & speed estimation',
        'Kalman filtering and multi-object tracking',
        'Frame-to-world homography for accuracy',
        'Minimized false positives in urban traffic'
      ]
    },
    {
      id: 4,
      title: 'Smart Inventory for Modern Business',
      description:
        'Developed inventory ingestion and tracking modules in Java with REST APIs and MySQL for demand forecasting.',
      longDescription:
        'Developed inventory ingestion and tracking modules in Java with REST APIs and MySQL to centralize stock state and event logs. Built demand-forecasting models in Python using feature-engineered sales histories and seasonal indicators. Integrated predictive outputs with API endpoints and alerting logic which improved replenishment timing.',
      image: '/smart_inventory.png',
      technologies: ['Java', 'Spring Boot', 'MySQL', 'Python', 'Demand Forecasting'],
      features: [
        'Centralized stock state and event logs',
        'Demand-forecasting with seasonal indicators',
        'Integrated predictive outputs with APIs',
        'Reduced stockouts during peak seasons'
      ]
    }
  ];

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 lg:py-32 bg-white dark:bg-neutral-900 relative overflow-hidden"
    >
      {/* Parallax background stripes */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 via-accent-400 to-muted-500 transform -skew-y-1"></div>
        <div className="absolute top-20 left-0 w-full h-1 bg-gradient-to-r from-muted-500 via-primary-400 to-accent-400 transform skew-y-1"></div>
        <div className="absolute bottom-20 left-0 w-full h-1 bg-gradient-to-r from-accent-400 via-muted-500 to-primary-400 transform -skew-y-1"></div>
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 via-accent-400 to-muted-500 transform skew-y-1"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-neutral-900 dark:text-white mb-6">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-accent-400 mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            A selection of projects showcasing expertise in ETL automation, predictive analytics, and data visualization.
          </p>
        </motion.div>

        {/* Projects Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <Swiper
            modules={[Navigation, Pagination, Parallax, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            parallax={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1280: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="pb-16"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <motion.div
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="group bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-neutral-200/50 dark:border-neutral-700/50 hover:shadow-2xl hover:border-primary-300/50 dark:hover:border-primary-600/50 transition-all duration-300"
                >
                  {/* Project Image */}
                  <div className="relative h-40 sm:h-48 md:h-56 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transform transition-transform duration-700 group-hover:scale-110"
                      style={{ backgroundImage: `url(${project.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-display font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="mb-4 space-y-1">
                      {project.features.slice(0, 2).map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm text-neutral-500 dark:text-neutral-400">
                          <ArrowRight className="w-3 h-3 mr-2 text-primary-500" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 4).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 text-xs font-medium bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 text-primary-700 dark:text-primary-300 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <button
              className="swiper-button-prev-custom p-3 bg-white dark:bg-neutral-800 rounded-full shadow-lg text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 hover:shadow-xl transition-all duration-200"
              aria-label="Previous project"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
            </button>
            <button
              className="swiper-button-next-custom p-3 bg-white dark:bg-neutral-800 rounded-full shadow-lg text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 hover:shadow-xl transition-all duration-200"
              aria-label="Next project"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
