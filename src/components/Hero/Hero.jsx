// import { motion } from 'framer-motion';
// import { useApp } from '../../context/AppContext';
// import Button from '../ui/Button';

// const Hero = () => {
//   const { content } = useApp();

//   return (
//     <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950">
//       {/* Animated Background Elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         {/* Gradient Orbs */}
//         <motion.div
//           animate={{
//             scale: [1, 1.2, 1],
//             opacity: [0.3, 0.5, 0.3],
//           }}
//           transition={{
//             duration: 8,
//             repeat: Infinity,
//             ease: 'easeInOut',
//           }}
//           className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"
//         />
//         <motion.div
//           animate={{
//             scale: [1.2, 1, 1.2],
//             opacity: [0.2, 0.4, 0.2],
//           }}
//           transition={{
//             duration: 10,
//             repeat: Infinity,
//             ease: 'easeInOut',
//           }}
//           className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-700/20 rounded-full blur-3xl"
//         />

//         {/* Grid Pattern */}
//         <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
//       </div>

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
//         <div className="text-center">
//           {/* Tagline */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="mb-6"
//           >
//             <span className="inline-block px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-xs md:text-sm font-medium tracking-wider">
//               {content.brand.tagline}
//             </span>
//           </motion.div>

//           {/* Main Heading */}
//           <div className="mb-8 space-y-2 md:space-y-4">
//             {content.hero.title.map((line, index) => (
//               <motion.h1
//                 key={index}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
//                 className={`font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl ${
//                   index === 1 ? 'text-gradient' : 'text-white'
//                 }`}
//               >
//                 {line}
//               </motion.h1>
//             ))}
//           </div>

//           {/* Subtitle */}
//           <motion.p
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 0.6 }}
//             className="text-gray-400 text-base md:text-lg lg:text-xl max-w-3xl mx-auto mb-12 leading-relaxed"
//           >
//             {content.hero.subtitle}
//           </motion.p>

//           {/* 3D Visual Element */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.8 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, delay: 0.8 }}
//             className="mb-12 flex justify-center"
//           >
//             <div className="relative w-48 h-48 md:w-64 md:h-64">
//               {/* Cube Container */}
//               <motion.div
//                 animate={{
//                   rotateY: [0, 360],
//                 }}
//                 transition={{
//                   duration: 20,
//                   repeat: Infinity,
//                   ease: 'linear',
//                 }}
//                 className="w-full h-full"
//                 style={{ transformStyle: 'preserve-3d' }}
//               >
//                 {/* Cube */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-primary-700/20 border-2 border-primary-500/40 rounded-2xl backdrop-blur-sm glow-effect" />

//                 {/* Floating Icons */}
//                 <motion.div
//                   animate={{ y: [-10, 10, -10] }}
//                   transition={{ duration: 3, repeat: Infinity }}
//                   className="absolute -top-4 -right-4 w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/50"
//                 >
//                   <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                   </svg>
//                 </motion.div>

//                 <motion.div
//                   animate={{ y: [10, -10, 10] }}
//                   transition={{ duration: 4, repeat: Infinity }}
//                   className="absolute -bottom-4 -left-4 w-10 h-10 bg-primary-700 rounded-lg flex items-center justify-center shadow-lg shadow-primary-700/50"
//                 >
//                   <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//                   </svg>
//                 </motion.div>
//               </motion.div>
//             </div>
//           </motion.div>

//           {/* CTAs */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: 1 }}
//             className="flex flex-col sm:flex-row items-center justify-center gap-4"
//           >
//             <Button size="lg" icon="→">
//               Start a Project
//             </Button>
//             <Button variant="secondary" size="lg">
//               View Our Work
//             </Button>
//           </motion.div>
//         </div>
//       </div>

//       {/* Scroll Indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1.2 }}
//         className="absolute bottom-8 left-1/2 -translate-x-1/2"
//       >
//         <motion.div
//           animate={{ y: [0, 10, 0] }}
//           transition={{ duration: 2, repeat: Infinity }}
//           className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center p-2"
//         >
//           <motion.div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// };

// export default Hero;

import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";
import Button from "../ui/Button";

const Hero = () => {
  const { content } = useApp();

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-700/20 rounded-full blur-3xl"
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
      </div>

      {/* Main Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 lg:py-32">
        {/* Desktop: Two-column grid, Mobile: Single column */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Column 1: Primary Content */}
          <div className="flex flex-col justify-start">
            {/* Tagline */}
            {/* <motion.div
              className="mb-6 [perspective:1200px]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                whileHover={{ rotateX: 8, rotateY: 8, scale: 1.05 }}
                className="inline-block rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500 p-[1px]"
              >
                <span className="block px-6 py-3 bg-black rounded-full text-primary-400 text-xs md:text-sm font-medium tracking-wider backdrop-blur-xl">
                  {content.brand.tagline}
                </span>
              </motion.div>
            </motion.div> */}
            <motion.div
  initial={{ opacity: 0, y: 40, rotateX: -15 }}
  animate={{ opacity: 1, y: 0, rotateX: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  whileHover={{
    rotateX: 8,
    rotateY: 8,
    scale: 1.05,
  }}
  className="mb-6 perspective-1000"
>
  <motion.span
    animate={{ y: [0, -6, 0] }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="inline-block px-6 py-3
               bg-primary-500/10
               border border-primary-500/40
               rounded-full
               text-primary-400
               text-xs md:text-sm
               font-medium tracking-wider
               backdrop-blur-xl
               shadow-[0_0_30px_rgba(99,102,241,0.3)]
               transform-gpu"
    style={{
      transformStyle: "preserve-3d",
    }}
  >
    {content.brand.tagline}
  </motion.span>
</motion.div>


            {/* <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <span className="inline-block px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full text-primary-400 text-xs md:text-sm font-medium tracking-wider">
                {content.brand.tagline}
              </span>
            </motion.div> */}

            {/* Main Heading */}
            <div className="mb-6 space-y-2 md:space-y-3">
              {content.hero.title.map((line, index) => (
                <motion.h1
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                  className="font-display font-bold leading-tight
             text-[clamp(2rem,8vw,3.5rem)]
             text-white text-center md:text-left"
                >
                  Build Intelligent Digital Experiences
                </motion.h1>
              ))}
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-gray-400 text-base md:text-lg lg:text-xl leading-relaxed mb-10"
            >
              {content.hero.subtitle}
            </motion.p>

            {/* CTAs - Aligned under text content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <Button size="lg" icon="→">
                Start a Project
              </Button>
              <Button variant="secondary" size="lg">
                View Our Work
              </Button>
            </motion.div>
          </div>

          {/* Column 2: Visual Element */}
          <div className="flex items-start justify-center md:justify-end md:pt-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80"
            >
              {/* 3D Cube Container */}
              <motion.div
                animate={{
                  rotateY: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="w-full h-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Main Cube */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-primary-700/20 border-2 border-primary-500/40 rounded-2xl backdrop-blur-sm glow-effect" />

                {/* Floating Icon 1 - Lightning */}
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-4 -right-4 w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/50"
                >
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </motion.div>

                {/* Floating Icon 2 - Check */}
                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -bottom-4 -left-4 w-10 h-10 bg-primary-700 rounded-lg flex items-center justify-center shadow-lg shadow-primary-700/50"
                >
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </motion.div>

                {/* Floating Icon 3 - Sparkle */}
                <motion.div
                  animate={{
                    y: [-5, 5, -5],
                    x: [0, 5, 0],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-1/2 -right-6 w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shadow-lg shadow-primary-600/50"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41L12 0Z" />
                  </svg>
                </motion.div>
              </motion.div>

              {/* Ambient Glow */}
              <div className="absolute inset-0 bg-primary-500/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
