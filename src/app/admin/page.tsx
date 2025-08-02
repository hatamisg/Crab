'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import { FormModal } from '@/components/admin/FormModal';
import { useProjects, useSkills, useBlogPosts, useContacts } from '@/hooks/useApi';
import { Project, Skill, BlogPost, ContactForm } from '@/types';

export default function AdminDashboard() {
  const searchParams = useSearchParams();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'skills' | 'blog' | 'contacts'>('overview');
  const [showLoginError, setShowLoginError] = useState(false);
  
  // API hooks
  const { data: projects, loading: projectsLoading, create: createProject, update: updateProject, remove: removeProject } = useProjects();
  const { data: skills, loading: skillsLoading, create: createSkill, update: updateSkill, remove: removeSkill } = useSkills();
  const { data: blogPosts, loading: blogLoading, create: createBlogPost, update: updateBlogPost, remove: removeBlogPost } = useBlogPosts();
  const { data: contacts, loading: contactsLoading, update: updateContact, remove: removeContact } = useContacts();
  
  // Modal states
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: 'project' | 'skill' | 'blog' | 'contact' | null;
    data?: any;
  }>({ isOpen: false, type: null });

  // Simple authentication check
  useEffect(() => {
    const authStatus = localStorage.getItem('admin-auth');
    if (authStatus === 'authenticated') {
      setIsAuthenticated(true);
    }
  }, []);

  // Handle URL parameter for tab switching
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['overview', 'projects', 'skills', 'blog', 'contacts'].includes(tab)) {
      setActiveTab(tab as 'overview' | 'projects' | 'skills' | 'blog' | 'contacts');
    }
  }, [searchParams]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check (in real app, this would be server-side)
    if (password === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem('admin-auth', 'authenticated');
      setShowLoginError(false);
    } else {
      setShowLoginError(true);
      setTimeout(() => setShowLoginError(false), 3000);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin-auth');
    setPassword('');
  };

  // Modal handlers
  const openModal = (type: 'project' | 'skill' | 'blog' | 'contact', mode: 'create' | 'edit' | 'view' = 'create', data?: any) => {
    setModalState({ isOpen: true, type, data });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, type: null, data: undefined });
  };

  // CRUD handlers
  const handleSubmit = async (data: any) => {
    try {
      if (modalState.data) {
        // Update existing item
        switch (modalState.type) {
          case 'project':
            await updateProject(modalState.data.id, data);
            break;
          case 'skill':
            await updateSkill(modalState.data.id, data);
            break;
          case 'blog':
            await updateBlogPost(modalState.data.id, data);
            break;
        }
      } else {
        // Create new item
        switch (modalState.type) {
          case 'project':
            await createProject(data);
            break;
          case 'skill':
            await createSkill(data);
            break;
          case 'blog':
            await createBlogPost(data);
            break;
        }
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      throw error;
    }
  };

  const handleDelete = async (type: 'project' | 'skill' | 'blog' | 'contact', id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    try {
      switch (type) {
        case 'project':
          await removeProject(id);
          break;
        case 'skill':
          await removeSkill(id);
          break;
        case 'blog':
          await removeBlogPost(id);
          break;
        case 'contact':
          await removeContact(id);
          break;
      }
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-[#28965a] text-white';
      case 'in-progress': return 'bg-[#5da9e9] text-white';
      case 'planned': return 'bg-[#5da9e9] text-white';
      default: return 'bg-[#15192e] text-white';
    }
  };

  const getProficiencyColor = (level: number) => {
    if (level >= 4) return 'text-[#28965a]';
    if (level >= 3) return 'text-[#5da9e9]';
    if (level >= 2) return 'text-[#5da9e9]';
    return 'text-[#e5f4e3]';
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(new Date(date));
  };

  // Mock contact form submissions
  const mockContacts = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Project Inquiry',
      message: 'I would like to discuss a web development project...',
      createdAt: new Date('2024-01-15'),
      status: 'unread'
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      subject: 'Collaboration Opportunity',
      message: 'Hi, I have an interesting collaboration proposal...',
      createdAt: new Date('2024-01-10'),
      status: 'read'
    }
  ];

  if (!isAuthenticated) {
    return (
      <div className="bg-[#2D3748] min-h-screen flex items-center justify-center px-4">
        <div className="bg-[#4A5568] rounded-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-white mb-2">Admin Login</h1>
            <p className="text-[#A0ADB8]">Enter your password to access the dashboard</p>
          </div>
          
          {showLoginError && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="text-2xl">❌</span>
                <div>
                  <h4 className="text-red-400 font-semibold">Invalid Password</h4>
                  <p className="text-[#A0ADB8] text-sm">Please check your password and try again.</p>
                </div>
              </div>
            </div>
          )}
          
          <form onSubmit={handleLogin}>
            <div className="mb-6">
              <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#2D3748] border border-[#4A5568] rounded-lg text-white placeholder-[#A0ADB8] focus:outline-none focus:border-[#F6E05E] transition-colors"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-[#F6E05E] text-[#2D3748] font-semibold rounded-lg hover:bg-[#ECC94B] transition-colors"
            >
              Login
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-[#A0ADB8]">
              Demo password: <span className="text-[#F6E05E] font-medium">admin123</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#2D3748] min-h-screen">
      {/* Header */}
      <header className="bg-[#4A5568] border-b border-[#2D3748] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-white">Admin Dashboard</h1>
            <p className="text-[#A0ADB8]">Content Management System</p>
          </div>
          <Button variant="secondary" onClick={handleLogout}>
            🚪 Logout
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="bg-[#4A5568] rounded-xl p-2 mb-8">
          <nav className="flex flex-wrap gap-2">
            {[
              { id: 'overview', label: '📊 Overview', icon: '📊' },
              { id: 'projects', label: '🚀 Projects', icon: '🚀' },
              { id: 'skills', label: '⚡ Skills', icon: '⚡' },
              { id: 'blog', label: '📝 Blog Posts', icon: '📝' },
              { id: 'contacts', label: '📧 Contacts', icon: '📧' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#F6E05E] text-[#2D3748]'
                    : 'text-[#A0ADB8] hover:bg-[#2D3748] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#4A5568] rounded-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="text-3xl">🚀</div>
                  <div>
                    <div className="text-2xl font-bold text-[#F6E05E]">
                      {projectsLoading ? '...' : projects.length}
                    </div>
                    <div className="text-sm text-[#A0ADB8]">Total Projects</div>
                  </div>
                </div>
              </div>
              <div className="bg-[#4A5568] rounded-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="text-3xl">⚡</div>
                  <div>
                    <div className="text-2xl font-bold text-[#F6E05E]">
                      {skillsLoading ? '...' : skills.length}
                    </div>
                    <div className="text-sm text-[#A0ADB8]">Skills</div>
                  </div>
                </div>
              </div>
              <div className="bg-[#4A5568] rounded-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="text-3xl">📝</div>
                  <div>
                    <div className="text-2xl font-bold text-[#F6E05E]">
                      {blogLoading ? '...' : blogPosts.length}
                    </div>
                    <div className="text-sm text-[#A0ADB8]">Blog Posts</div>
                  </div>
                </div>
              </div>
              <div className="bg-[#4A5568] rounded-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="text-3xl">📧</div>
                  <div>
                    <div className="text-2xl font-bold text-[#F6E05E]">
                      {contactsLoading ? '...' : (contacts.length > 0 ? contacts.length : mockContacts.length)}
                    </div>
                    <div className="text-sm text-[#A0ADB8]">Contact Messages</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-[#4A5568] rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-6">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-[#2D3748] rounded-lg">
                  <div className="text-2xl">📝</div>
                  <div className="flex-1">
                    <div className="text-white font-medium">New blog post published</div>
                    <div className="text-[#A0ADB8] text-sm">"Building Modern Web Applications" - 2 hours ago</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-[#2D3748] rounded-lg">
                  <div className="text-2xl">🚀</div>
                  <div className="flex-1">
                    <div className="text-white font-medium">Project updated</div>
                    <div className="text-[#A0ADB8] text-sm">"E-Commerce Platform" status changed to completed - 1 day ago</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-[#2D3748] rounded-lg">
                  <div className="text-2xl">📧</div>
                  <div className="flex-1">
                    <div className="text-white font-medium">New contact message</div>
                    <div className="text-[#A0ADB8] text-sm">From John Doe - "Project Inquiry" - 2 days ago</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">Projects Management</h2>
              <Button 
                variant="primary"
                onClick={() => openModal('project')}
              >
                ➕ Add New Project
              </Button>
            </div>
            <div className="bg-[#4A5568] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                {projectsLoading ? (
                  <div className="p-8 text-center text-[#A0ADB8]">Loading projects...</div>
                ) : (
                  <table className="w-full">
                    <thead className="bg-[#2D3748]">
                      <tr>
                        <th className="text-left p-4 text-white font-medium">Title</th>
                        <th className="text-left p-4 text-white font-medium">Category</th>
                        <th className="text-left p-4 text-white font-medium">Status</th>
                        <th className="text-left p-4 text-white font-medium">Created</th>
                        <th className="text-left p-4 text-white font-medium">Featured</th>
                        <th className="text-left p-4 text-white font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projectsLoading ? (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-[#A0ADB8]">
                            Loading projects...
                          </td>
                        </tr>
                      ) : projects && projects.length > 0 ? (
                        projects.map((project: Project) => (
                        <tr key={project.id} className="border-t border-[#2D3748]">
                          <td className="p-4">
                            <div className="text-white font-medium">{project.title}</div>
                            <div className="text-[#A0ADB8] text-sm">{project.description}</div>
                          </td>
                          <td className="p-4 text-[#A0ADB8]">{project.category}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                              {project.status}
                            </span>
                          </td>
                          <td className="p-4 text-[#A0ADB8]">{formatDate(project.createdAt)}</td>
                          <td className="p-4">
                            <span className={`text-lg ${project.featured ? '⭐' : '☆'}`}></span>
                          </td>
                          <td className="p-4">
                            <div className="flex gap-2">
                              <button 
                                className="text-[#4299E1] hover:text-[#63B3ED] text-sm"
                                onClick={() => openModal('project', 'edit', project)}
                              >
                                ✏️ Edit
                              </button>
                              <button 
                                className="text-red-400 hover:text-red-300 text-sm"
                                onClick={() => handleDelete('project', project.id)}
                              >
                                🗑️ Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-[#A0ADB8]">
                            No projects found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">Skills Management</h2>
              <Button 
                variant="primary"
                onClick={() => openModal('skill')}
              >
                ➕ Add New Skill
              </Button>
            </div>
            {skillsLoading ? (
              <div className="p-8 text-center text-[#A0ADB8]">Loading skills...</div>
            ) : skills && skills.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill: Skill) => (
                  <div key={skill.id} className="bg-[#4A5568] rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{skill.icon || '⚙️'}</span>
                        <div>
                          <h3 className="text-white font-medium">{skill.name}</h3>
                          <p className="text-[#A0ADB8] text-sm capitalize">{skill.category}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          className="text-[#4299E1] hover:text-[#63B3ED] text-sm"
                          onClick={() => openModal('skill', 'edit', skill)}
                        >
                          ✏️
                        </button>
                        <button 
                          className="text-red-400 hover:text-red-300 text-sm"
                          onClick={() => handleDelete('skill', skill.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-[#A0ADB8]">Proficiency</span>
                        <span className={`text-sm font-medium ${getProficiencyColor(skill.proficiency)}`}>
                          {skill.proficiency}/5
                        </span>
                      </div>
                      <div className="w-full bg-[#2D3748] rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-[#F6E05E] transition-all duration-300"
                          style={{ width: `${(skill.proficiency / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-sm text-[#A0ADB8]">
                      Used in {skill.projects.length} project{skill.projects.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-[#A0ADB8]">
                No skills found
              </div>
            )}
          </div>
        )}

        {/* Blog Tab */}
        {activeTab === 'blog' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">Blog Posts Management</h2>
              <Button 
                variant="primary"
                onClick={() => openModal('blog')}
              >
                ➕ Create New Post
              </Button>
            </div>
            <div className="bg-[#4A5568] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#2D3748]">
                    <tr>
                      <th className="text-left p-4 text-white font-medium">Title</th>
                      <th className="text-left p-4 text-white font-medium">Author</th>
                      <th className="text-left p-4 text-white font-medium">Published</th>
                      <th className="text-left p-4 text-white font-medium">Read Time</th>
                      <th className="text-left p-4 text-white font-medium">Featured</th>
                      <th className="text-left p-4 text-white font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blogLoading ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-[#A0ADB8]">
                          Loading blog posts...
                        </td>
                      </tr>
                    ) : blogPosts && blogPosts.length > 0 ? (
                       blogPosts.map((post) => (
                      <tr key={post.id} className="border-t border-[#2D3748]">
                        <td className="p-4">
                          <div className="text-white font-medium">{post.title}</div>
                          <div className="text-[#A0ADB8] text-sm">{post.excerpt.substring(0, 60)}...</div>
                        </td>
                        <td className="p-4 text-[#A0ADB8]">{post.author}</td>
                        <td className="p-4 text-[#A0ADB8]">{formatDate(post.publishedAt)}</td>
                        <td className="p-4 text-[#A0ADB8]">{post.readTime} min</td>
                        <td className="p-4">
                          <span className={`text-lg ${post.featured ? '⭐' : '☆'}`}></span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <button 
                              className="text-[#4299E1] hover:text-[#63B3ED] text-sm"
                              onClick={() => openModal('blog', 'edit', post)}
                            >
                              ✏️ Edit
                            </button>
                            <button 
                              className="text-red-400 hover:text-red-300 text-sm"
                              onClick={() => handleDelete('blog', post.id)}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-[#A0ADB8]">
                          No blog posts found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Contacts Tab */}
        {activeTab === 'contacts' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-white">Contact Messages</h2>
              <div className="flex gap-2">
                <Button 
                  variant="secondary"
                  onClick={() => {
                    // Mark all contacts as read
                    contacts.forEach(contact => {
                       if (contact.status === 'unread' && contact.id) {
                         updateContact(contact.id, { ...contact, status: 'read' });
                       }
                     });
                  }}
                >
                  📧 Mark All Read
                </Button>
                <Button variant="primary">📤 Export</Button>
              </div>
            </div>
            <div className="space-y-4">
              {contactsLoading ? (
                <div className="p-8 text-center text-[#A0ADB8]">Loading contacts...</div>
              ) : (
                (contacts.length > 0 ? contacts : mockContacts).map((contact) => (
                  <div key={contact.id} className="bg-[#4A5568] rounded-xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${contact.status === 'unread' ? 'bg-[#F6E05E]' : 'bg-[#4A5568]'}`}></div>
                        <div>
                          <h3 className="text-white font-medium">{contact.name}</h3>
                          <p className="text-[#A0ADB8] text-sm">{contact.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                         <div className="text-[#A0ADB8] text-sm">{contact.createdAt ? formatDate(contact.createdAt) : 'N/A'}</div>
                        <div className="flex gap-2 mt-2">
                          <button className="text-[#4299E1] hover:text-[#63B3ED] text-sm">💬 Reply</button>
                          <button 
                            className="text-[#38B2AC] hover:text-[#4FD1C7] text-sm"
                            onClick={() => {
                               if (contact.status === 'unread' && contact.id) {
                                 updateContact(contact.id, { ...contact, status: 'read' });
                               }
                             }}
                          >
                            ✓ Mark Read
                          </button>
                          <button 
                            className="text-red-400 hover:text-red-300 text-sm"
                            onClick={() => contact.id && handleDelete('contact', contact.id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="mb-3">
                      <h4 className="text-white font-medium mb-2">{contact.subject}</h4>
                      <p className="text-[#A0ADB8]">{contact.message}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {modalState.isOpen && (
        <FormModal
          isOpen={modalState.isOpen}
          onClose={closeModal}
          onSubmit={handleSubmit}
          title={
            modalState.type === 'contact' 
              ? 'View Contact Message'
              : modalState.data 
                ? `Edit ${modalState.type}` 
                : `Create ${modalState.type}`
          }
          type={modalState.type!}
          initialData={modalState.data}
        />
      )}
    </div>
  );
}