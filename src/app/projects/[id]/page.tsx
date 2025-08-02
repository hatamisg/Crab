import React from 'react';
import { notFound } from 'next/navigation';
import Button from '@/components/ui/Button';
import { projects } from '@/data/mockData';
import { Project } from '@/types';

interface ProjectDetailPageProps {
  params: {
    id: string;
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = projects.find(p => p.id === params.id);

  if (!project) {
    notFound();
  }

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-[#28965a] text-white';
      case 'in-progress':
        return 'bg-[#5da9e9] text-white';
      case 'planned':
        return 'bg-[#15192e] text-[#e5f4e3]';
      default:
        return 'bg-[#15192e] text-[#e5f4e3]';
    }
  };

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'in-progress':
        return '🚧';
      case 'planned':
        return '📋';
      default:
        return '📋';
    }
  };

  return (
    <div className="bg-[#2D3748] min-h-screen">
      {/* Breadcrumbs */}
      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center space-x-2 text-sm text-[#A0ADB8]">
            <a href="/" className="hover:text-[#F6E05E] transition-colors">Home</a>
            <span>›</span>
            <a href="/projects" className="hover:text-[#F6E05E] transition-colors">Projects</a>
            <span>›</span>
            <span className="text-white">{project.title}</span>
          </nav>
        </div>
      </section>

      {/* Project Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Project Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                  {getStatusIcon(project.status)} {project.status.replace('-', ' ')}
                </span>
                <span className="text-[#A0ADB8] text-sm">
                  {project.createdAt.toLocaleDateString()}
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-white mb-6">
                {project.title}
              </h1>
              
              <p className="text-xl text-[#A0ADB8] leading-relaxed mb-8">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-3 mb-8">
                {project.liveUrl && (
                  <Button variant="primary" size="lg" href={project.liveUrl}>
                    🚀 Live Demo
                  </Button>
                )}
                {project.githubUrl && (
                  <Button variant="secondary" size="lg" href={project.githubUrl}>
                    📂 View Code
                  </Button>
                )}
              </div>
              
              <div className="bg-[#4A5568] rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Project Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-[#A0ADB8]">Category:</span>
                    <span className="text-white font-medium">{project.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A0ADB8]">Status:</span>
                    <span className="text-white font-medium capitalize">{project.status.replace('-', ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#A0ADB8]">Created:</span>
                    <span className="text-white font-medium">{project.createdAt.toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Project Visual */}
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-[#4299E1] to-[#38B2AC] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] flex items-center justify-center">
                <span className="text-8xl">🚀</span>
              </div>
              
              {/* Floating Tech Icons */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#F6E05E] rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.1)] flex items-center justify-center animate-float">
                <span className="text-2xl">⚡</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-[#ED8936] rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.1)] flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-xl">🎨</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Description */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold text-white mb-8">About This Project</h2>
          <div className="bg-[#4A5568] rounded-xl p-8">
            <p className="text-lg text-[#A0ADB8] leading-relaxed">
              {project.longDescription || project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Technologies Used */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-white mb-8 text-center">Technologies Used</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {project.technologies.map((tech, index) => (
              <div
                key={tech}
                className="bg-[#4A5568] rounded-xl p-6 text-center hover:bg-[#4299E1] transition-all duration-300 transform hover:scale-105 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {getTechIcon(tech)}
                </div>
                <h3 className="text-white font-medium text-sm">{tech}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-white mb-8 text-center">Project Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((index) => (
              <div
                key={index}
                className="aspect-video bg-gradient-to-br from-[#4299E1] to-[#38B2AC] rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.1)] flex items-center justify-center hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <span className="text-4xl">🖼️</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold text-white mb-8 text-center">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {getProjectFeatures(project).map((feature, index) => (
              <div key={index} className="bg-[#4A5568] rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F6E05E] rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">{feature.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-[#A0ADB8] leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold text-white mb-8 text-center">Related Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects
              .filter(p => p.id !== project.id && p.category === project.category)
              .slice(0, 3)
              .map((relatedProject) => (
                <div key={relatedProject.id} className="bg-[#4A5568] rounded-xl p-6 hover:bg-[#4299E1] transition-all duration-300 group">
                  <div className="aspect-video bg-gradient-to-br from-[#4299E1] to-[#38B2AC] rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-3xl">🚀</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-white">
                    {relatedProject.title}
                  </h3>
                  <p className="text-[#A0ADB8] text-sm mb-4 group-hover:text-white">
                    {relatedProject.description}
                  </p>
                  <Button variant="cta" size="sm" href={`/projects/${relatedProject.id}`}>
                    View Project
                  </Button>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-6">
            Interested in Working Together?
          </h2>
          <p className="text-xl text-[#A0ADB8] mb-10 leading-relaxed">
            I'm always excited to take on new challenges and create amazing digital experiences.
            Let's discuss your next project!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg" href="/contact">
              Start a Project
            </Button>
            <Button variant="secondary" size="lg" href="/projects">
              View All Projects
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

// Helper function to get tech icons
function getTechIcon(tech: string): string {
  const iconMap: { [key: string]: string } = {
    'React': '⚛️',
    'Next.js': '▲',
    'TypeScript': '📘',
    'JavaScript': '🟨',
    'Vue.js': '💚',
    'Node.js': '🟢',
    'Express.js': '🚂',
    'MongoDB': '🍃',
    'PostgreSQL': '🐘',
    'Tailwind CSS': '🎨',
    'CSS': '🎨',
    'HTML': '📄',
    'Python': '🐍',
    'Docker': '🐳',
    'AWS': '☁️',
    'Git': '📚',
    'Stripe': '💳',
    'Prisma': '🔺',
    'Socket.io': '🔌',
    'Material-UI': '🎭',
    'Chart.js': '📊',
    'OpenWeather API': '🌤️',
    'PWA': '📱',
    'Vuetify': '💎',
    'OpenAI API': '🤖',
    'Supabase': '⚡',
    'Vercel AI SDK': '🧠',
    'Framer Motion': '🎬',
    'MDX': '📝',
  };
  
  return iconMap[tech] || '⚙️';
}

// Helper function to get project features
function getProjectFeatures(project: Project) {
  const baseFeatures = [
    {
      icon: '🎨',
      title: 'Modern Design',
      description: 'Clean and intuitive user interface with modern design principles'
    },
    {
      icon: '📱',
      title: 'Responsive Layout',
      description: 'Fully responsive design that works seamlessly across all devices'
    },
    {
      icon: '⚡',
      title: 'High Performance',
      description: 'Optimized for speed and performance with best practices'
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      description: 'Built with security best practices and reliable architecture'
    }
  ];

  // Add project-specific features based on category
  if (project.category === 'E-Commerce' || project.title.includes('E-Commerce')) {
    baseFeatures.push(
      {
        icon: '💳',
        title: 'Payment Integration',
        description: 'Secure payment processing with Stripe integration'
      },
      {
        icon: '🛒',
        title: 'Shopping Cart',
        description: 'Full-featured shopping cart with persistent storage'
      }
    );
  }

  if (project.category === 'Web Application' && project.title.includes('Task')) {
    baseFeatures.push(
      {
        icon: '🔄',
        title: 'Real-time Updates',
        description: 'Live collaboration with real-time synchronization'
      },
      {
        icon: '📊',
        title: 'Analytics Dashboard',
        description: 'Comprehensive analytics and reporting features'
      }
    );
  }

  return baseFeatures.slice(0, 6); // Return max 6 features
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const project = projects.find(p => p.id === params.id);
  
  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.'
    };
  }

  return {
    title: `${project.title} - hatami karsa Portfolio`,
    description: project.description,
    keywords: project.technologies.join(', '),
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'website',
    },
  };
}

// Generate static params for static generation
export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}