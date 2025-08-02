import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { BlogPost } from '@/types';

// GET - Fetch all blog posts
export async function GET() {
  try {
    const blogPosts = await prisma.blogPost.findMany({
      orderBy: { publishedAt: 'desc' }
    });
    
    // Convert comma-separated strings back to arrays
    const formattedBlogPosts = blogPosts.map(post => ({
      ...post,
      tags: post.tags ? post.tags.split(',') : []
    }));
    
    return NextResponse.json({
      success: true,
      data: formattedBlogPosts,
      count: formattedBlogPosts.length
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blog posts' },
      { status: 500 }
    );
  }
}

// POST - Create new blog post
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Generate slug from title
    const slug = body.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    
    const newBlogPost = await prisma.blogPost.create({
      data: {
        title: body.title,
        excerpt: body.excerpt,
        content: body.content,
        author: body.author || 'hatami karsa',
        publishedAt: new Date(),
        updatedAt: new Date(),
        tags: Array.isArray(body.tags) ? body.tags.join(',') : (body.tags || ''),
        featured: body.featured || false,
        readTime: body.readTime || Math.ceil(body.content.split(' ').length / 200),
        slug: body.slug || slug,
        thumbnail: body.thumbnail || '/blog/default-thumbnail.jpg'
      }
    });
    
    // Format response to match expected structure
    const formattedBlogPost = {
      ...newBlogPost,
      tags: newBlogPost.tags ? newBlogPost.tags.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedBlogPost,
      message: 'Blog post created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating blog post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create blog post' },
      { status: 500 }
    );
  }
}

// PUT - Update all blog posts (bulk update)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    // This is a bulk operation - not commonly used
    // For now, we'll return an error as it's not safe
    return NextResponse.json(
      { success: false, error: 'Bulk update not supported. Use individual blog post update endpoints.' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error in bulk update:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update blog posts' },
      { status: 500 }
    );
  }
}

// DELETE - Delete all blog posts
export async function DELETE() {
  try {
    await prisma.blogPost.deleteMany();

    return NextResponse.json({
      success: true,
      message: 'All blog posts deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting all blog posts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete blog posts' },
      { status: 500 }
    );
  }
}