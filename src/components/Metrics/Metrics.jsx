import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import Card from '../ui/Card';

const Metrics = () => {
  const { content } = useApp();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-16 md:py-24 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-xs md:text-sm font-medium tracking-wider mb-4">
            {content.metrics.title}
          </span>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {content.metrics.stats.map((stat, index) => (
            <motion.div key={index} variants={item}>
              <Card className="p-6 md:p-8 text-center group" glow>
                <div className="mb-4">
                  <span className="text-4xl md:text-5xl">{stat.icon}</span>
                </div>
                <div className="space-y-2">
                  <motion.h3
                    initial={{ scale: 1 }}
                    whileInView={{ scale: [1, 1.1, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-gradient"
                  >
                    {stat.value}
                  </motion.h3>
                  <p className="text-gray-400 text-sm md:text-base font-medium">
                    {stat.label}
                  </p>
                </div>
                
                {/* Animated Bottom Border */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="mt-6 h-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full origin-left"
                />
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 md:mt-16 text-center"
        >
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
            Trusted by industry leaders worldwide to deliver high-performance digital solutions
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Metrics;
