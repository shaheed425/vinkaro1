'use client';

import React, { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import ProjectCard from '../../components/ProjectCard';
import ProjectModal from '../../components/ProjectModal';
import CTASection from '../../components/CTASection';
import { PROJECT_CATEGORIES, PORTFOLIO_ITEMS, type PortfolioItem } from '../../data/projects';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio & Capabilities"
        title="IDEAS INTO STRUCTURES. PLANS INTO REALITY."
        subtitle="Explore our capability concepts across infrastructure, basement works, steel frameworks, modular buildings, and hospitality. Sample visuals are clearly marked until client-approved project photography is supplied."
        breadcrumb="Projects"
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#123B5D] text-white shadow-sm'
                      : 'bg-[#EAF6FD]/70 text-[#123B5D] hover:bg-[#EAF6FD] border border-[#65BDF0]/20'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item, idx) => (
              <ProjectCard
                key={item.id}
                item={item}
                index={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection />

      <ProjectModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
