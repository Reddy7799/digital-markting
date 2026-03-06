import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ModernFAQ() {
  const [active, setActive] = useState(null);

  const faqs = [
    {
      question: "What services does VBLP Tech Solutions provide?",
      answer:
        "VBLP Tech Solutions offers SEO, Social Media Marketing, Google Ads, Website Design & Development, and Online Branding to help businesses grow."
    },
    {
      question: "How can VBLP Tech Solutions help my business grow online?",
      answer:
        "Our team uses data-driven strategies to improve visibility, attract customers, generate leads, and increase conversions."
    },
    {
      question: "How long does it take to see results from digital marketing?",
      answer:
        "SEO may take 3–6 months while paid ads and social media campaigns can generate results much faster."
    },
    {
      question: "Is digital marketing useful for small businesses?",
      answer:
        "Yes. Digital marketing helps small businesses reach the right audience and compete with larger companies online."
    },
    {
      question: "Why should I choose VBLP Tech Solutions?",
      answer:
        "We provide customized strategies, transparent reporting, and measurable results to grow your brand online."
    }
  ];

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="bg-gradient-to-r from-gray-100 via-orange-100 to-red-100 py-10 md:py-24">

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center"
      >

        {/* LEFT FAQ */}
        <motion.div variants={item}>

          {/* Title */}
          <div className="flex items-center gap-3 mb-8 md:mb-12">
            <span className="w-8 h-[2px] bg-orange-500"></span>
            <h2 className="text-sm md:text-lg font-semibold text-orange-500 tracking-wide">
              Digital Marketing FAQs
            </h2>
          </div>

          {/* FAQ Items */}
          <div className="space-y-5 md:space-y-6">

            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.01 }}
                className="relative rounded-xl p-[1px] bg-gradient-to-r from-gray-200 via-orange-300 to-red-300"
              >

                <div
                  onClick={() => toggleFAQ(index)}
                  className="cursor-pointer bg-white rounded-xl px-4 md:px-6 py-4 md:py-5 transition-all duration-300"
                >

                  {/* Question */}
                  <div className="flex justify-between items-center gap-4">
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base md:text-lg">
                      {faq.question}
                    </h3>

                    <motion.div
                      animate={{ rotate: active === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {active === index ? (
                        <Minus className="text-orange-500" size={20} />
                      ) : (
                        <Plus className="text-orange-500" size={20} />
                      )}
                    </motion.div>
                  </div>

                  {/* Answer */}
                  <AnimatePresence>
                    {active === index && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-3 text-gray-600 text-sm leading-relaxed overflow-hidden"
                      >
                        {faq.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>

                </div>
              </motion.div>
            ))}

          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          variants={item}
          className="flex justify-center md:justify-end"
        >

          <div className="relative w-[260px] sm:w-[340px] md:w-[500px] lg:w-[600px]">

            {/* Glow background */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-300 to-red-300 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] blur-3xl opacity-40"></div>

            {/* Blob Shape Image */}
            <motion.img
              src="/got/image1.png"
              alt="Digital marketing illustration"
              className="relative rounded-[60%_40%_30%_70%/60%_30%_70%_40%] object-cover shadow-2xl"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
            />

          </div>

        </motion.div>

      </motion.div>

    </section>
  );
}