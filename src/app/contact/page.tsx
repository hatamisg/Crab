'use client';

import React, { useState } from 'react';
// import Button from '@/components/ui/Button';
import { personalInfo } from '@/data/mockData';
import { ContactForm } from '@/types';

export default function Contact() {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: '',
    budget: '',
    timeline: '',
    projectType: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        budget: '',
        timeline: '',
        projectType: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: '📧',
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      description: 'Send me an email'
    },
    {
      icon: '📱',
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      description: 'Give me a call'
    },
    {
      icon: '📍',
      label: 'Location',
      value: personalInfo.location,
      href: '#',
      description: 'Based in'
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'Connect with me',
      href: personalInfo.socialLinks.linkedin || '#',
      description: 'Professional network'
    }
  ];

  const projectTypes = [
    'Web Development',
    'Mobile App',
    'E-commerce',
    'Portfolio Website',
    'Landing Page',
    'Full-stack Application',
    'API Development',
    'Consulting',
    'Other'
  ];

  const budgetRanges = [
    'Under $1,000',
    '$1,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000+',
    'Let us discuss'
  ];

  const timelineOptions = [
    'ASAP',
    '1-2 weeks',
    '1 month',
    '2-3 months',
    '3+ months',
    'Flexible'
  ];

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold text-[#15192E] mb-4">
            Let&apos;s Work Together
          </h1>
          <p className="text-lg text-[#617073] max-w-2xl mx-auto">
            Have a project in mind? I&apos;d love to hear about it. Let&apos;s create something amazing together.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.href}
                className="bg-white border border-[#E8E9EA] rounded-xl p-6 text-center hover:shadow-[0_8px_24px_rgba(21,25,46,0.15)] hover:-translate-y-1 hover:border-[#7A93AC] transition-all duration-200 group"
                target={method.href?.startsWith('http') ? '_blank' : '_self'}
                rel={method.href?.startsWith('http') ? 'noopener noreferrer' : ''}
              >
                <div className="w-12 h-12 bg-[#15192E] rounded-lg flex items-center justify-center mx-auto mb-5 group-hover:bg-[#617073] group-hover:scale-105 transition-all duration-150">
                  <span className="text-xl text-white">{method.icon}</span>
                </div>
                <h3 className="text-lg font-semibold text-[#15192E] mb-3">{method.label}</h3>
                <p className="text-[#63D471] font-medium mb-2">{method.value}</p>
                <p className="text-sm text-[#617073]">{method.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <div className="bg-white border border-[#E8E9EA] rounded-xl p-8 shadow-[0_2px_8px_rgba(21,25,46,0.08)]">
            <h2 className="text-2xl font-semibold text-[#15192E] mb-6">Send Me a Message</h2>
            
            {submitStatus === 'success' && (
              <div className="bg-[#63D471] bg-opacity-10 border border-[#63D471] rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">✅</span>
                  <div>
                    <h4 className="text-[#63D471] font-semibold">Message Sent Successfully!</h4>
                    <p className="text-[#617073] text-sm">Thank you for reaching out. I&apos;ll get back to you soon.</p>
                  </div>
                </div>
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">❌</span>
                  <div>
                    <h4 className="text-red-500 font-semibold">Error Sending Message</h4>
                    <p className="text-[#617073] text-sm">Please try again or contact me directly via email.</p>
                  </div>
                </div>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#15192E] mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg text-[#15192E] placeholder-[#7A93AC] focus:outline-none focus:border-[#63D471] focus:bg-white transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#15192E] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg text-[#15192E] placeholder-[#7A93AC] focus:outline-none focus:border-[#63D471] focus:bg-white transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[#15192E] mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg text-[#15192E] placeholder-[#7A93AC] focus:outline-none focus:border-[#63D471] focus:bg-white transition-colors"
                  placeholder="What is this about?"
                />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-[#15192E] mb-2">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg text-[#15192E] focus:outline-none focus:border-[#63D471] focus:bg-white transition-colors"
                  >
                    <option value="">Select type</option>
                    {projectTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-[#15192E] mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg text-[#15192E] focus:outline-none focus:border-[#63D471] focus:bg-white transition-colors"
                  >
                    <option value="">Select budget</option>
                    {budgetRanges.map(range => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="timeline" className="block text-sm font-medium text-[#15192E] mb-2">
                    Timeline
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg text-[#15192E] focus:outline-none focus:border-[#63D471] focus:bg-white transition-colors"
                  >
                    <option value="">Select timeline</option>
                    {timelineOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#15192E] mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg text-[#15192E] placeholder-[#7A93AC] focus:outline-none focus:border-[#63D471] focus:bg-white transition-colors resize-vertical"
                  placeholder="Tell me about your project, goals, and any specific requirements..."
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-[#63D471] text-white font-semibold rounded-lg hover:bg-[#4ade80] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Sending Message...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Resume Download */}
            <div className="bg-white border border-[#E8E9EA] rounded-xl p-8 shadow-[0_2px_8px_rgba(21,25,46,0.08)]">
              <div className="w-12 h-12 bg-[#15192E] rounded-lg flex items-center justify-center mb-5">
                <span className="text-xl text-white">📄</span>
              </div>
              <h3 className="text-xl font-semibold text-[#15192E] mb-3">Download My Resume</h3>
              <p className="text-[#617073] mb-6">
                Get a comprehensive overview of my experience, skills, and achievements.
              </p>
              <button className="w-full px-6 py-3 bg-[#63D471] text-white font-semibold rounded-lg hover:bg-[#4ade80] transition-colors">
                Download Resume (PDF)
              </button>
            </div>
            
            {/* Social Links */}
            <div className="bg-white border border-[#E8E9EA] rounded-xl p-8 shadow-[0_2px_8px_rgba(21,25,46,0.08)]">
              <div className="w-12 h-12 bg-[#15192E] rounded-lg flex items-center justify-center mb-5">
                <span className="text-xl text-white">🌐</span>
              </div>
              <h3 className="text-xl font-semibold text-[#15192E] mb-3">Connect With Me</h3>
              <p className="text-[#617073] mb-6">
                Follow my work and connect on social platforms.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg hover:bg-[#63D471] hover:text-white transition-colors group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform">🐙</span>
                  <span className="font-medium text-sm">GitHub</span>
                </a>
                <a
                  href={personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg hover:bg-[#63D471] hover:text-white transition-colors group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform">💼</span>
                  <span className="font-medium text-sm">LinkedIn</span>
                </a>
                <a
                  href={personalInfo.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg hover:bg-[#63D471] hover:text-white transition-colors group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform">🐦</span>
                  <span className="font-medium text-sm">Twitter</span>
                </a>
                <a
                  href={personalInfo.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-[#F8F9FA] border border-[#E8E9EA] rounded-lg hover:bg-[#63D471] hover:text-white transition-colors group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform">📸</span>
                  <span className="font-medium text-sm">Instagram</span>
                </a>
              </div>
            </div>
            
            {/* Availability */}
            <div className="bg-white border border-[#E8E9EA] rounded-xl p-8 shadow-[0_2px_8px_rgba(21,25,46,0.08)]">
              <div className="w-12 h-12 bg-[#15192E] rounded-lg flex items-center justify-center mb-5">
                <span className="text-xl text-white">⏰</span>
              </div>
              <h3 className="text-xl font-semibold text-[#15192E] mb-3">Current Availability</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-[#63D471] rounded-full animate-pulse"></div>
                <span className="text-[#63D471] font-semibold">Available for new projects</span>
              </div>
              <p className="text-[#617073] mb-4">
                I&apos;m currently accepting new projects and collaborations. Let&apos;s discuss your ideas!
              </p>
              <div className="space-y-2 text-sm text-[#617073]">
                <div className="flex justify-between">
                  <span>Response time:</span>
                  <span className="text-[#63D471] font-medium">Within 24 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Project start:</span>
                  <span className="text-[#63D471] font-medium">1-2 weeks</span>
                </div>
                <div className="flex justify-between">
                  <span>Time zone:</span>
                  <span className="text-[#63D471] font-medium">UTC+7 (Jakarta)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-semibold text-[#15192E] text-center mb-12">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E8E9EA] rounded-xl p-6 shadow-[0_2px_8px_rgba(21,25,46,0.08)]">
              <h3 className="text-lg font-semibold text-[#15192E] mb-3">What is your typical project timeline?</h3>
              <p className="text-[#617073]">
                Project timelines vary based on complexity, but most websites take 2-6 weeks from start to finish.
              </p>
            </div>
            <div className="bg-white border border-[#E8E9EA] rounded-xl p-6 shadow-[0_2px_8px_rgba(21,25,46,0.08)]">
              <h3 className="text-lg font-semibold text-[#15192E] mb-3">Do you work with international clients?</h3>
              <p className="text-[#617073]">
                Absolutely! I work with clients worldwide and am comfortable with different time zones.
              </p>
            </div>
            <div className="bg-white border border-[#E8E9EA] rounded-xl p-6 shadow-[0_2px_8px_rgba(21,25,46,0.08)]">
              <h3 className="text-lg font-semibold text-[#15192E] mb-3">What technologies do you specialize in?</h3>
              <p className="text-[#617073]">
                I specialize in React, Next.js, TypeScript, Node.js, and modern web development technologies.
              </p>
            </div>
            <div className="bg-white border border-[#E8E9EA] rounded-xl p-6 shadow-[0_2px_8px_rgba(21,25,46,0.08)]">
              <h3 className="text-lg font-semibold text-[#15192E] mb-3">Do you provide ongoing support?</h3>
              <p className="text-[#617073]">
                Yes, I offer maintenance packages and ongoing support for all projects I develop.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}