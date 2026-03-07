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
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-10 sm:py-12 md:py-14 px-4 bg-gradient-to-r from-gray-100 via-orange-100 to-red-100">

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto rounded-xl p-5 sm:p-6 md:p-8
        grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6
        bg-white/40 backdrop-blur-md shadow-md"
      >

        {/* Item 1 */}
        <motion.div
          variants={item}
          whileHover={{ y: -4, scale: 1.02 }}
          className="text-center"
        >
          <BarChart3 className="mx-auto text-orange-500 w-6 h-6 sm:w-7 sm:h-7 mb-3" />

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            <CountUp end={800} duration={3} />+
          </h2>

          <p className="text-gray-500 mt-2 text-[10px] sm:text-xs md:text-sm tracking-wide">
            SUCCESSFUL PROJECTS
          </p>
        </motion.div>

        {/* Item 2 */}
        <motion.div
          variants={item}
          whileHover={{ y: -4, scale: 1.02 }}
          className="text-center"
        >
          <Megaphone className="mx-auto text-orange-500 w-6 h-6 sm:w-7 sm:h-7 mb-3" />

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            <CountUp end={500} duration={3} />+
          </h2>

          <p className="text-gray-500 mt-2 text-[10px] sm:text-xs md:text-sm tracking-wide">
            MEDIA ACTIVITIES
          </p>
        </motion.div>

        {/* Item 3 */}
        <motion.div
          variants={item}
          whileHover={{ y: -4, scale: 1.02 }}
          className="text-center"
        >
          <Presentation className="mx-auto text-orange-500 w-6 h-6 sm:w-7 sm:h-7 mb-3" />

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            <CountUp end={300} duration={3} />+
          </h2>

          <p className="text-gray-500 mt-2 text-[10px] sm:text-xs md:text-sm tracking-wide">
            SKILLED EXPERTS
          </p>
        </motion.div>

        {/* Item 4 */}
        <motion.div
          variants={item}
          whileHover={{ y: -4, scale: 1.02 }}
          className="text-center"
        >
          <Users className="mx-auto text-orange-500 w-6 h-6 sm:w-7 sm:h-7 mb-3" />

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            <CountUp end={2879} duration={3} separator="," />+
          </h2>

          <p className="text-gray-500 mt-2 text-[10px] sm:text-xs md:text-sm tracking-wide">
            HAPPY CLIENTS
          </p>
        </motion.div>

      </motion.div>
    </section>
  );
}