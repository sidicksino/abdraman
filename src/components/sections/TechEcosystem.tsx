"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layout, Server, Database, Smartphone, Wrench } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";
import TechPill from "../ui/TechPill";

interface SkillGroup {
  id: string;
  title: string;
  icon: React.ReactNode;
  accent: string;
  skills: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    icon: <Layout size={22} />,
    accent: "bg-fuchsia-500/15 text-fuchsia-400",
    skills: ["React.js", "React Native", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: <Server size={22} />,
    accent: "bg-emerald-500/15 text-emerald-400",
    skills: ["Node.js (Express.js)", "Python", "RESTful APIs"],
  },
  {
    id: "database",
    title: "Database",
    icon: <Database size={22} />,
    accent: "bg-blue-500/15 text-blue-400",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Firebase Firestore"],
  },
  {
    id: "mobile",
    title: "Mobile",
    icon: <Smartphone size={22} />,
    accent: "bg-amber-500/15 text-amber-400",
    skills: ["React Native", "Flutter"],
  },
  {
    id: "devops",
    title: "Tools & DevOps",
    icon: <Wrench size={22} />,
    accent: "bg-rose-500/15 text-rose-400",
    skills: ["Git", "Docker", "Laravel (PHP)", "XAMPP", "Postman"],
  },
];

export const TechEcosystem: React.FC = () => {
  return (
    <section id="stack" className="relative py-24 bg-void px-6 md:px-12">
      <div className="max-w-[1280px] w-full mx-auto relative z-10">
        <SectionHeader
          overline="SKILLS"
          headline="Technical Skills"
          subtitle="The languages, frameworks and tools I use to design, build and ship reliable software."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card className="flex flex-col h-full">
                {/* Header row */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${group.accent}`}
                  >
                    {group.icon}
                  </div>
                  <h3 className="text-xl font-bold text-text-primary">
                    {group.title}
                  </h3>
                </div>

                {/* Skill pills */}
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <TechPill key={skill} className="normal-case tracking-normal">
                      {skill}
                    </TechPill>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechEcosystem;
