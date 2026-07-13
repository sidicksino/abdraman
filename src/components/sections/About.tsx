"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, Laptop, Target } from "lucide-react";

interface AboutCard {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconWrap: string;
}

const ABOUT_CARDS: AboutCard[] = [
  {
    id: "who",
    title: "Who I Am",
    description:
      "I'm a Software Engineering graduate and now a Master's student in IT (General). Curious, resourceful and detail oriented, I care about clarity, usability and a smooth experience for real users.",
    icon: <User size={26} />,
    iconWrap: "bg-fuchsia-500/15 text-fuchsia-400",
  },
  {
    id: "do",
    title: "What I Do",
    description:
      "Developer of web and app platforms and small tools that solve concrete problems. I iterate quickly, ship frequently, and validate ideas with working prototypes and measurable outcomes.",
    icon: <Laptop size={26} />,
    iconWrap: "bg-emerald-500/15 text-emerald-400",
  },
  {
    id: "mission",
    title: "My Mission",
    description:
      "To grow into an excellent Software Engineer and a strong IT generalist — mastering clean code, solid architecture, and modern systems end to end. I keep learning every day to build reliable, useful products and to deliver real value through technology.",
    icon: <Target size={26} />,
    iconWrap: "bg-rose-500/15 text-rose-400",
  },
];

export const About: React.FC = () => {
  return (
    <div id="about" className="relative bg-void py-24 md:py-32">
      <div className="max-w-[720px] w-full mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent-500 via-accent-300 to-indigo-400"
          >
            About Me
          </motion.h2>
        </div>

        {/* Three stacked cards */}
        <div className="flex flex-col">
          {ABOUT_CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={
                i < ABOUT_CARDS.length - 1
                  ? "pb-12 mb-12 border-b border-border-subtle"
                  : ""
              }
            >
              {/* Icon badge */}
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${card.iconWrap}`}
              >
                {card.icon}
              </div>

              <h3 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight mb-4">
                {card.title}
              </h3>

              <p className="text-base md:text-lg text-text-secondary leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
