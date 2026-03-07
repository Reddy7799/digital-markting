import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  ExternalLink,
  Search,
  TrendingUp,
  BarChart,
  Zap,
  ShieldCheck,
  X
} from "lucide-react";

const projects = [
  {
    id: 1,
    title: "NSR COUNTY",
    category: "SEO",
    description:
      "NSR County is a premium real estate development project focused on providing modern residential plots with excellent infrastructure and connectivity. Our digital marketing strategy helped promote the project through targeted campaigns, SEO optimization, and social media marketing. By creating engaging content and running high-conversion ad campaigns, we increased online visibility, generated quality leads, and strengthened the brand presence of NSR County in the competitive real estate market.",
    size: "md:col-span-2 md:row-span-2",
    icon: <Search size={22} className="text-orange-500" />,
    imageUrl:
      "got/image11.png",
    projectUrl: "https://nsrcounty3.com/"
  },
  {
    id: 2,
    title: "Elmot ",
    category: "SMM",
    description:
      "Elmot partnered with VBLP Digital Marketing to strengthen its online presence and reach a wider audience. Our team implemented a comprehensive digital marketing strategy including SEO optimization, social media campaigns, and targeted online advertising. Through data-driven insights and engaging content, we improved brand visibility, increased website traffic, and generated quality leads that supported Elmot’s business growth.",
    size: "md:col-span-2",
    icon: <TrendingUp size={22} className="text-orange-500" />,
    imageUrl:
      "got/image12.png",
    projectUrl: "https://www.elmotalternators.com/"
  },
  {
    id: 3,
    title: "VK Innovations",
    category: "PPC",
    description:
      "VK Innovations collaborated with VBLP Digital Marketing to strengthen its digital presence and promote its innovative technology solutions. Our team developed a comprehensive digital marketing strategy that included search engine optimization (SEO), social media marketing, and targeted online campaigns. By leveraging data-driven insights and creative marketing techniques, we helped VK Innovations improve brand visibility, attract potential clients, and establish a stronger presence in the competitive technology market.",
    size: "",
    icon: <BarChart size={22} className="text-orange-500" />,
    imageUrl:
      "got/image13.png",
    projectUrl: "https://vkinnovations.in/"
  },
  {
    id: 4,
    title: "Shree Annapurna",
    category: "Lead Gen",
    description:
      "Shree Annapurna partnered with VBLP Digital Marketing to enhance their online presence and reach a larger audience. Our team developed a strategic digital marketing plan including SEO optimization, social media marketing, and targeted advertising campaigns. Through data-driven strategies and engaging content, we improved brand visibility, increased customer engagement, and generated quality leads for the business  We implemented SEO, social media marketing, and paid advertising strategies to strengthen Shree Annapurna’s online presence and increase customer engagement and lead generation.",
    size: "md:row-span-2",
    icon: <ShieldCheck size={22} className="text-orange-500" />,
    imageUrl:
      "got/image51.png",
    projectUrl: "https://shreeannapurnabrahmanasevasamstha.com/"
  },
  {
    id: 5,
    title: "Kissanemart",
    category: "Branding",
    description:
      "Kissanemart is an innovative agricultural e-commerce platform designed to empower farmers by connecting them directly with buyers and agricultural resources. Our digital marketing strategy focused on improving online visibility, driving organic traffic, and promoting the platform through SEO, social media marketing, and targeted advertising. By creating engaging campaigns and optimizing search performance, we helped Kissanemart reach a wider farming community and increase user engagement on the platform.",
    size: "md:col-span-2",
    icon: <Zap size={22} className="text-orange-500" />,
    imageUrl:
      "got/image14.png",
    projectUrl: "https://www.kissanemart.com"
  }
];

export default function Bento() {
  const [active, setActive] = useState(null);

  return (
    <section className="relative py-24 px-6 overflow-hidden min-h-screen bg-gradient-to-r from-gray-100 via-orange-100 to-red-100" id="project">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent">
            Projects
          </h2>

          <p className="mt-4 text-[20px] text-gray-600 max-w-2xl mx-auto">
            Real digital marketing campaigns delivering measurable growth,
            brand visibility, and high-quality leads.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 auto-rows-[220px]">

          {projects.map((project) => (
            <Tilt
              key={project.id}
              glareEnable
              glareMaxOpacity={0.15}
              scale={1.02}
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              className={project.size}
            >

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.5 }}
                onClick={() => setActive(project)}
                className="group relative h-full rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-xl cursor-pointer"
              >

                {/* Image */}
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />

                {/* Content */}
                <div className="relative z-20 p-6 flex flex-col justify-between h-full bg-gradient-to-t from-black/80 via-black/20 to-transparent">

                  <div className="flex justify-between">
                    <div className="p-2.5 bg-white/80 rounded-xl shadow">
                      {project.icon}
                    </div>

                    <ExternalLink
                      size={18}
                      className="text-white opacity-0 group-hover:opacity-100 transition transform group-hover:rotate-45"
                    />
                  </div>

                  <div>
                    <span className="text-[10px] font-black tracking-[0.2em] text-orange-400 uppercase">
                      {project.category}
                    </span>

                    <h3 className="text-xl font-bold text-white mt-2">
                      {project.title}
                    </h3>

                    <p className="text-sm text-white/80 mt-2 opacity-0 group-hover:opacity-100 transition line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                </div>
              </motion.div>
            </Tilt>
          ))}

        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {active && (

          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden w-full md:w-auto max-w-5xl flex flex-col md:flex-row shadow-2xl relative"
            >

              {/* Close */}
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-gray-200 hover:bg-gray-300"
              >
                <X size={20} />
              </button>

              {/* Image */}
              <div className="w-full md:w-1/2 h-60 sm:h-72 md:h-auto">
                <img
                  src={active.imageUrl}
                  alt={active.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">

                <div>

                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gray-100">
                      {active.icon}
                    </div>

                    <div>
                      <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">
                        {active.category}
                      </span>

                      <h3 className="text-2xl font-bold text-black">
                        {active.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-gray-600 leading-relaxed">
                    {active.description}
                  </p>

                </div>

                <a
                  href={active.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-2 bg-orange-500 text-white px-6 py-3.5 font-semibold rounded-xl hover:bg-orange-600 transition"
                >
                  View Project
                  <ExternalLink size={16} />
                </a>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}