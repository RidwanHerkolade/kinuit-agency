import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import Card from '../ui/Card';

const Process = () => {
  const { content } = useApp();

  return (
    <section className="py-16 md:py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            {content.process.title}
          </h2>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {content.process.phases.map((phase, index) => (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              <Card className="p-8 h-full">
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/50">
                  <span className="font-display font-bold text-xl text-white">
                    {phase.id}
                  </span>
                </div>

                {/* Icon */}
                <div className="mb-6 mt-4">
                  <div className="w-16 h-16 bg-primary-500/10 rounded-2xl flex items-center justify-center">
                    <span className="text-4xl">{phase.icon}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-2xl text-white mb-3">
                  {phase.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {phase.description}
                </p>

                {/* Progress Line (for desktop) */}
                {index < content.process.phases.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
                    className="hidden md:block absolute top-1/2 -right-8 w-8 h-0.5 bg-gradient-to-r from-primary-500 to-primary-700 origin-left"
                  />
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-dark-800/50 border border-primary-500/30 rounded-full">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full border-2 border-dark-900" />
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full border-2 border-dark-900" />
              <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full border-2 border-dark-900" />
            </div>
            <span className="text-sm text-gray-400">
              Delivering excellence at every stage
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
