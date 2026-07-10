"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, Hexagon, Database, ChevronRight, X, ArrowDown } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";
import TechPill from "../ui/TechPill";
import { TECH_NODES } from "@/lib/constants";
import { TechNode } from "@/types";

export const TechEcosystem: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<TechNode | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "atom":
        return <Smartphone size={20} />;
      case "hexagon":
        return <Hexagon size={20} />;
      case "leaf":
      case "database":
        return <Database size={20} />;
      default:
        return <Hexagon size={20} />;
    }
  };

  const layers = [
    {
      id: "presentation",
      name: "Presentation Layer",
      desc: "Client interfaces & mobile touchpoints",
      color: "border-accent-500/30 text-accent-300",
      nodes: TECH_NODES.filter((n) => n.layer === "presentation"),
    },
    {
      id: "business",
      name: "Business Logic Layer",
      desc: "API endpoints, routers & queue workers",
      color: "border-emerald-500/30 text-emerald-400",
      nodes: TECH_NODES.filter((n) => n.layer === "business"),
    },
    {
      id: "persistence",
      name: "Persistence Layer",
      desc: "Relational tables & document indexes",
      color: "border-blue-500/30 text-blue-400",
      nodes: TECH_NODES.filter((n) => n.layer === "persistence"),
    },
  ];

  return (
    <section id="stack" className="relative py-24 bg-void px-6 md:px-12">
      <div className="max-w-[1280px] w-full mx-auto relative z-10">
        
        <SectionHeader
          overline="ECOSYSTEM"
          headline="Visual Software Architecture"
          subtitle="How my client interfaces, server logic, and storage tables interconnect to form reliable software systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          
          {/* Left Column: Visual Architecture layers */}
          <div className="lg:col-span-8 flex flex-col gap-10 relative">
            
            {/* SVG Connecting Flows behind nodes */}
            <div className="absolute inset-0 hidden md:block pointer-events-none select-none">
              <svg className="w-full h-full" style={{ minHeight: "500px" }}>
                {/* Visual connecting dashed flows */}
                <line x1="50%" y1="15%" x2="50%" y2="40%" stroke="rgba(59,130,246,0.15)" strokeWidth="2" strokeDasharray="6 4" />
                <line x1="50%" y1="50%" x2="35%" y2="75%" stroke="rgba(59,130,246,0.15)" strokeWidth="2" strokeDasharray="6 4" />
                <line x1="50%" y1="50%" x2="65%" y2="75%" stroke="rgba(59,130,246,0.15)" strokeWidth="2" strokeDasharray="6 4" />
              </svg>
            </div>

            {layers.map((layer, i) => (
              <div key={layer.id} className="flex flex-col gap-4 relative z-10">
                
                {/* Layer Labels */}
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase font-bold text-accent-500 bg-accent-subtle px-2 py-0.5 rounded">
                    LAYER 0{i + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-text-secondary">
                    {layer.name} <span className="text-xs text-text-tertiary">({layer.desc})</span>
                  </h3>
                </div>

                {/* Layer container card */}
                <Card className="flex flex-wrap gap-4 items-center justify-center py-8 bg-bg-primary/60 border-border-subtle relative hover:border-border-default transition-all duration-300">
                  {layer.nodes.map((node) => (
                    <motion.div
                      key={node.id}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setSelectedNode(node)}
                      className="cursor-pointer"
                    >
                      <TechPill isActive={selectedNode?.id === node.id} className="flex items-center gap-2 py-2 px-5 text-sm">
                        {getIcon(node.icon)}
                        {node.name}
                      </TechPill>
                    </motion.div>
                  ))}
                </Card>

                {/* Staggered flow chevrons */}
                {i < layers.length - 1 && (
                  <div className="flex justify-center my-1 opacity-20">
                    <ArrowDown size={18} className="text-accent-500 animate-bounce" />
                  </div>
                )}

              </div>
            ))}
          </div>

          {/* Right Column: Interaction Inspector Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              {selectedNode ? (
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as any }}
                >
                  <Card className="border-accent-500/20 bg-bg-elevated relative overflow-hidden">
                    {/* Glowing effect inside card */}
                    <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-accent-glow blur-xl pointer-events-none" />

                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <span className="font-mono text-[10px] text-accent-500 font-bold uppercase tracking-wider block mb-1">
                          SELECTED TECHNOLOGY
                        </span>
                        <h4 className="text-2xl font-bold text-text-primary">
                          {selectedNode.name}
                        </h4>
                      </div>
                      <button
                        onClick={() => setSelectedNode(null)}
                        className="text-text-tertiary hover:text-text-primary p-1 bg-bg-surface rounded-full transition-colors cursor-pointer"
                        aria-label="Close details"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <div className="flex flex-col gap-4 text-sm text-text-secondary leading-relaxed">
                      <div className="flex justify-between border-b border-border-subtle pb-2">
                        <span className="text-text-tertiary">Experience</span>
                        <span className="font-mono text-accent-300 font-bold">{selectedNode.experience}</span>
                      </div>
                      
                      <div className="flex justify-between border-b border-border-subtle pb-2">
                        <span className="text-text-tertiary">Architecture Placement</span>
                        <span className="capitalize font-mono text-xs">{selectedNode.layer}</span>
                      </div>

                      <div className="pt-2">
                        <p className="text-text-secondary">{selectedNode.description}</p>
                      </div>

                      <div className="mt-4 pt-4 border-t border-border-subtle flex items-center gap-1.5 text-xs text-accent-500 font-mono tracking-wider uppercase font-semibold">
                        <span>Pulsing real-time records</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Card className="border-border-subtle bg-bg-primary/30 py-12 flex flex-col items-center justify-center text-center">
                    <Hexagon size={48} className="text-text-ghost mb-4 animate-pulse" />
                    <h4 className="text-lg font-bold text-text-secondary mb-2">
                      Inspector Inactive
                    </h4>
                    <p className="text-xs text-text-tertiary max-w-[220px] leading-relaxed">
                      Select any node in the architecture map to inspect operational metrics and layer structures.
                    </p>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default TechEcosystem;
