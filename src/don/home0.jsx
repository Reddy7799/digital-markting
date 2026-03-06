import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Star } from "lucide-react";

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

    try {

      const payload = {
        name: formState.name.trim(),
        email: formState.email.trim(),
        contact: formState.contact.trim(),
        description: formState.description.trim(),
        source: "branding"
      };

      const response = await axios.post("/api/contact", payload);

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
        setErrorMessage("Cannot connect to server.");
      } else {
        setErrorMessage("Failed to submit. Please try again.");
      }

    } finally {
      setIsSubmitting(false);
    }
  };

  return (

    <section className="bg-gradient-to-r from-gray-100 via-orange-100 to-red-100  text-white py-10 px-6" id="contact">

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center"
      >

        {/* LEFT CONTENT */}

        <motion.div variants={item}>

           <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-orange-500"></span>
            <h2 className="text-sm md:text-lg font-semibold text-orange-500 tracking-wide">
              Get in touch
            </h2>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight bg-gradient-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent ">
            Best digital marketing Agency in
            <span className="bg-gradient-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent "> Hyderabad</span>
          </h1>

          <p className="mt-6 text-gray-500 leading-relaxed">
            we provide  digital marketing services 
            <span className="bg-gradient-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent font-semibold"> VBLP Tech Solutions Pvt. Ltd.</span>
            in Hyderabad that help businesses grow online, generate quality leads, and increase brand visibility. Our expert team uses proven strategies, advanced tools, and creative campaigns to deliver measurable results for your business.

Whether you are a startup, small business, or established brand, our customized digital marketing solutions help you reach the right audience and achieve your marketing goals.
          </p>


          {/* CONTACT BOXES */}

          <div className="mt-10 space-y-6">

            {/* CALL */}

            <div className="flex items-center gap-5 bg-white/10 p-5  border-2 rounded-2xl">

              <div className="bg-orange-500 p-4 rounded-xl">
                <Phone size={22}/>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Call Us</p>
                <p className="font-semibold text-lg text-black">8309390566</p>
              </div>

            </div>


            {/* EMAIL */}

            <div className="flex items-center gap-5 bg-white/10 p-5  border-2 rounded-2xl">

              <div className="bg-orange-500 p-4 rounded-xl">
                <Mail size={22}/>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Email Us</p>
                <p className="font-semibold text-lg  text-black ">
                  info@vblptechsolutions.com
                </p>
              </div>

            </div>


            {/* ADDRESS */}

            <div className="flex items-center gap-5 bg-white/10 p-5  border-2 rounded-2xl">

              <div className="bg-orange-500 p-4 rounded-xl">
                <MapPin size={22}/>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Visit Us</p>
                <p className="font-semibold text-lg  text-black ">
                  KPHB, Hitech City Road, Hyderabad
                </p>
              </div>

            </div>

          </div>

        </motion.div>


        {/* RIGHT FORM */}

        <motion.div
          variants={item}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="bg-white/90 text-black backdrop-blur-md p-10 rounded-3xl shadow-xl"
        >

          <p className="text-sm tracking-widest text-gray-500">
            MAKE AN APPOINTMENT
          </p>

          <h2 className="text-3xl font-bold mt-2">
            Request a free quote
          </h2>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div className="grid grid-cols-2 gap-4">

              <input
                type="text"
                name="name"
                value={formState.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="p-4 rounded-xl bg-gray-100 w-full outline-none focus:ring-2 focus:ring-orange-400"
              />

              <input
                type="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                placeholder="Email"
                className="p-4 rounded-xl bg-gray-100 w-full outline-none focus:ring-2 focus:ring-orange-400"
              />

            </div>

            <input
              type="text"
              name="contact"
              value={formState.contact}
              onChange={handleChange}
              placeholder="Contact Number"
              className="p-4 rounded-xl bg-gray-100 w-full outline-none focus:ring-2 focus:ring-orange-400"
            />

            <textarea
              rows="4"
              name="description"
              value={formState.description}
              onChange={handleChange}
              placeholder="Type Your Message"
              className="p-4 rounded-xl bg-gray-100 w-full outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>

            {errorMessage && (
              <p className="text-red-500 text-sm">{errorMessage}</p>
            )}

            {isSuccess && (
              <p className="text-green-600 text-sm">
                Message sent successfully!
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition"
            >
              {isSubmitting ? "Sending..." : "Submit Message"}
            </button>

          </form>

        </motion.div>

      </motion.div>

    </section>
  );
}