import React from "react";
import CountUp from "react-countup";
import { BarChart3, Megaphone, Presentation, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function StatsSection() {

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.25 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-14 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-r from-gray-100 via-orange-100 to-red-100">

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto rounded-2xl p-6 sm:p-10 md:p-16
        grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10
        bg-white/40 backdrop-blur-md shadow-lg"
      >

        {/* Item 1 */}
        <motion.div
          variants={item}
          whileHover={{ y: -6, scale: 1.03 }}
          className="text-center"
        >
          <BarChart3 className="mx-auto text-orange-500 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 mb-4 sm:mb-5 md:mb-6" />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            <CountUp end={800} duration={3} />+
          </h2>

          <p className="text-gray-500 mt-2 sm:mt-3 md:mt-4 text-xs sm:text-sm md:text-base tracking-wide">
            SUCCESSFUL PROJECTS
          </p>
        </motion.div>

        {/* Item 2 */}
        <motion.div
          variants={item}
          whileHover={{ y: -6, scale: 1.03 }}
          className="text-center"
        >
          <Megaphone className="mx-auto text-orange-500 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 mb-4 sm:mb-5 md:mb-6" />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            <CountUp end={500} duration={3} />+
          </h2>

          <p className="text-gray-500 mt-2 sm:mt-3 md:mt-4 text-xs sm:text-sm md:text-base tracking-wide">
            MEDIA ACTIVITIES
          </p>
        </motion.div>

        {/* Item 3 */}
        <motion.div
          variants={item}
          whileHover={{ y: -6, scale: 1.03 }}
          className="text-center"
        >
          <Presentation className="mx-auto text-orange-500 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 mb-4 sm:mb-5 md:mb-6" />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            <CountUp end={300} duration={3} />+
          </h2>

          <p className="text-gray-500 mt-2 sm:mt-3 md:mt-4 text-xs sm:text-sm md:text-base tracking-wide">
            SKILLED EXPERTS
          </p>
        </motion.div>

        {/* Item 4 */}
        <motion.div
          variants={item}
          whileHover={{ y: -6, scale: 1.03 }}
          className="text-center"
        >
          <Users className="mx-auto text-orange-500 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 mb-4 sm:mb-5 md:mb-6" />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            <CountUp end={2879} duration={3} separator="," />+
          </h2>

          <p className="text-gray-500 mt-2 sm:mt-3 md:mt-4 text-xs sm:text-sm md:text-base tracking-wide">
            HAPPY CLIENTS
          </p>
        </motion.div>

      </motion.div>
    </section>
  );
}