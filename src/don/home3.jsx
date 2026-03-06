import React from "react";
import { Clock, Headphones, CheckCircle } from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

export default function WhyChooseUs() {

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3
  });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const features = [
    { text: "Data-driven campaigns with analytics", color: "text-green-500" },
    { text: "Proven cross-industry strategies", color: "text-blue-500" },
    { text: "Timely execution & measurable ROI", color: "text-yellow-500" },
    { text: "Dedicated digital marketing experts", color: "text-red-500" },
    { text: "Full-funnel marketing across platforms", color: "text-cyan-500" }
  ];

  return (
    <section className="bg-gradient-to-r from-gray-100 via-orange-100 to-red-100 py-16 md:py-20 overflow-hidden">

      <motion.div
        ref={ref}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center"
      >

        {/* LEFT CONTENT */}
        <motion.div variants={item}>

          {/* Section Title */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-orange-500"></span>
            <h2 className="text-sm md:text-lg font-semibold text-orange-500 tracking-wide">
              Why Choose Us
            </h2>
          </div>

          {/* Main Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold
          bg-gradient-to-r from-black via-orange-500 to-red-500 
          bg-clip-text text-transparent leading-tight">
            We know how to manage business
          </h2>

          {/* Description */}
          <p className="text-gray-600 mt-6 leading-relaxed text-sm sm:text-base">
            At VBLP Digital Marketing, we focus on helping businesses grow in the
            digital world through smart strategies, creative campaigns, and
            data-driven marketing.

            Our team combines experience, innovation, and technology to deliver
            measurable results that increase brand visibility, generate quality
            leads, and boost growth.
          </p>

          {/* FEATURE LIST */}
          <motion.div
            variants={container}
            className="grid sm:grid-cols-2 gap-6 mt-8 md:mt-10"
          >

            {features.map((f, i) => (
              <motion.div
                key={i}
                variants={item}
                whileHover={{ y: -5, scale: 1.03 }}
                className="flex items-center gap-4 p-4 rounded-xl
                backdrop-blur-md bg-white/40
                border border-white/30
                shadow-md hover:shadow-orange-200
                transition-all duration-300"
              >

                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`${f.color}`}
                >
                  <CheckCircle size={22} />
                </motion.div>

                <p className="text-gray-700 font-medium text-sm sm:text-base">
                  {f.text}
                </p>

              </motion.div>
            ))}

          </motion.div>

          {/* EXTRA FEATURES */}
          <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mt-8 md:mt-10">

            {/* Feature 1 */}
            <motion.div
              variants={item}
              whileHover={{ y: -6 }}
              className="flex gap-4"
            >
              <div className="bg-orange-500 text-white p-3 md:p-4 rounded-lg flex items-center justify-center shadow-md">
                <Clock size={26} />
              </div>

              <div>
                <h4 className="font-semibold text-base md:text-lg">
                  Always On Time
                </h4>

                <p className="text-gray-600 text-sm mt-1 md:mt-2">
                  We ensure every marketing campaign launches on time
                  to maximize business growth.
                </p>
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              variants={item}
              whileHover={{ y: -6 }}
              className="flex gap-4"
            >
              <div className="bg-orange-500 text-white p-3 md:p-4 rounded-lg flex items-center justify-center shadow-md">
                <Headphones size={26} />
              </div>

              <div>
                <h4 className="font-semibold text-base md:text-lg">
                  24/7 Customer Support
                </h4>

                <p className="text-gray-600 text-sm mt-1 md:mt-2">
                  Our team is always available to support your business
                  and provide continuous marketing improvements.
                </p>
              </div>
            </motion.div>

          </div>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          variants={item}
          className="relative flex justify-center mt-10 md:mt-0"
        >

          {/* Experience Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-4 md:top-10 left-4 md:left-10
            bg-gray-900 text-orange-500 p-4 md:p-6 rounded-2xl shadow-xl z-10 text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold">
              {inView && <CountUp end={16} duration={3} />}+
            </h3>

            <p className="text-xs md:text-sm mt-1">
              Years of Experience
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="rounded-l-[200px] md:rounded-l-[250px] overflow-hidden
            w-[300px] h-[400px] sm:w-[380px] sm:h-[480px]
            md:w-[500px] md:h-[590px] shadow-xl"
          >
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72"
              alt="business meeting"
              className="w-full h-full object-cover transition duration-700"
            />
          </motion.div>

        </motion.div>

      </motion.div>

    </section>
  );
}