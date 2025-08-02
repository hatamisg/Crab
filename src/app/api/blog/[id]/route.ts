import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { BlogPost } from '@/types';

// GET - Fetch single blog post by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const blogPost = await prisma.blogPost.findUnique({
      where: { id: id }
    });
    
    if (!blogPost) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      );
    }
    
    // Format response to match expected structure
    const formattedBlogPost = {
      ...blogPost,
      tags: blogPost.tags ? blogPost.tags.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedBlogPost
    });
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blog post' },
      { status: 500 }
    );
  }
}

// PUT - Update single blog post
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // Check if blog post exists
    const existingPost = await prisma.blogPost.findUnique({
      where: { id: id }
    });
    
    if (!existingPost) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      );
    }

    const updatedPost = await prisma.blogPost.update({
      where: { id: id },
      data: {
        title: body.title || existingPost.title,
        excerpt: body.excerpt || existingPost.excerpt,
        content: body.content || existingPost.content,
        author: body.author || existingPost.author,
        tags: Array.isArray(body.tags) ? body.tags.join(',') : (body.tags || existingPost.tags),
        featured: body.featured !== undefined ? body.featured : existingPost.featured,
        readTime: body.readTime || existingPost.readTime,
        slug: body.slug || existingPost.slug,
        thumbnail: body.thumbnail || existingPost.thumbnail,
        updatedAt: new Date()
      }
    });
    
    // Format response to match expected structure
    const formattedPost = {
      ...updatedPost,
      tags: updatedPost.tags ? updatedPost.tags.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedPost,
      message: 'Blog post updated successfully'
    });
  } catch (error) {
    console.error('Error updating blog post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update blog post' },
      { status: 500 }
    );
  }
}

// DELETE - Delete single blog post
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    
    // Check if blog post exists
    const existingPost = await prisma.blogPost.findUnique({
      where: { id: id }
    });
    
    if (!existingPost) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      );
    }

    const deletedPost = await prisma.blogPost.delete({
      where: { id: id }
    });
    
    // Format response to match expected structure
    const formattedPost = {
      ...deletedPost,
      tags: deletedPost.tags ? deletedPost.tags.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedPost,
      message: 'Blog post deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete blog post' },
      { status: 500 }
    );
  }
}