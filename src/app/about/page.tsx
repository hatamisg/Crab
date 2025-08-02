import React from 'react';
import Button from '@/components/ui/Button';
import { personalInfo, skills, experiences, education } from '@/data/mockData';

export default function About() {
  const skillCategories = {
    frontend: skills.filter(skill => skill.category === 'frontend'),
    backend: skills.filter(skill => skill.category === 'backend'),
    tools: skills.filter(skill => skill.category === 'tools'),
    'soft-skills': skills.filter(skill => skill.category === 'soft-skills')
  };

  const getProficiencyWidth = (level: number) => {
    return `${(level / 5) * 100}%`;
  };

  const getProficiencyColor = (level: number) => {
    if (level >= 4) return 'bg-[#28965a]';
    if (level >= 3) return 'bg-[#5da9e9]';
    if (level >= 2) return 'bg-[#5da9e9]';
    return 'bg-[#e5f4e3]';
  };

  return (
    <div className="bg-[#15192e] min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white mb-6">
            About Me
          </h1>
          <p className="text-xl text-[#e5f4e3] leading-relaxed">
            Get to know more about my journey, skills, and passion for{' '}
            <span className="text-[#e5f4e3] font-semibold">creating amazing digital experiences</span>
          </p>
        </div>
      </section>

      {/* Personal Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Story Content */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-6">
                My Story
              </h2>
              <div className="space-y-6 text-lg text-[#A0ADB8] leading-relaxed">
                <p>
                  Hi! I'm <span className="text-[#F6E05E] font-semibold">{personalInfo.name}</span>, 
                  a passionate {personalInfo.title} based in {personalInfo.location}. 
                  My journey in web development started over {new Date().getFullYear() - 2018} years ago, 
                  and I've been fascinated by the endless possibilities of creating digital solutions ever since.
                </p>
                <p>
                  I specialize in building modern, responsive web applications using cutting-edge technologies. 
                  My approach combines technical expertise with creative problem-solving to deliver 
                  exceptional user experiences that make a real impact.
                </p>
                <p>
                  When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, 
                  or sharing my knowledge through blog posts and community involvement. I believe in continuous learning 
                  and staying up-to-date with the latest industry trends.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="primary" size="lg" href="/contact">
                  Let's Connect
                </Button>
              </div>
            </div>
            
            {/* Visual Element */}
            <div className="relative">
              <div className="w-full max-w-md mx-auto">
                {/* Profile Image Placeholder */}
                <div className="aspect-square bg-gradient-to-br from-[#4299E1] to-[#38B2AC] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] flex items-center justify-center mb-6">
                  <span className="text-8xl">👨‍💻</span>
                </div>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#4A5568] rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-[#F6E05E] mb-1">{new Date().getFullYear() - 2018}+</div>
                    <div className="text-sm text-[#A0ADB8]">Years Experience</div>
                  </div>
                  <div className="bg-[#4A5568] rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-[#F6E05E] mb-1">50+</div>
                    <div className="text-sm text-[#A0ADB8]">Projects Completed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-4">
              Skills & Expertise
            </h2>
            <p className="text-xl text-[#A0ADB8] max-w-3xl mx-auto">
              Here's an overview of my technical skills and proficiency levels
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(skillCategories).map(([category, categorySkills]) => (
              <div key={category} className="bg-[#15192e] rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-6 capitalize">
                  {category.replace('-', ' ')}
                </h3>
                <div className="space-y-4">
                  {categorySkills.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[#A0ADB8] font-medium">{skill.name}</span>
                        <span className="text-sm text-[#F6E05E]">{skill.proficiency}/5</span>
                      </div>
                      <div className="w-full bg-[#2D3748] rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${getProficiencyColor(skill.proficiency)}`}
                          style={{ width: getProficiencyWidth(skill.proficiency) }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="secondary" size="lg" href="/skills">
              View Detailed Skills
            </Button>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-4">
              Professional Experience
            </h2>
            <p className="text-xl text-[#A0ADB8]">
              My career journey and key milestones
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#4A5568]"></div>
            
            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative flex items-start">
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-[#F6E05E] rounded-full border-4 border-[#15192e]"></div>
                  
                  {/* Content */}
                  <div className="ml-16 bg-[#4A5568] rounded-xl p-6 w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="text-xl font-semibold text-white">{exp.position}</h3>
                      <span className="text-sm text-[#F6E05E] font-medium">
                        {exp.startDate.getFullYear()} - {exp.endDate ? exp.endDate.getFullYear() : 'Present'}
                      </span>
                    </div>
                    <h4 className="text-lg text-[#5da9e9] mb-3">{exp.company}</h4>
                    <p className="text-[#A0ADB8] mb-4 leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-[rgba(246,224,94,0.1)] text-[#F6E05E] text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-4">
              Education
            </h2>
            <p className="text-xl text-[#A0ADB8]">
              My academic background and certifications
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div key={edu.id} className="bg-[#4A5568] rounded-xl p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-white">{edu.degree}</h3>
                  <span className="text-sm text-[#F6E05E] font-medium">{edu.endDate.getFullYear()}</span>
                </div>
                <h4 className="text-lg text-[#4299E1] mb-3">{edu.institution}</h4>
                <p className="text-[#A0ADB8] leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-[#A0ADB8] mb-10 leading-relaxed">
            I'm always open to discussing new opportunities and exciting projects.
            Let's create something amazing together!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" href="/contact">
              Get In Touch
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