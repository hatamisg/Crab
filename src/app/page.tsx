import React from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { projects, blogPosts, personalInfo } from '@/data/mockData';
import Image from 'next/image';

export default function Home() {
  const featuredProjects = projects.filter(project => project.featured).slice(0, 3);
  const featuredBlogPosts = blogPosts.filter(post => post.featured).slice(0, 2);

  return (
    <div className="bg-[#15192E] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Hero Content */}
            <div className="text-center lg:text-left lg:ml-[1.5cm] order-2 lg:order-1">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal text-white leading-tight mb-4 sm:mb-6">
                Hi, I'm{' '}
                <span className="text-[#F2DAAB] font-semibold">
                  {personalInfo.name}
                </span>
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl text-white opacity-80 font-normal mb-4 sm:mb-8 leading-relaxed">
                {personalInfo.title}
              </p>
              <p className="text-base sm:text-lg text-white opacity-70 mb-6 sm:mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {personalInfo.bio}
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 sm:gap-4 justify-center lg:justify-start lg:items-start">
                <Button variant="primary" size="lg" href="/projects" className="w-52">
                  View My Work
                </Button>
                <Button variant="secondary" size="lg" href="/contact" className="w-52">
                  Get In Touch
                </Button>
              </div>
            </div>
            
            {/* Hero Visual */}
            <div className="relative flex justify-center lg:justify-end mb-8 lg:mb-0 order-1 lg:order-2">
              {/* Main Character */}
              <div className="relative z-10 lg:mr-[3cm]">
                <Image
                  src="/logo-bagian-hero.png"
                  alt="Hero character"
                  width={280}
                  height={280}
                  className="w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] lg:w-[320px] lg:h-[320px] object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#15192E] mb-3 sm:mb-4">
              Featured Projects
            </h2>
            <p className="text-lg sm:text-xl text-[#617073] max-w-3xl mx-auto">
              Here are some of my recent projects that showcase my skills in{' '}
              <span className="text-[#63D471] font-semibold">full-stack development</span>
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredProjects.map((project) => (
              <div 
                key={project.id}
                className="bg-white border border-[#E8E9EA] rounded-xl p-6 shadow-[0_2px_8px_rgba(21,25,46,0.08)] transition-all duration-200 ease-in-out hover:transform hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(21,25,46,0.15)] hover:border-[#7A93AC] flex flex-col min-h-[320px] justify-between"
              >
                {/* Icon Container */}
                <div className="w-12 h-12 bg-[#15192E] rounded-lg flex items-center justify-center mb-5 transition-all duration-150 ease hover:bg-[#617073] hover:scale-105">
                  <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                
                {/* Content Area */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[#15192E] mb-3 leading-[1.4]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#617073] mb-4 leading-[1.5]">
                    {project.description}
                  </p>
                  
                  {/* Category Tag */}
                  <div className="mb-4">
                    <span className="text-xs font-medium text-[#7A93AC] uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-[#F8F9FA] text-[#617073] text-xs rounded border border-[#E8E9EA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3 mt-auto">
                  {project.liveUrl && (
                    <a 
                      href={project.liveUrl}
                      className="flex-1 bg-[#63D471] text-white text-sm font-medium py-2 px-4 rounded-lg text-center hover:bg-[#5bc463] transition-colors duration-200"
                    >
                      Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a 
                      href={project.githubUrl}
                      className="flex-1 bg-transparent text-[#15192E] border border-[#E8E9EA] text-sm font-medium py-2 px-4 rounded-lg text-center hover:bg-[#F8F9FA] transition-colors duration-200"
                    >
                      Code
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <a 
              href="/projects"
              className="inline-block bg-[#15192E] text-white font-medium py-3 px-8 rounded-lg hover:bg-[#617073] transition-colors duration-200"
            >
              View All Projects
            </a>
          </div>
        </div>
      </section>

      {/* Featured Blog Posts Section */}
      <section className="bg-[#15192e] py-16 px-8">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="flex justify-between items-start mb-12">
            <div>
              <h2 className="text-[2.5rem] font-semibold leading-tight text-white mb-2 tracking-tight">
                Blog recommendations
              </h2>
              <p className="text-xl font-normal text-[#617073] opacity-80">
                Prepared especially for you.
              </p>
            </div>
            <a 
              href="/blog"
              className="bg-transparent border-2 border-[#7a93ac] text-[#7a93ac] px-6 py-3 rounded-[50px] text-sm font-medium inline-flex items-center gap-2 cursor-pointer transition-all duration-300 ease-in-out hover:bg-[#7a93ac] hover:text-white hover:translate-x-1 text-decoration-none"
            >
              See the full blog
              <svg className="w-4 h-4 fill-current transition-transform duration-300 ease-in-out" viewBox="0 0 24 24">
                <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" />
              </svg>
            </a>
          </div>
          
          {/* Blog Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
            {blogPosts.slice(0, 3).map((post, index) => (
              <article 
                key={post.id}
                className="relative bg-gradient-to-br from-[#617073] to-[#7a93ac] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(21,25,46,0.4)] shadow-[0_4px_20px_rgba(21,25,46,0.3)] group flex flex-col"
                style={{ minHeight: '500px', aspectRatio: '4/6' }}
              >
                {/* Image Container */}
                <div className="relative w-full flex-1 overflow-hidden bg-[#617073]">
                  <div className="w-full h-full bg-gradient-to-br from-[#617073] to-[#7a93ac] flex items-center justify-center transition-transform duration-300 ease-in-out group-hover:scale-105">
                    <svg className="w-16 h-16 fill-white" viewBox="0 0 24 24">
                      <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                    </svg>
                  </div>
                  
                  {/* Image Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-2/5 bg-gradient-to-t from-[rgba(21,25,46,0.8)] to-transparent pointer-events-none"></div>
                  
                  {/* Copy URL Button */}
                  <button className="absolute top-4 right-4 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-none rounded-lg px-4 py-2 text-xs font-medium text-[#15192e] cursor-pointer opacity-0 transition-all duration-300 ease-in-out z-10 group-hover:opacity-100 hover:bg-[#63d471] hover:text-white">
                    Copy URL
                  </button>
                </div>
                
                {/* Content Area - At bottom */}
                <div className="p-6 bg-[rgba(21,25,46,0.95)] backdrop-blur-[10px] border-t border-[rgba(122,147,172,0.2)] mt-auto">
                  {/* Meta Information */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-[rgba(122,147,172,0.2)] text-[#7a93ac] px-3 py-1 rounded-[20px] text-xs font-medium border border-[rgba(122,147,172,0.3)]">
                      {post.readTime} min read
                    </span>
                    <span className="bg-[rgba(99,212,113,0.2)] text-[#63d471] px-3 py-1 rounded-[20px] text-xs font-medium border border-[rgba(99,212,113,0.3)]">
                      {post.tags[0]}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-semibold leading-[1.3] text-white mb-3">
                    {post.title}
                  </h3>
                  
                  {/* Date */}
                  <p className="text-sm font-normal text-[#617073] opacity-70">
                    {post.publishedAt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white mb-4 sm:mb-6">
            Let's Work Together
          </h2>
          <p className="text-lg sm:text-xl text-white opacity-80 mb-6 sm:mb-10 leading-relaxed">
            I'm always interested in new opportunities and exciting projects.
            Let's discuss how we can bring your ideas to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Button variant="primary" size="lg" href="/contact">
              Start a Project
            </Button>
            <Button variant="secondary" size="lg" href={personalInfo.resumeUrl}>
              Download Resume
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
