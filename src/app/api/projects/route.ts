import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Project } from '@/types';

// GET - Fetch all projects
export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' }
    });
    
    // Convert comma-separated strings back to arrays
    const formattedProjects = projects.map(project => ({
      ...project,
      technologies: project.technologies ? project.technologies.split(',') : [],
      images: project.images ? project.images.split(',') : []
    }));
    
    return NextResponse.json({
      success: true,
      data: formattedProjects,
      count: formattedProjects.length
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

// POST - Create new project
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const newProject = await prisma.project.create({
      data: {
        title: body.title,
        description: body.description,
        longDescription: body.longDescription || body.description,
        technologies: Array.isArray(body.technologies) ? body.technologies.join(',') : (body.technologies || ''),
        category: body.category,
        images: Array.isArray(body.images) ? body.images.join(',') : (body.images || ''),
        liveUrl: body.liveUrl,
        githubUrl: body.githubUrl,
        featured: body.featured || false,
        status: body.status || 'planned'
      }
    });
    
    // Format response to match expected structure
    const formattedProject = {
      ...newProject,
      technologies: newProject.technologies ? newProject.technologies.split(',') : [],
      images: newProject.images ? newProject.images.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedProject,
      message: 'Project created successfully'
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create project' },
      { status: 500 }
    );
  }
}

// PUT - Update all projects (bulk update)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    // This is a bulk operation - not commonly used
    // For now, we'll return an error as it's not safe
    return NextResponse.json(
      { success: false, error: 'Bulk update not supported. Use individual project update endpoints.' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error in bulk update:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update projects' },
      { status: 500 }
    );
  }
}

// DELETE - Delete all projects
export async function DELETE() {
  try {
    await prisma.project.deleteMany();

    return NextResponse.json({
      success: true,
      message: 'All projects deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting all projects:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete projects' },
      { status: 500 }
    );
  }
}