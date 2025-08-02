'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Button from '@/components/ui/Button';
import { blogPosts } from '@/data/mockData';
import { BlogPost } from '@/types';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}



export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    notFound();
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(date));
  };

  const getTagColor = (tag: string) => {
    const colors = [
      'bg-[#5da9e9] text-white',
      'bg-[#28965a] text-white',
      'bg-[#5da9e9] text-white',
      'bg-[#28965a] text-white',
      'bg-[#e5f4e3] text-[#15192e]',
      'bg-[#5da9e9] text-white'
    ];
    const index = tag.length % colors.length;
    return colors[index];
  };

  // Get related posts (same tags, excluding current post)
  const relatedPosts = blogPosts
    .filter(p => p.id !== post.id && p.tags.some(tag => post.tags.includes(tag)))
    .slice(0, 3);

  // Format content with basic syntax highlighting simulation
  const formatContent = (content: string) => {
    // Simple code block highlighting
    return content
      .split('\n')
      .map((line, index) => {
        // Simulate code blocks
        if (line.trim().startsWith('```')) {
          return `<div key="${index}" class="bg-[#1a202c] p-4 rounded-lg my-4 overflow-x-auto"><code class="text-[#68d391]">`;
        }
        if (line.trim() === '```') {
          return `</code></div>`;
        }
        // Simulate inline code
        if (line.includes('`')) {
          line = line.replace(/`([^`]+)`/g, '<code class="bg-[#4a5568] px-2 py-1 rounded text-[#f6e05e]">$1</code>');
        }
        // Simulate headers
        if (line.startsWith('## ')) {
          return `<h2 class="text-2xl font-semibold text-white mt-8 mb-4">${line.substring(3)}</h2>`;
        }
        if (line.startsWith('### ')) {
          return `<h3 class="text-xl font-semibold text-white mt-6 mb-3">${line.substring(4)}</h3>`;
        }
        // Regular paragraphs
        if (line.trim()) {
          return `<p class="text-[#a0adb8] leading-relaxed mb-4">${line}</p>`;
        }
        return '<br />';
      })
      .join('\n');
  };

  return (
    <div className="bg-[#2D3748] min-h-screen">
      {/* Breadcrumbs */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 border-b border-[#4A5568]">
        <div className="max-w-4xl mx-auto">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-[#A0ADB8] hover:text-[#F6E05E] transition-colors">
              Home
            </Link>
            <span className="text-[#A0ADB8]">›</span>
            <Link href="/blog" className="text-[#A0ADB8] hover:text-[#F6E05E] transition-colors">
              Blog
            </Link>
            <span className="text-[#A0ADB8]">›</span>
            <span className="text-[#F6E05E] font-medium">{post.title}</span>
          </nav>
        </div>
      </section>

      {/* Article Header */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            {post.featured && (
              <div className="inline-flex items-center gap-2 bg-[#F6E05E] bg-opacity-20 border border-[#F6E05E] rounded-full px-4 py-2 mb-6">
                <span className="text-lg">⭐</span>
                <span className="text-[#F6E05E] font-semibold text-sm">Featured Article</span>
              </div>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-xl text-[#A0ADB8] leading-relaxed mb-8">
              {post.excerpt}
            </p>
            
            {/* Article Meta */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-[#A0ADB8]">
              <div className="flex items-center gap-2">
                <span className="text-lg">👤</span>
                <span>By {post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">📅</span>
                <span>{formatDate(post.publishedAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">⏱️</span>
                <span>{post.readTime} min read</span>
              </div>
              {post.updatedAt.getTime() !== post.publishedAt.getTime() && (
                <div className="flex items-center gap-2">
                  <span className="text-lg">🔄</span>
                  <span>Updated {formatDate(post.updatedAt)}</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-transform hover:scale-105 ${getTagColor(tag)}`}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <article className="bg-[#4A5568] rounded-xl p-8 lg:p-12">
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
            />
          </article>
        </div>
      </section>

      {/* Article Actions */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#4A5568] rounded-xl p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-center sm:text-left">
                <h3 className="text-lg font-semibold text-white mb-2">Enjoyed this article?</h3>
                <p className="text-[#A0ADB8]">Share it with others or check out more content.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: post.title,
                        text: post.excerpt,
                        url: window.location.href,
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Link copied to clipboard!');
                    }
                  }}
                >
                  📤 Share Article
                </Button>
                <Button variant="secondary" href="/blog">
                  ← Back to Blog
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-semibold text-white mb-8 text-center">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                  <div className="bg-[#4A5568] rounded-xl p-6 hover:bg-[#4299E1] transition-all duration-300 transform hover:scale-105 group">
                    {relatedPost.featured && (
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-lg">⭐</span>
                        <span className="text-xs text-[#F6E05E] font-semibold">Featured</span>
                      </div>
                    )}
                    <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 group-hover:text-white">
                      {relatedPost.title}
                    </h3>
                    <p className="text-[#A0ADB8] mb-4 line-clamp-2 group-hover:text-white">
                      {relatedPost.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {relatedPost.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getTagColor(tag)}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm text-[#A0ADB8] group-hover:text-white">
                      <span>{formatDate(relatedPost.publishedAt)}</span>
                      <span>{relatedPost.readTime} min read</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#4A5568]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold text-white mb-6">
            Want More Content Like This?
          </h2>
          <p className="text-xl text-[#A0ADB8] mb-10 leading-relaxed">
            Subscribe to get the latest articles and tutorials delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-[#2D3748] border border-[#4A5568] rounded-lg text-white placeholder-[#A0ADB8] focus:outline-none focus:border-[#F6E05E] transition-colors"
            />
            <Button variant="primary" size="lg">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}