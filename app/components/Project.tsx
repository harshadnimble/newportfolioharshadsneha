"use client";
import { useState } from "react";

const filters = ["All", "Landing Page", "Product Design", "Animation", "Glassmorphism", "Cards"];

const projects = [
  {
    title: "Lirante",
    subtitle: "Lirante - Food Delivery Solution",
    category: "Landing Page",
    tags: ["Landing Page", "Glassmorphism"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim. Sed lobortis orci elementum egestas lobortis.",
    color: "#1a2f1a",
    accent: "#c8ff00",
  },
  {
    title: "Lirante",
    subtitle: "Lirante - Cards UI",
    category: "Product Design",
    tags: ["Product Design", "Cards"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim.",
    color: "#1a1a2f",
    accent: "#7c6cff",
  },
  {
    title: "Sugee",
    subtitle: "Sugee: Loan Management System",
    category: "Animation",
    tags: ["Animation", "Dashboard"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim.",
    color: "#2f1a1a",
    accent: "#ff6c6c",
  },
  {
    title: "Cinetrade",
    subtitle: "Cinetrade: Digital Media Investment",
    category: "Glassmorphism",
    tags: ["Glassmorphism", "Product Design"],
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed congue interdum ligula a dignissim.",
    color: "#1a2a2f",
    accent: "#6cffee",
  },
];

export default function Project() {
  const [active, setActive] = useState("All");
  const [featured, setFeatured] = useState(0);

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(active));

  const featuredProject = filtered[featured] || filtered[0];

  return (
    <section id="project" className="py-24 bg-[#111]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-[#c8ff00] font-semibold text-sm uppercase tracking-widest mb-2">My Work</p>
            <h2 className="text-4xl font-black text-white leading-tight">
              Lets have a look at<br />my <span className="text-[#C2F22E]">Portfolio</span>
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-[#c8ff00] text-[#c8ff00] px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-[#c8ff00] hover:text-black transition-colors"
          >
            See All
          </a>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {/* Project Cards */}
          <div className="grid grid-cols-2 gap-4">
            {projects.slice(0, 4).map((project, i) => (
              <div
                key={i}
                onClick={() => setFeatured(i)}
                className={`rounded-2xl overflow-hidden cursor-pointer transition-all border-2 ${
                  featured === i ? "border-[#c8ff00]" : "border-transparent"
                }`}
                style={{ backgroundColor: project.color }}
              >
                <div className="h-32 flex items-center justify-center p-4">
                  <span className="text-2xl font-black" style={{ color: project.accent }}>
                    {project.title}
                  </span>
                </div>
                <div className="bg-[#1a1a1a] px-4 py-3">
                  <p className="text-white font-semibold text-xs">{project.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Project Detail */}
          {featuredProject && (
            <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-white/5">
              <div
                className="h-40 rounded-xl flex items-center justify-center mb-5 text-4xl font-black"
                style={{ backgroundColor: featuredProject.color, color: featuredProject.accent }}
              >
                {featuredProject.title}
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-3 py-1 rounded-full bg-[#c8ff00]/10 text-[#c8ff00]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-white font-bold text-base mb-2">{featuredProject.subtitle}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{featuredProject.description}</p>
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-8">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === f
                  ? "bg-[#c8ff00] text-black shadow-lg"
                  : "bg-[#1a1a1a] text-gray-400 border border-white/5 hover:border-[#c8ff00]/30 hover:text-[#c8ff00]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid of filtered */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((project, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden border border-white/5 hover:border-[#c8ff00]/30 transition-all group"
              style={{ backgroundColor: project.color }}
            >
              <div className="h-36 flex items-center justify-center p-4">
                <span className="text-2xl font-black group-hover:scale-110 transition-transform" style={{ color: project.accent }}>
                  {project.title}
                </span>
              </div>
              <div className="bg-[#1a1a1a] px-4 py-3">
                <span className="text-xs font-semibold" style={{ color: project.accent }}>{project.tags[0]}</span>
                <p className="text-white font-semibold text-sm mt-1 truncate">{project.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
