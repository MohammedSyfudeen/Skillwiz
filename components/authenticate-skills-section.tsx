"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const leftCards = [
  {
    src: "/images/homepage/skills_1.png",
    alt: "Professional working at night",
    offsetClass: "sm:-mt-6",
    floatClass: "animate-float",
    delay: 0.1,
  },
  {
    src: "/images/homepage/skills_2.png",
    alt: "Professional in tech environment",
    offsetClass: "sm:mt-8",
    floatClass: "animate-float-delay-1",
    delay: 0.25,
  },
];

const rightCards = [
  {
    src: "/images/homepage/skills_3.png",
    alt: "Professional at workstation",
    offsetClass: "sm:-mt-6",
    floatClass: "animate-float-delay-2",
    delay: 0.2,
  },
  {
    src: "/images/homepage/skills_4.png",
    alt: "Business professional looking at digital interface",
    offsetClass: "sm:mt-8",
    floatClass: "animate-float",
    delay: 0.35,
  },
];

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-14 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
          {/* Left side staggered images */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 sm:gap-6 items-center">
            {leftCards.map((card) => (
              <motion.div
                key={card.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: card.delay, ease: "easeOut" }}
                className={card.offsetClass}
              >
                <div className={card.floatClass}>
                  <div className="relative aspect-[3/4] w-full transition-transform duration-300 ease-out hover:scale-105 hover:-translate-y-1">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 1024px) 45vw, 18vw"
                      className="object-contain drop-shadow-xl"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-4 text-center px-2 sm:px-4 z-10"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-md mx-auto">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side staggered images */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 sm:gap-6 items-center">
            {rightCards.map((card) => (
              <motion.div
                key={card.src}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: card.delay, ease: "easeOut" }}
                className={card.offsetClass}
              >
                <div className={card.floatClass}>
                  <div className="relative aspect-[3/4] w-full transition-transform duration-300 ease-out hover:scale-105 hover:-translate-y-1">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 1024px) 45vw, 18vw"
                      className="object-contain drop-shadow-xl"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
