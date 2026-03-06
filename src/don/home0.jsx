import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function HeroSection() {

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    contact: "",
    description: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));

    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formState.name.trim() || !formState.email.trim() || !formState.contact.trim()) {
      setErrorMessage("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {

      const payload = {
        name: formState.name.trim(),
        email: formState.email.trim(),
        contact: formState.contact.trim(),
        description: formState.description.trim(),
        source: "branding"
      };

      const response = await axios.post(
        "/api/contact",
        payload
      );

      if (response.status === 200) {
        setIsSuccess(true);

        setFormState({
          name: "",
          email: "",
          contact: "",
          description: ""
        });

        setTimeout(() => setIsSuccess(false), 5000);
      }

    } catch (error) {

      if (error.code === "ERR_NETWORK") {
        setErrorMessage("Cannot connect to server. Please try again later.");
      } else {
        setErrorMessage(
          error.response?.data?.message || "Failed to submit. Please try again."
        );
      }

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden py-10 md:py-35" id="home">

      {/* Background */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-gray-200 via-orange-300 to-red-300 opacity-30"></div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center"
      >

        {/* LEFT CONTENT */}
        <motion.div variants={item}>

          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-orange-500"></span>
            <h1 className="text-sm md:text-lg font-semibold text-orange-500 tracking-wide">
              Digital Marketing
            </h1>
          </div>

          <motion.h1
            variants={item}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight
            bg-gradient-to-r from-black via-orange-500 to-red-500
            bg-clip-text text-transparent"
          >
            Smart Solutions for a <br /> Digital World
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-gray-700 text-base md:text-lg"
          >
            Digital marketing is the key to growing your business in today’s online world.
            Our team uses SEO, social media marketing, content marketing,
            and paid advertising to improve your online presence and drive results.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8"
          >

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document.getElementById("footer")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 border border-orange-500 text-orange-500 rounded-xl font-semibold hover:bg-orange-500 hover:text-white transition"
            >
              Get Started
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 border border-orange-500 text-orange-500 rounded-xl font-semibold hover:bg-orange-500 hover:text-white transition"
            >
              Our Service
            </motion.button>

          </motion.div>

        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          variants={item}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="bg-white/80 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-3xl shadow-xl"
        >

          <p className="text-xs md:text-sm tracking-widest text-gray-500">
            MAKE AN APPOINTMENT
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
            Request a free quote
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 md:mt-8 space-y-5">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <input
                type="text"
                name="name"
                value={formState.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="p-3 md:p-4 rounded-xl bg-gray-100 w-full outline-none focus:ring-2 focus:ring-orange-400"
              />

              <input
                type="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                placeholder="Email"
                className="p-3 md:p-4 rounded-xl bg-gray-100 w-full outline-none focus:ring-2 focus:ring-orange-400"
              />

            </div>

            <input
              type="text"
              name="contact"
              value={formState.contact}
              onChange={handleChange}
              placeholder="Contact Number"
              className="p-3 md:p-4 rounded-xl bg-gray-100 w-full outline-none focus:ring-2 focus:ring-orange-400"
            />

            <textarea
              rows="4"
              name="description"
              value={formState.description}
              onChange={handleChange}
              placeholder="Type Your Message"
              className="p-3 md:p-4 rounded-xl bg-gray-100 w-full outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>

            {errorMessage && (
              <p className="text-red-500 text-sm">{errorMessage}</p>
            )}

            {isSuccess && (
              <p className="text-green-600 text-sm">
                Message sent successfully!
              </p>
            )}

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-auto px-8 py-3 md:px-10 md:py-4 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition"
            >
              {isSubmitting ? "Sending..." : "Submit Message"}
            </motion.button>

          </form>

        </motion.div>

      </motion.div>
    </section>
  );
}