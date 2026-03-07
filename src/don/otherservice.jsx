import React from "react"
import {
  Codesandbox,
  Smartphone,
  Search,
  Cpu,
  ArrowUpRight,
  Globe
} from "lucide-react"
import { motion, useMotionValue, useTransform } from "framer-motion"

export default function Otherservice() {

  const services = [
    {
      icon: <Codesandbox size={28} />,
      title: "Brand Design",
      desc: "We build powerful digital experiences that elevate brands and drive growth.",
      link: "https://brand.vblptechsolutions.com/"
    },
    {
      icon: <Smartphone size={28} />,
      title: "Mobile App Design",
      desc: "Fully responsive mobile app designs that look perfect across all devices.",
      link: "https://mobile-apps.vblptechsolutions.com/"
    },
    {
      icon: <Search size={28} />,
      title: "SEO Optimization",
      desc: "Improve your website ranking and drive organic traffic of the all website.",
      link: "https://seo.vblptechsolutions.com/"
    },
    {
      icon: <Globe size={28} />,
      title: "Website design",
      desc: "Your website is the digital face of your business. A well-designed website.",
      link: "https://web-design.vblptechsolutions.com/"
    },
    {
      icon: <Cpu size={28} />,
      title: "PPC Management",
      desc: "Maximize ROI and drive targeted paid traffic to your website.",
      link: "https://php.vblptechsolutions.com/"
    }
  ]

  const openLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <section className="relative py-10 overflow-hidden bg-gradient-to-r from-gray-100 via-orange-100 to-red-100" id="Otherservice">

      {/* Animated background */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-6xl font-bold mb-4 bg-gradient-to-r from-black via-orange-500 to-red-500 bg-clip-text text-transparent">
            Explore Our Other Services
          </h2>

          <p className="text-gray-500 max-w-xl mx-auto text-[20px]">
            Professional digital solutions tailored to your business needs.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 bg-gradient-to-r from-gray-100 via-orange-100 to-red-100">

          {services.map((service) => {

            const x = useMotionValue(0)
            const y = useMotionValue(0)

            const rotateX = useTransform(y, [-100, 100], [10, -10])
            const rotateY = useTransform(x, [-100, 100], [-10, 10])

            return (
              <motion.div
                key={service.title}
                className="bg-white/60 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl cursor-pointer bg-gradient-to-r from-gray-100 via-orange-100 to-red-100"
                style={{ rotateX, rotateY }}
                whileHover={{ scale: 1.05 }}
                animate={{ y: [0, -6, 0] }}
                transition={{
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  x.set(e.clientX - rect.left - rect.width / 2)
                  y.set(e.clientY - rect.top - rect.height / 2)
                }}
                onMouseLeave={() => {
                  x.set(0)
                  y.set(0)
                }}
              >

                {/* Icon */}
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-orange-500 mb-5 text-black">
                  {service.icon}
                </div>

                <h3 className="text-lg font-semibold mb-2 text-black">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm mb-5">
                  {service.desc}
                </p>

                <motion.button
                  className="flex items-center gap-2 text-sm font-medium text-black hover:text-orange-500"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => openLink(service.link)}
                >
                  Launch Site
                  <ArrowUpRight size={18} />
                </motion.button>

              </motion.div>
            )
          })}

        </div>

      </div>

    </section>
  )
}