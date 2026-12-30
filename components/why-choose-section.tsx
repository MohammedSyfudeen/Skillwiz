"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    title: "Skill Library",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    icon: "/images/homepage/books.gif",
    iconAlt: "Skill library icon",
    delay: 0.1,
  },
  {
    title: "Secure Testing",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    icon: "/images/homepage/guard.gif",
    iconAlt: "Secure testing shield icon",
    delay: 0.2,
    featured: true,
  },
  {
    title: "Flexible Pricing",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    icon: "/images/homepage/dollar.gif",
    iconAlt: "Flexible pricing icon",
    delay: 0.3,
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden bg-[#002868]">
      {/* Seamless full-bleed blue background */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#002868]/40" />

        {/* Centered globe animation */}
        <div className="absolute inset-0 flex justify-center items-center opacity-35">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-2xl object-contain"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="text-center max-w-3xl mx-auto mb-8 text-sm md:text-base text-blue-100">
            Discover our unique value propositions designed to enhance your
            recruitment strategy.
            <br className="hidden sm:block" />
            Experience the difference SkillKwiz can make in your organization.
          </p>
        </motion.div>

        {/* Responsive 3-column card grid so all cards are clearly visible */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-10">
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: feature.delay,
                ease: "easeOut",
              }}
              className={`group bg-white rounded-xl p-6 lg:p-7 text-black shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col items-center ${
                feature.featured ? "md:-mt-2 md:mb-2 ring-2 ring-[#f7d03e]/80" : ""
              }`}
            >
              <div className="flex justify-center mb-5">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden shadow-inner transition-transform duration-300 group-hover:scale-110">
                  <img
                    src={feature.icon}
                    alt={feature.iconAlt}
                    className="w-14 h-14 object-contain"
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-center text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="text-center relative z-20"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm md:text-base text-blue-100">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#ffdc5c] hover:-translate-y-0.5 shadow-md hover:shadow-lg transition-all duration-300"
          >
            Get Started
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
