import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import Card from '../ui/Card';

const Portfolio = () => {
  const { content } = useApp();

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-dark-950 to-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 md:mb-16"
        >
          <div>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-2">
              {content.portfolio.title}
            </h2>
            <p className="text-gray-400 text-base md:text-lg">
              {content.portfolio.subtitle}
            </p>
          </div>
          <motion.a
            href="#"
            whileHover={{ x: 5 }}
            className="mt-4 md:mt-0 text-primary-400 hover:text-primary-300 font-medium flex items-center gap-2 transition-colors duration-300"
          >
            {content.portfolio.seeAll}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {content.portfolio.projects.map((project, index) => (
            <Card key={project.id} className="group overflow-hidden">
              {/* Project Image */}
              <div className="relative h-64 md:h-80 bg-gradient-to-br from-primary-900/20 to-primary-700/20 overflow-hidden">
                {/* Placeholder for image - in production, use actual image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-48 h-48 md:w-64 md:h-64"
                  >
                    {/* Geometric Shape */}
                    <div className="relative w-full h-full">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/30 to-primary-700/30 rounded-3xl rotate-12 backdrop-blur-sm border border-primary-500/30" />
                      <div className="absolute inset-4 bg-gradient-to-br from-primary-600/40 to-primary-800/40 rounded-2xl -rotate-6 backdrop-blur-sm border border-primary-500/40" />
                      <div className="absolute inset-8 bg-gradient-to-br from-primary-500/50 to-primary-700/50 rounded-xl rotate-3 backdrop-blur-sm border border-primary-500/50 flex items-center justify-center">
                        <span className="text-5xl md:text-6xl opacity-50">
                          {index === 0 ? '📊' : '💳'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              </div>

              {/* Project Info */}
              <div className="p-6 md:p-8">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title & Description */}
                <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-3 group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm md:text-base mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* CTA */}
                <motion.a
                  href={project.link}
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors duration-300"
                >
                  VIEW CASE
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
