'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { blogPosts } from '@/data/mockData';
import { BlogPost } from '@/types';

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'popular'>('newest');

  // Get all unique tags
  const allTags = useMemo(() => {
    const tags = blogPosts.flatMap(post => post.tags);
    return Array.from(new Set(tags));
  }, []);

  // Filter and sort blog posts
  const filteredAndSortedPosts = useMemo(() => {
    let filtered = blogPosts;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by tag
    if (selectedTag !== 'all') {
      filtered = filtered.filter(post => post.tags.includes(selectedTag));
    }

    // Sort posts
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
        case 'oldest':
          return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
        case 'popular':
          return b.readTime - a.readTime;
        default:
          return 0;
      }
    });

    return sorted;
  }, [searchTerm, selectedTag, sortBy]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-[#15192e] min-h-screen">
      {/* Main Container */}
      <div className="max-w-[1200px] mx-auto px-8 py-16">
        {/* Section Header */}
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-[2.5rem] font-semibold leading-tight text-white mb-2 tracking-[-0.02em]">
              Blog & Articles
            </h1>
            <p className="text-xl font-normal text-[#617073] opacity-80">
              Thoughts, tutorials, and insights about web development.
            </p>
          </div>
        </div>

        {/* Search and Filter Controls */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-6">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 bg-rgba(97,112,115,0.1) border border-[#617073] rounded-lg text-white placeholder-[#617073] focus:outline-none focus:border-[#7a93ac] transition-colors"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#617073]">
                  🔍
                </div>
              </div>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-4">
              <span className="text-white font-medium text-sm">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest' | 'popular')}
                className="px-4 py-2 bg-rgba(97,112,115,0.1) border border-[#617073] rounded-lg text-white text-sm focus:outline-none focus:border-[#7a93ac] transition-colors"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Tag Filter */}
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                selectedTag === 'all'
                  ? 'bg-[#7a93ac] text-white'
                  : 'bg-rgba(122,147,172,0.2) text-[#7a93ac] border border-rgba(122,147,172,0.3) hover:bg-[#7a93ac] hover:text-white'
              }`}
            >
              All Topics
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  selectedTag === tag
                    ? 'bg-[#7a93ac] text-white'
                    : 'bg-rgba(122,147,172,0.2) text-[#7a93ac] border border-rgba(122,147,172,0.3) hover:bg-[#7a93ac] hover:text-white'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="text-sm text-[#617073] opacity-70">
            Showing {filteredAndSortedPosts.length} of {blogPosts.length} articles
            {searchTerm && ` for "${searchTerm}"`}
            {selectedTag !== 'all' && ` in "${selectedTag}"`}
          </div>
        </div>

        {/* Blog Posts Grid */}
        {filteredAndSortedPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {filteredAndSortedPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <article className="relative bg-gradient-to-br from-[#617073] to-[#7a93ac] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(21,25,46,0.4)] shadow-[0_4px_20px_rgba(21,25,46,0.3)] group">
                  {/* Image Container */}
                  <div className="relative w-full h-60 overflow-hidden bg-[#617073]">
                    <div className="w-full h-full bg-gradient-to-br from-[#617073] to-[#7a93ac] flex items-center justify-center">
                      <span className="text-4xl opacity-50">📝</span>
                    </div>
                    {/* Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-rgba(21,25,46,0.8) to-transparent h-2/5 pointer-events-none"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 bg-rgba(21,25,46,0.95) backdrop-blur-[10px] border-t border-rgba(122,147,172,0.2)">
                    {post.featured && (
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-lg">⭐</span>
                        <span className="bg-rgba(99,212,113,0.2) text-[#63d471] px-3 py-1 rounded-full text-xs font-medium border border-rgba(99,212,113,0.3)">Featured</span>
                      </div>
                    )}
                    
                    <h3 className="text-white text-xl font-semibold leading-tight mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-[#617073] text-sm opacity-70 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="bg-rgba(122,147,172,0.2) text-[#7a93ac] px-3 py-1 rounded-full text-xs font-medium border border-rgba(122,147,172,0.3)"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Meta */}
                    <div className="flex items-center justify-between">
                      <span className="text-[#617073] text-xs opacity-70">
                         {formatDate(post.publishedAt.toString())}
                       </span>
                      <span className="bg-rgba(122,147,172,0.2) text-[#7a93ac] px-3 py-1 rounded-full text-xs font-medium border border-rgba(122,147,172,0.3)">
                        {post.readTime} min read
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4 opacity-50">📝</div>
            <h3 className="text-xl font-semibold text-white mb-2">
              No articles found
            </h3>
            <p className="text-[#617073] mb-8">
              {searchTerm || selectedTag !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'No blog posts available at the moment.'}
            </p>
            {(searchTerm || selectedTag !== 'all') && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedTag('all');
                  }}
                  className="bg-transparent border-2 border-[#7a93ac] text-[#7a93ac] px-6 py-3 rounded-[50px] text-sm font-medium transition-all duration-300 ease-in-out hover:bg-[#7a93ac] hover:text-white hover:translate-x-1"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}