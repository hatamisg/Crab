import { Project, Skill, BlogPost, PersonalInfo, Experience, Education } from '@/types';

// Personal Information
export const personalInfo: PersonalInfo = {
  name: 'hatami karsa',
  title: 'Full-Stack Developer',
  bio: 'Passionate full-stack developer with 5+ years of experience building scalable web applications. I love creating innovative solutions and sharing knowledge through code.',
  email: 'alex@example.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  resumeUrl: '/resume.pdf',
  socialLinks: {
    github: 'https://github.com/alexjohnson',
    linkedin: 'https://linkedin.com/in/alexjohnson',
    twitter: 'https://twitter.com/alexjohnson',
    instagram: 'https://instagram.com/alexjohnson',
  },
};

// Projects Data
export const projects: Project[] = [
  {
    id: '6',
    title: 'Smart Home IoT Dashboard',
    description: 'A comprehensive IoT dashboard for monitoring and controlling smart home devices.',
    longDescription: 'An advanced IoT dashboard that enables users to monitor and control various smart home devices. Features real-time device status updates, automation rules, energy consumption analytics, and mobile-responsive design.',
    technologies: ['React', 'Node.js', 'MQTT', 'WebSocket', 'Chart.js', 'Material-UI'],
    category: 'IoT',
    images: ['/projects/smarthome-1.jpg'],
    liveUrl: 'https://smart-home-demo.vercel.app',
    githubUrl: 'https://github.com/alexjohnson/smart-home-dashboard',
    featured: true,
    createdAt: new Date('2024-03-15'),
    status: 'completed',
  },
  {
    id: '7',
    title: 'Social Media Analytics Platform',
    description: 'A powerful analytics platform for tracking social media performance across multiple platforms.',
    longDescription: 'A comprehensive social media analytics platform that aggregates data from multiple social networks. Provides detailed insights, sentiment analysis, engagement metrics, and customizable reporting features.',
    technologies: ['Vue.js', 'Python', 'FastAPI', 'Redis', 'PostgreSQL', 'D3.js'],
    category: 'Analytics',
    images: ['/projects/social-analytics-1.jpg'],
    liveUrl: 'https://social-analytics-demo.vercel.app',
    githubUrl: 'https://github.com/alexjohnson/social-analytics',
    featured: true,
    createdAt: new Date('2024-02-20'),
    status: 'completed',
  },
  {
    id: '8',
    title: 'AI Image Generator',
    description: 'A creative AI-powered image generation platform using stable diffusion.',
    longDescription: 'An innovative platform that leverages stable diffusion models to generate unique images from text descriptions. Features include style transfer, image editing, batch processing, and gallery management.',
    technologies: ['Next.js', 'Python', 'PyTorch', 'AWS Lambda', 'MongoDB', 'Tailwind CSS'],
    category: 'AI/ML',
    images: ['/projects/ai-image-1.jpg'],
    liveUrl: 'https://ai-image-gen-demo.vercel.app',
    githubUrl: 'https://github.com/alexjohnson/ai-image-generator',
    featured: true,
    createdAt: new Date('2024-03-01'),
    status: 'completed',
  },
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce platform built with Next.js and Stripe integration.',
    longDescription: 'A comprehensive e-commerce solution featuring user authentication, product management, shopping cart functionality, payment processing with Stripe, order tracking, and admin dashboard. Built with modern technologies for optimal performance and user experience.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe', 'PostgreSQL', 'Prisma'],
    category: 'Web Application',
    images: ['/projects/ecommerce-1.jpg', '/projects/ecommerce-2.jpg', '/projects/ecommerce-3.jpg'],
    liveUrl: 'https://ecommerce-demo.vercel.app',
    githubUrl: 'https://github.com/alexjohnson/ecommerce-platform',
    featured: true,
    createdAt: new Date('2024-01-15'),
    status: 'completed',
  },
  {
    id: '2',
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates.',
    longDescription: 'A feature-rich task management application that enables teams to collaborate effectively. Includes real-time updates, drag-and-drop functionality, file attachments, comments, notifications, and detailed analytics. Perfect for agile teams and project management.',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express', 'Material-UI'],
    category: 'Web Application',
    images: ['/projects/taskapp-1.jpg', '/projects/taskapp-2.jpg'],
    liveUrl: 'https://taskapp-demo.herokuapp.com',
    githubUrl: 'https://github.com/alexjohnson/task-management',
    featured: true,
    createdAt: new Date('2023-11-20'),
    status: 'completed',
  },
  {
    id: '3',
    title: 'Weather Dashboard',
    description: 'A responsive weather dashboard with location-based forecasts.',
    longDescription: 'An intuitive weather dashboard that provides detailed weather information including current conditions, 7-day forecasts, hourly predictions, and weather maps. Features geolocation support, favorite locations, and beautiful data visualizations.',
    technologies: ['Vue.js', 'Chart.js', 'OpenWeather API', 'Vuetify', 'PWA'],
    category: 'Web Application',
    images: ['/projects/weather-1.jpg', '/projects/weather-2.jpg'],
    liveUrl: 'https://weather-dashboard-vue.netlify.app',
    githubUrl: 'https://github.com/alexjohnson/weather-dashboard',
    featured: false,
    createdAt: new Date('2023-09-10'),
    status: 'completed',
  },
  {
    id: '4',
    title: 'AI Chat Application',
    description: 'An AI-powered chat application with natural language processing.',
    longDescription: 'A sophisticated chat application powered by AI that can understand and respond to natural language queries. Features include conversation history, multiple AI models, file uploads, code syntax highlighting, and export functionality.',
    technologies: ['Next.js', 'OpenAI API', 'Supabase', 'Tailwind CSS', 'Vercel AI SDK'],
    category: 'AI/ML',
    images: ['/projects/aichat-1.jpg'],
    githubUrl: 'https://github.com/alexjohnson/ai-chat-app',
    featured: false,
    createdAt: new Date('2024-03-05'),
    status: 'in-progress',
  },
  {
    id: '5',
    title: 'Portfolio Website',
    description: 'A modern portfolio website built with Next.js and Tailwind CSS.',
    longDescription: 'A responsive and modern portfolio website showcasing projects, skills, and blog posts. Features include dark mode, smooth animations, contact form, blog functionality, and admin dashboard for content management.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'MDX'],
    category: 'Portfolio',
    images: ['/projects/portfolio-1.jpg', '/projects/portfolio-2.jpg'],
    liveUrl: 'https://alexjohnson.dev',
    githubUrl: 'https://github.com/alexjohnson/portfolio',
    featured: false,
    createdAt: new Date('2024-02-01'),
    status: 'completed',
  },
  {
    id: '9',
    title: 'Learning Management System',
    description: 'A comprehensive learning management system for online education.',
    longDescription: 'A full-featured learning management system that enables educators to create courses, manage students, track progress, and deliver interactive content. Features include video streaming, quizzes, assignments, and real-time collaboration tools.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Stripe'],
    category: 'Web Application',
    images: ['/projects/lms-1.jpg'],
    liveUrl: 'https://lms-demo.vercel.app',
    githubUrl: 'https://github.com/alexjohnson/learning-management-system',
    featured: false,
    createdAt: new Date('2024-01-05'),
    status: 'completed',
  },
];

// Skills Data
export const skills: Skill[] = [
  // Frontend Skills
  {
    id: '1',
    name: 'React',
    category: 'frontend',
    proficiency: 5,
    icon: '⚛️',
    projects: ['1', '2'],
  },
  {
    id: '2',
    name: 'Next.js',
    category: 'frontend',
    proficiency: 5,
    icon: '▲',
    projects: ['1', '4', '5'],
  },
  {
    id: '3',
    name: 'TypeScript',
    category: 'frontend',
    proficiency: 4,
    icon: '📘',
    projects: ['1', '4', '5'],
  },
  {
    id: '4',
    name: 'Vue.js',
    category: 'frontend',
    proficiency: 4,
    icon: '💚',
    projects: ['3'],
  },
  {
    id: '5',
    name: 'Tailwind CSS',
    category: 'frontend',
    proficiency: 5,
    icon: '🎨',
    projects: ['1', '4', '5'],
  },
  
  // Backend Skills
  {
    id: '6',
    name: 'Node.js',
    category: 'backend',
    proficiency: 4,
    icon: '🟢',
    projects: ['2'],
  },
  {
    id: '7',
    name: 'Express.js',
    category: 'backend',
    proficiency: 4,
    icon: '🚂',
    projects: ['2'],
  },
  {
    id: '8',
    name: 'PostgreSQL',
    category: 'backend',
    proficiency: 4,
    icon: '🐘',
    projects: ['1'],
  },
  {
    id: '9',
    name: 'MongoDB',
    category: 'backend',
    proficiency: 4,
    icon: '🍃',
    projects: ['2'],
  },
  {
    id: '10',
    name: 'Prisma',
    category: 'backend',
    proficiency: 3,
    icon: '🔺',
    projects: ['1'],
  },
  
  // Tools
  {
    id: '11',
    name: 'Git',
    category: 'tools',
    proficiency: 5,
    icon: '📚',
    projects: ['1', '2', '3', '4', '5'],
  },
  {
    id: '12',
    name: 'Docker',
    category: 'tools',
    proficiency: 3,
    icon: '🐳',
    projects: ['1', '2'],
  },
  {
    id: '13',
    name: 'AWS',
    category: 'tools',
    proficiency: 3,
    icon: '☁️',
    projects: ['1'],
  },
  {
    id: '14',
    name: 'Vercel',
    category: 'tools',
    proficiency: 4,
    icon: '▲',
    projects: ['1', '4', '5'],
  },
  
  // Soft Skills
  {
    id: '15',
    name: 'Problem Solving',
    category: 'soft-skills',
    proficiency: 5,
    icon: '🧩',
    projects: ['1', '2', '3', '4', '5'],
  },
  {
    id: '16',
    name: 'Team Collaboration',
    category: 'soft-skills',
    proficiency: 4,
    icon: '🤝',
    projects: ['1', '2'],
  },
  {
    id: '17',
    name: 'Communication',
    category: 'soft-skills',
    proficiency: 4,
    icon: '💬',
    projects: ['1', '2', '3', '4', '5'],
  },
];

// Blog Posts Data
export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable React Applications with Next.js',
    excerpt: 'Learn how to build performant and scalable React applications using Next.js framework with best practices and optimization techniques.',
    content: `# Building Scalable React Applications with Next.js

Next.js has revolutionized the way we build React applications by providing a powerful framework that handles many complex tasks out of the box...

## Key Benefits of Next.js

1. **Server-Side Rendering (SSR)**
2. **Static Site Generation (SSG)**
3. **API Routes**
4. **Automatic Code Splitting**
5. **Built-in CSS Support**

## Getting Started

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

This will create a new Next.js application with all the necessary configurations...`,
    author: 'hatami karsa',
    publishedAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
    tags: ['React', 'Next.js', 'JavaScript', 'Web Development'],
    featured: true,
    readTime: 8,
    slug: 'building-scalable-react-applications-nextjs',
    thumbnail: '/blog/nextjs-react.jpg',
  },
  {
    id: '2',
    title: 'Mastering TypeScript for Better Code Quality',
    excerpt: 'Discover how TypeScript can improve your code quality, catch errors early, and enhance developer experience in modern web development.',
    content: `# Mastering TypeScript for Better Code Quality

TypeScript has become an essential tool for modern web development, offering static type checking that helps catch errors before they reach production...

## Why TypeScript?

- **Type Safety**: Catch errors at compile time
- **Better IDE Support**: Enhanced autocomplete and refactoring
- **Improved Documentation**: Types serve as documentation
- **Easier Refactoring**: Confident code changes

## Basic Types

\`\`\`typescript
// Basic types
let name: string = "Alex";
let age: number = 30;
let isActive: boolean = true;

// Arrays
let numbers: number[] = [1, 2, 3];
let names: Array<string> = ["Alice", "Bob"];
\`\`\``,
    author: 'hatami karsa',
    publishedAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    tags: ['TypeScript', 'JavaScript', 'Programming', 'Best Practices'],
    featured: true,
    readTime: 6,
    slug: 'mastering-typescript-better-code-quality',
    thumbnail: '/blog/typescript-code.jpg',
  },
  {
    id: '3',
    title: 'CSS Grid vs Flexbox: When to Use Which',
    excerpt: 'A comprehensive guide to understanding the differences between CSS Grid and Flexbox, and when to use each layout method.',
    content: `# CSS Grid vs Flexbox: When to Use Which

Both CSS Grid and Flexbox are powerful layout systems, but they serve different purposes and excel in different scenarios...

## Flexbox: One-Dimensional Layout

Flexbox is designed for one-dimensional layouts - either a row or a column.

\`\`\`css
.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

## CSS Grid: Two-Dimensional Layout

CSS Grid is designed for two-dimensional layouts - both rows and columns.

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
\`\`\``,
    author: 'hatami karsa',
    publishedAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    tags: ['CSS', 'Layout', 'Web Design', 'Frontend'],
    featured: false,
    readTime: 5,
    slug: 'css-grid-vs-flexbox-when-to-use',
    thumbnail: '/blog/css-grid-flexbox.jpg',
  },
  {
    id: '4',
    title: 'Modern State Management with Zustand',
    excerpt: 'Explore Zustand, a lightweight and powerful state management solution for React applications that simplifies complex state logic.',
    content: `# Modern State Management with Zustand

Zustand is a small, fast, and scalable state management solution for React applications. Unlike Redux, it requires minimal boilerplate and provides a more intuitive API...

## Why Choose Zustand?

- **Minimal Boilerplate**: Less code, more productivity
- **TypeScript Support**: First-class TypeScript integration
- **DevTools**: Built-in Redux DevTools support
- **Flexible**: Works with any React pattern
- **Small Bundle**: Only 2.5kb gzipped

## Basic Usage

\`\`\`typescript
import { create } from 'zustand'

interface BearState {
  bears: number
  increase: (by: number) => void
}

const useBearStore = create<BearState>()((set) => ({
  bears: 0,
  increase: (by) => set((state) => ({ bears: state.bears + by })),
}))
\`\`\`

This creates a store that can be used across your React components with minimal setup...`,
    author: 'hatami karsa',
    publishedAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    tags: ['React', 'State Management', 'Zustand', 'JavaScript'],
    featured: true,
    readTime: 7,
    slug: 'modern-state-management-zustand',
    thumbnail: '/blog/zustand-state.jpg',
  },
];

// Experience Data
export const experiences: Experience[] = [
  {
    id: '1',
    company: 'TechCorp Inc.',
    position: 'Senior Full-Stack Developer',
    startDate: new Date('2022-03-01'),
    endDate: undefined,
    description: 'Leading development of scalable web applications using React, Next.js, and Node.js. Mentoring junior developers and implementing best practices for code quality and performance.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
    current: true,
  },
  {
    id: '2',
    company: 'StartupXYZ',
    position: 'Full-Stack Developer',
    startDate: new Date('2020-06-01'),
    endDate: new Date('2022-02-28'),
    description: 'Developed and maintained multiple web applications from concept to deployment. Worked closely with design and product teams to deliver user-centric solutions.',
    technologies: ['React', 'Vue.js', 'Express.js', 'MongoDB', 'Docker'],
    current: false,
  },
  {
    id: '3',
    company: 'WebDev Agency',
    position: 'Frontend Developer',
    startDate: new Date('2019-01-01'),
    endDate: new Date('2020-05-31'),
    description: 'Created responsive and interactive user interfaces for various client projects. Collaborated with designers to implement pixel-perfect designs and ensure cross-browser compatibility.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Sass'],
    current: false,
  },
];

// Education Data
export const education: Education[] = [
  {
    id: '1',
    institution: 'University of California, Berkeley',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    startDate: new Date('2015-09-01'),
    endDate: new Date('2019-05-31'),
    gpa: '3.8',
    description: 'Focused on software engineering, algorithms, and data structures. Participated in hackathons and coding competitions.',
  },
  {
    id: '2',
    institution: 'FreeCodeCamp',
    degree: 'Full Stack Web Development',
    field: 'Web Development',
    startDate: new Date('2018-06-01'),
    endDate: new Date('2018-12-31'),
    description: 'Completed comprehensive curriculum covering HTML, CSS, JavaScript, React, Node.js, and database management.',
  },
];