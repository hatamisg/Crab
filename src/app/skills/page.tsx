'use client';

import React, { useState, useMemo } from 'react';
import Button from '@/components/ui/Button';
import { skills, projects } from '@/data/mockData';
import { Skill } from '@/types';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(skills.map(skill => skill.category)));
    return ['all', ...cats];
  }, []);

  // Filter skills by category
  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'all') return skills;
    return skills.filter(skill => skill.category === selectedCategory);
  }, [selectedCategory]);

  // Group skills by category for chart view
  const skillsByCategory = useMemo(() => {
    const grouped = skills.reduce((acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    }, {} as Record<string, Skill[]>);
    return grouped;
  }, []);

  const getProficiencyWidth = (level: number) => {
    return `${(level / 5) * 100}%`;
  };

  const getProficiencyColor = (level: number) => {
    if (level >= 4) return 'bg-[#63D471]';
    if (level >= 3) return 'bg-[#7A93AC]';
    if (level >= 2) return 'bg-[#617073]';
    return 'bg-[#E8E9EA]';
  };

  const getProficiencyLabel = (level: number) => {
    switch (level) {
      case 5: return 'Expert';
      case 4: return 'Advanced';
      case 3: return 'Intermediate';
      case 2: return 'Beginner';
      case 1: return 'Learning';
      default: return 'Unknown';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'frontend': return '🎨';
      case 'backend': return '⚙️';
      case 'tools': return '🛠️';
      case 'soft-skills': return '🤝';
      default: return '💻';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'frontend': return 'from-[#5da9e9] to-[#28965a]';
      case 'backend': return 'from-[#5da9e9] to-[#e5f4e3]';
      case 'tools': return 'from-[#28965a] to-[#5da9e9]';
      case 'soft-skills': return 'from-[#28965a] to-[#5da9e9]';
      default: return 'from-[#15192e] to-[#15192e]';
    }
  };

  const getSkillProjects = (skillId: string) => {
    const skill = skills.find(s => s.id === skillId);
    if (!skill) return [];
    return projects.filter(project => skill.projects.includes(project.id));
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen">
      {/* Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-semibold text-[#15192E] mb-3">
            Skills & Expertise
          </h1>
          <p className="text-[#617073] leading-relaxed">
            Technical skills and proficiency levels
          </p>
        </div>
      </section>

      {/* Controls */}
      <section className="px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-6xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 p-1 bg-[#F8F9FA] rounded-lg mb-6">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                  selectedCategory === category
                    ? 'bg-[#15192E] text-[#FFFFFF]'
                    : 'text-[#617073] hover:bg-[#7A93AC] hover:text-[#FFFFFF]'
                }`}
              >
                {category === 'all' ? 'All Skills' : category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Display */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="bg-[#FFFFFF] border border-[#E8E9EA] rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer group"
                onClick={() => setSelectedSkill(skill)}
              >
                {/* Icon Container */}
                <div className="w-12 h-12 bg-[#15192E] rounded-lg flex items-center justify-center mb-5 group-hover:bg-[#617073] group-hover:scale-105 transition-all duration-150">
                  <span className="text-xl text-[#FFFFFF]">
                    {skill.icon || getCategoryIcon(skill.category)}
                  </span>
                </div>
                
                {/* Content */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-[#15192E] mb-3">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-[#617073] mb-4">
                    {getProficiencyLabel(skill.proficiency)} • {skill.projects.length} project{skill.projects.length !== 1 ? 's' : ''}
                  </p>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-[#7A93AC]">Proficiency</span>
                    <span className="text-sm font-medium text-[#15192E]">{skill.proficiency}/5</span>
                  </div>
                  <div className="w-full bg-[#F8F9FA] rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${getProficiencyColor(skill.proficiency)}`}
                      style={{ width: getProficiencyWidth(skill.proficiency) }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Detail Modal */}
      {selectedSkill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-[#FFFFFF] rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#E8E9EA] shadow-lg">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#15192E] rounded-lg flex items-center justify-center">
                  <span className="text-xl text-[#FFFFFF]">
                    {selectedSkill.icon || getCategoryIcon(selectedSkill.category)}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-[#15192E]">{selectedSkill.name}</h3>
                  <p className="text-[#617073] capitalize">{selectedSkill.category.replace('-', ' ')}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedSkill(null)}
                className="text-[#617073] hover:text-[#15192E] text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-medium text-[#15192E]">Proficiency Level</span>
                <span className="text-lg text-[#63D471] font-semibold">
                  {getProficiencyLabel(selectedSkill.proficiency)} ({selectedSkill.proficiency}/5)
                </span>
              </div>
              <div className="w-full bg-[#F8F9FA] rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-500 ${getProficiencyColor(selectedSkill.proficiency)}`}
                  style={{ width: getProficiencyWidth(selectedSkill.proficiency) }}
                ></div>
              </div>
            </div>
            
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-[#15192E] mb-4">Projects Using This Skill</h4>
              {getSkillProjects(selectedSkill.id).length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {getSkillProjects(selectedSkill.id).map((project) => (
                    <div key={project.id} className="bg-[#F8F9FA] rounded-lg p-4 border border-[#E8E9EA]">
                      <h5 className="text-[#15192E] font-medium mb-2">{project.title}</h5>
                      <p className="text-[#617073] text-sm mb-3">{project.description}</p>
                      <Button variant="cta" size="sm" href={`/projects/${project.id}`}>
                        View Project
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[#617073]">No projects available for this skill yet.</p>
              )}
            </div>
            
            <div className="flex gap-3">
              <Button variant="primary" onClick={() => setSelectedSkill(null)}>
                Close
              </Button>
              <Button variant="secondary" href="/projects">
                View All Projects
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-[#15192E] mb-4">
            Ready to Collaborate?
          </h2>
          <p className="text-[#617073] mb-8 leading-relaxed">
            Let's work together on your next project
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" href="/contact">
              Get in Touch
            </Button>
            <Button variant="secondary" size="lg" href="/projects">
              View Projects
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}