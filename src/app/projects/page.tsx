'use client';

import React, { useState, useMemo } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useProjects } from '@/hooks/useApi';
import { Project } from '@/types';

export default function Projects() {
  const { data: projects, loading, error } = useProjects();
  
  // Debug logging
  console.log('Projects data:', projects);
  console.log('Loading:', loading);
  console.log('Error:', error);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTechnology, setSelectedTechnology] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'title'>('newest');

  // Get unique categories and technologies
  const categories = useMemo(() => {
    const cats = Array.from(new Set(projects.map(project => project.category)));
    return ['all', ...cats];
  }, [projects]);

  const technologies = useMemo(() => {
    const techs = Array.from(new Set(projects.flatMap(project => project.technologies || [])));
    return ['all', ...techs.sort()];
  }, [projects]);

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let filteredProjects = projects.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           (project.technologies || []).some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
      const matchesTechnology = selectedTechnology === 'all' || (project.technologies || []).includes(selectedTechnology);
      
      return matchesSearch && matchesCategory && matchesTechnology;
    });

    // Sort projects
    filteredProjects.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
        case 'oldest':
          return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    console.log('Filtered projects:', filteredProjects);
    console.log('Search term:', searchTerm);
    console.log('Selected category:', selectedCategory);
    console.log('Selected technology:', selectedTechnology);
    
    return filteredProjects;
  }, [projects, searchTerm, selectedCategory, selectedTechnology, sortBy]);

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-[#63D471] text-[#15192E]';
      case 'in-progress':
        return 'bg-[#7A93AC] text-white';
      case 'planned':
        return 'bg-[#617073] text-white';
      default:
        return 'bg-[#63D471] text-[#15192E]';
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedTechnology('all');
  };

  const handleGridView = () => setViewMode('grid');
  const handleListView = () => setViewMode('list');

  // Loading state
  if (loading) {
    return (
      <div className="bg-[#FFFFFF] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#63D471] mx-auto mb-4"></div>
          <p className="text-[#7A93AC]">Loading projects...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-[#FFFFFF] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error loading projects: {error}</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFFFF] min-h-screen">

      {/* Filters and Search */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#FFFFFF] border border-[#E8E9EA] rounded-xl p-6 mb-8 shadow-[0_2px_8px_rgba(21,25,46,0.08)]">
            {/* Search Bar */}
            <div className="mb-6">
              <label htmlFor="search" className="block text-sm font-medium text-[#15192E] mb-2">
                Search Projects
              </label>
              <input
                type="text"
                id="search"
                placeholder="Search by title, description, or technology..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#E8E9EA] rounded-lg text-[#15192E] placeholder-[#7A93AC] focus:outline-none focus:ring-2 focus:ring-[#63D471] focus:border-[#63D471]"
              />
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-2 mb-8 p-1 bg-[#F8F9FA] rounded-lg w-fit">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                    selectedCategory === category
                      ? 'bg-[#15192E] text-[#FFFFFF]'
                      : 'bg-transparent text-[#617073] hover:bg-[#7A93AC] hover:text-[#FFFFFF]'
                  }`}
                >
                  {category === 'all' ? 'All Categories' : category}
                </button>
              ))}
            </div>

            {/* Filters Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {/* Technology Filter */}
              <div>
                <label htmlFor="technology" className="block text-sm font-medium text-[#15192E] mb-2">
                  Technology
                </label>
                <select
                  id="technology"
                  value={selectedTechnology}
                  onChange={(e) => setSelectedTechnology(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E8E9EA] rounded-lg text-[#15192E] focus:outline-none focus:ring-2 focus:ring-[#63D471] focus:border-[#63D471]"
                >
                  {technologies.map(tech => (
                    <option key={tech} value={tech}>
                      {tech === 'all' ? 'All Technologies' : tech}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div>
                <label htmlFor="sort" className="block text-sm font-medium text-[#15192E] mb-2">
                  Sort By
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest' | 'title')}
                  className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#E8E9EA] rounded-lg text-[#15192E] focus:outline-none focus:ring-2 focus:ring-[#63D471] focus:border-[#63D471]"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="title">Title A-Z</option>
                </select>
              </div>

              {/* View Mode */}
              <div>
                <label className="block text-sm font-medium text-[#15192E] mb-2">
                  View Mode
                </label>
                <div className="flex gap-2 p-1 bg-[#F8F9FA] rounded-lg">
                  <button
                    onClick={handleGridView}
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                      viewMode === 'grid'
                        ? 'bg-[#15192E] text-[#FFFFFF]'
                        : 'bg-transparent text-[#617073] hover:bg-[#7A93AC] hover:text-[#FFFFFF]'
                    }`}
                  >
                    Grid
                  </button>
                  <button
                    onClick={handleListView}
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all duration-150 ${
                      viewMode === 'list'
                        ? 'bg-[#15192E] text-[#FFFFFF]'
                        : 'bg-transparent text-[#617073] hover:bg-[#7A93AC] hover:text-[#FFFFFF]'
                    }`}
                  >
                    List
                  </button>
                </div>
              </div>
            </div>

            {/* Filter Summary and Clear */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-[#617073]">
                Showing {filteredProjects.length} of {projects.length} projects
              </div>
              {(searchTerm || selectedCategory !== 'all' || selectedTechnology !== 'all') && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-[#63D471] hover:text-[#15192E] transition-colors font-medium"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid/List */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-[#15192E] mb-2">No projects found</h3>
              <p className="text-[#617073] mb-6">
                Try adjusting your search criteria or filters
              </p>
              <Button variant="secondary" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </div>
          ) : (
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6'
              : 'space-y-6'
            }>
              {filteredProjects.map((project) => (
                <div key={project.id} className={viewMode === 'list' ? 'w-full' : ''}>
                  {viewMode === 'grid' ? (
                    <div className="bg-[#FFFFFF] border border-[#E8E9EA] rounded-xl p-4 sm:p-6 shadow-[0_2px_8px_rgba(21,25,46,0.08)] transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(21,25,46,0.15)] hover:border-[#7A93AC] min-h-[400px] sm:min-h-[420px] flex flex-col justify-between">
                      {/* Icon Container */}
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#15192E] rounded-lg flex items-center justify-center mb-4 sm:mb-5 transition-all duration-150 hover:bg-[#617073] hover:scale-105">
                        <span className="text-xl sm:text-2xl">🚀</span>
                      </div>
                      
                      {/* Content Area */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-base sm:text-lg font-semibold text-[#15192E] leading-[1.4] flex-1 pr-2">
                            {project.title}
                          </h3>
                          <div className={`px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap ${getStatusColor(project.status || 'completed')}`}>
                            {project.status?.replace('-', ' ') || 'completed'}
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-[#617073] mb-4 leading-[1.5] overflow-hidden" style={{display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical'}}>
                          {project.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {(project.technologies || []).slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 bg-[#F8F9FA] text-[#7A93AC] text-xs font-medium rounded-md uppercase tracking-wide"
                            >
                              {tech}
                            </span>
                          ))}
                          {(project.technologies || []).length > 3 && (
                            <span className="px-2 py-1 bg-[#F8F9FA] text-[#7A93AC] text-xs font-medium rounded-md">
                              +{(project.technologies || []).length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Image Container */}
                      <div className="w-full h-32 sm:h-40 bg-[#F3F4F6] rounded-lg overflow-hidden mt-4">
                        <div className="w-full h-full bg-gradient-to-br from-[#7A93AC] to-[#63D471] flex items-center justify-center transition-transform duration-300 hover:scale-105">
                          <span className="text-2xl sm:text-4xl">📱</span>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-4">
                        <Button variant="cta" size="sm" href={`/projects/${project.id}`} className="w-full sm:w-auto">
                          View Details
                        </Button>
                        {project.liveUrl && (
                          <Button variant="secondary" size="sm" href={project.liveUrl} className="w-full sm:w-auto">
                            Live Demo
                          </Button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#FFFFFF] border border-[#E8E9EA] rounded-xl p-6 shadow-[0_2px_8px_rgba(21,25,46,0.08)] transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(21,25,46,0.15)] hover:border-[#7A93AC]">
                      <div className="flex flex-col lg:flex-row gap-6">
                        <div className="lg:w-1/3">
                          <div className="w-12 h-12 bg-[#15192E] rounded-lg flex items-center justify-center mb-4 transition-all duration-150 hover:bg-[#617073] hover:scale-105">
                            <span className="text-2xl">🚀</span>
                          </div>
                          <div className="w-full h-40 bg-[#F3F4F6] rounded-lg overflow-hidden">
                            <div className="w-full h-full bg-gradient-to-br from-[#7A93AC] to-[#63D471] flex items-center justify-center transition-transform duration-300 hover:scale-105">
                              <span className="text-4xl">📱</span>
                            </div>
                          </div>
                        </div>
                        <div className="lg:w-2/3">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                            <h3 className="text-xl font-semibold text-[#15192E] leading-[1.4] mb-2">
                              {project.title}
                            </h3>
                            <div className="flex items-center gap-3">
                              <div className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(project.status || 'completed')}`}>
                                {project.status?.replace('-', ' ') || 'completed'}
                              </div>
                              <span className="text-sm text-[#7A93AC]">
                                {project.createdAt?.toLocaleDateString() || 'Recent'}
                              </span>
                            </div>
                          </div>
                          <p className="text-sm text-[#617073] mb-4 leading-[1.5]">
                            {project.longDescription || project.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-6">
                            {(project.technologies || []).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-1 bg-[#F8F9FA] text-[#7A93AC] text-xs font-medium rounded-md uppercase tracking-wide"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-3">
                            <Button variant="cta" size="sm" href={`/projects/${project.id}`}>
                              View Details
                            </Button>
                            {project.liveUrl && (
                              <Button variant="secondary" size="sm" href={project.liveUrl}>
                                Live Demo
                              </Button>
                            )}
                            {project.githubUrl && (
                              <Button variant="secondary" size="sm" href={project.githubUrl}>
                                GitHub
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F9FA]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#15192E] mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-xl text-[#617073] mb-10 leading-relaxed">
            I'm always excited to work on new and challenging projects.
            Let's discuss how we can bring your ideas to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" href="/contact">
              Start a Project
            </Button>
            <Button variant="secondary" size="lg" href="/about">
              Learn More About Me
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}