'use client';

import { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { Project, Skill, BlogPost, ContactForm } from '@/types';

interface FormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  title: string;
  type: 'project' | 'skill' | 'blog' | 'contact';
  initialData?: any;
}

export function FormModal({ isOpen, onClose, onSubmit, title, type, initialData }: FormModalProps) {
  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      // Reset form for new items
      switch (type) {
        case 'project':
          setFormData({
            title: '',
            description: '',
            longDescription: '',
            technologies: [],
            category: '',
            images: [],
            liveUrl: '',
            githubUrl: '',
            featured: false,
            status: 'completed'
          });
          break;
        case 'skill':
          setFormData({
            name: '',
            icon: '⚙️',
            category: 'frontend',
            proficiency: 1,
            projects: []
          });
          break;
        case 'blog':
          setFormData({
            title: '',
            excerpt: '',
            content: '',
            author: 'hatami karsa',
            tags: [],
            featured: false,
            readTime: 5,
            slug: '',
            thumbnail: ''
          });
          break;
        case 'contact':
          setFormData({
            name: '',
            email: '',
            subject: '',
            message: '',
            status: 'unread'
          });
          break;
      }
    }
  }, [initialData, type, isOpen]);

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev: Record<string, string>) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    switch (type) {
      case 'project':
        if (!formData.title?.trim()) newErrors.title = 'Title is required';
        if (!formData.description?.trim()) newErrors.description = 'Description is required';
        if (!formData.category?.trim()) newErrors.category = 'Category is required';
        break;
      case 'skill':
        if (!formData.name?.trim()) newErrors.name = 'Name is required';
        if (!formData.category?.trim()) newErrors.category = 'Category is required';
        break;
      case 'blog':
        if (!formData.title?.trim()) newErrors.title = 'Title is required';
        if (!formData.excerpt?.trim()) newErrors.excerpt = 'Excerpt is required';
        if (!formData.content?.trim()) newErrors.content = 'Content is required';
        if (!formData.slug?.trim()) newErrors.slug = 'Slug is required';
        break;
      case 'contact':
        if (!formData.name?.trim()) newErrors.name = 'Name is required';
        if (!formData.email?.trim()) newErrors.email = 'Email is required';
        if (!formData.message?.trim()) newErrors.message = 'Message is required';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Process arrays and special fields
      const processedData = { ...formData };
      
      if (type === 'project') {
        if (typeof processedData.technologies === 'string') {
          processedData.technologies = processedData.technologies.split(',').map((t: string) => t.trim());
        }
        if (typeof processedData.images === 'string') {
          processedData.images = processedData.images.split(',').map((t: string) => t.trim()).filter(Boolean);
        }
      }
      
      if (type === 'skill') {
        if (typeof processedData.projects === 'string') {
          processedData.projects = processedData.projects.split(',').map((t: string) => t.trim()).filter(Boolean);
        }
      }
      
      if (type === 'blog') {
        if (typeof processedData.tags === 'string') {
          processedData.tags = processedData.tags.split(',').map((t: string) => t.trim());
        }
        if (!processedData.slug) {
          processedData.slug = processedData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        }
        processedData.publishedAt = new Date();
        processedData.updatedAt = new Date();
      }

      await onSubmit(processedData);
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderProjectForm = () => (
    <>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
        <input
          type="text"
          value={formData.title || ''}
          onChange={(e) => handleInputChange('title', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
        <textarea
          value={formData.description || ''}
          onChange={(e) => handleInputChange('description', e.target.value)}
          rows={3}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.description ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Long Description</label>
        <textarea
          value={formData.longDescription || ''}
          onChange={(e) => handleInputChange('longDescription', e.target.value)}
          rows={5}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Technologies (comma-separated)</label>
        <input
          type="text"
          value={Array.isArray(formData.technologies) ? formData.technologies.join(', ') : formData.technologies || ''}
          onChange={(e) => handleInputChange('technologies', e.target.value)}
          placeholder="React, TypeScript, Node.js"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
        <select
          value={formData.category || ''}
          onChange={(e) => handleInputChange('category', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.category ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">Select Category</option>
          <option value="web">Web Development</option>
          <option value="mobile">Mobile Development</option>
          <option value="desktop">Desktop Application</option>
          <option value="ai">AI/Machine Learning</option>
          <option value="other">Other</option>
        </select>
        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Images (comma-separated URLs)</label>
        <input
          type="text"
          value={Array.isArray(formData.images) ? formData.images.join(', ') : formData.images || ''}
          onChange={(e) => handleInputChange('images', e.target.value)}
          placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Live URL</label>
        <input
          type="url"
          value={formData.liveUrl || ''}
          onChange={(e) => handleInputChange('liveUrl', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">GitHub URL</label>
        <input
          type="url"
          value={formData.githubUrl || ''}
          onChange={(e) => handleInputChange('githubUrl', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
        <select
          value={formData.status || 'completed'}
          onChange={(e) => handleInputChange('status', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="completed">Completed</option>
          <option value="in-progress">In Progress</option>
          <option value="planned">Planned</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.featured || false}
            onChange={(e) => handleInputChange('featured', e.target.checked)}
            className="mr-2"
          />
          <span className="text-sm font-medium text-gray-700">Featured Project</span>
        </label>
      </div>
    </>
  );

  const renderSkillForm = () => (
    <>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
        <input
          type="text"
          value={formData.name || ''}
          onChange={(e) => handleInputChange('name', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Icon (emoji or class name)</label>
        <input
          type="text"
          value={formData.icon || ''}
          onChange={(e) => handleInputChange('icon', e.target.value)}
          placeholder="⚛️ or fab fa-react"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
        <select
          value={formData.category || ''}
          onChange={(e) => handleInputChange('category', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.category ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">Select Category</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
          <option value="tools">Tools</option>
          <option value="soft-skills">Soft Skills</option>
        </select>
        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Proficiency (1-5)</label>
        <select
          value={formData.proficiency || 1}
          onChange={(e) => handleInputChange('proficiency', parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value={1}>1 - Beginner</option>
          <option value={2}>2 - Basic</option>
          <option value={3}>3 - Intermediate</option>
          <option value={4}>4 - Advanced</option>
          <option value={5}>5 - Expert</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Projects (comma-separated)</label>
        <textarea
          value={formData.projects || ''}
          onChange={(e) => handleInputChange('projects', e.target.value)}
          rows={3}
          placeholder="Project 1, Project 2, Project 3"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </>
  );

  const renderBlogForm = () => (
    <>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
        <input
          type="text"
          value={formData.title || ''}
          onChange={(e) => handleInputChange('title', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Slug *</label>
        <input
          type="text"
          value={formData.slug || ''}
          onChange={(e) => handleInputChange('slug', e.target.value)}
          placeholder="auto-generated from title if empty"
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.slug ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.slug && <p className="text-red-500 text-sm mt-1">{errors.slug}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt *</label>
        <textarea
          value={formData.excerpt || ''}
          onChange={(e) => handleInputChange('excerpt', e.target.value)}
          rows={3}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.excerpt ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.excerpt && <p className="text-red-500 text-sm mt-1">{errors.excerpt}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Content *</label>
        <textarea
          value={formData.content || ''}
          onChange={(e) => handleInputChange('content', e.target.value)}
          rows={10}
          placeholder="Markdown content..."
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.content ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Thumbnail URL</label>
        <input
          type="url"
          value={formData.thumbnail || ''}
          onChange={(e) => handleInputChange('thumbnail', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma-separated)</label>
        <input
          type="text"
          value={Array.isArray(formData.tags) ? formData.tags.join(', ') : formData.tags || ''}
          onChange={(e) => handleInputChange('tags', e.target.value)}
          placeholder="React, TypeScript, Tutorial"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Read Time (minutes)</label>
        <input
          type="number"
          value={formData.readTime || 5}
          onChange={(e) => handleInputChange('readTime', parseInt(e.target.value) || 5)}
          min="1"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.featured || false}
            onChange={(e) => handleInputChange('featured', e.target.checked)}
            className="mr-2"
          />
          <span className="text-sm font-medium text-gray-700">Featured Post</span>
        </label>
      </div>
    </>
  );

  const renderContactForm = () => (
    <>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
        <input
          type="text"
          value={formData.name || ''}
          onChange={(e) => handleInputChange('name', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
          readOnly
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
        <input
          type="email"
          value={formData.email || ''}
          onChange={(e) => handleInputChange('email', e.target.value)}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
          readOnly
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
        <input
          type="text"
          value={formData.subject || ''}
          onChange={(e) => handleInputChange('subject', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          readOnly
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
        <textarea
          value={formData.message || ''}
          onChange={(e) => handleInputChange('message', e.target.value)}
          rows={6}
          className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.message ? 'border-red-500' : 'border-gray-300'
          }`}
          readOnly
        />
        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
        <select
          value={formData.status || 'unread'}
          onChange={(e) => handleInputChange('status', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="unread">Unread</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {formData.createdAt && (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Received At</label>
          <input
            type="text"
            value={new Date(formData.createdAt).toLocaleString()}
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
            readOnly
          />
        </div>
      )}
    </>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {type === 'project' && renderProjectForm()}
        {type === 'skill' && renderSkillForm()}
        {type === 'blog' && renderBlogForm()}
        {type === 'contact' && renderContactForm()}
        
        <div className="flex justify-end space-x-3 pt-4 border-t">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : initialData ? 'Update' : 'Create'}
          </button>
        </div>
      </form>
    </Modal>
  );
}