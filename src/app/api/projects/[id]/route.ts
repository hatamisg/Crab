import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Project } from '@/types';

// GET - Get single project
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const project = await prisma.project.findUnique({
      where: { id }
    });
    
    if (!project) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      );
    }
    
    // Format response to match expected structure
    const formattedProject = {
      ...project,
      technologies: project.technologies ? project.technologies.split(',') : [],
      images: project.images ? project.images.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedProject
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch project' },
      { status: 500 }
    );
  }
}

// PUT - Update single project
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // Check if project exists
    const existingProject = await prisma.project.findUnique({
      where: { id }
    });
    
    if (!existingProject) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      );
    }

    const updatedProject = await prisma.project.update({
      where: { id },
      data: {
        title: body.title,
        description: body.description,
        longDescription: body.longDescription,
        technologies: Array.isArray(body.technologies) ? body.technologies.join(',') : body.technologies,
        category: body.category,
        images: Array.isArray(body.images) ? body.images.join(',') : body.images,
        liveUrl: body.liveUrl,
        githubUrl: body.githubUrl,
        featured: body.featured,
        status: body.status
      }
    });
    
    // Format response to match expected structure
    const formattedProject = {
      ...updatedProject,
      technologies: updatedProject.technologies ? updatedProject.technologies.split(',') : [],
      images: updatedProject.images ? updatedProject.images.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedProject,
      message: 'Project updated successfully'
    });
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update project' },
      { status: 500 }
    );
  }
}

// DELETE - Delete single project
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    
    // Check if project exists
    const existingProject = await prisma.project.findUnique({
      where: { id }
    });
    
    if (!existingProject) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      );
    }

    const deletedProject = await prisma.project.delete({
      where: { id }
    });
    
    // Format response to match expected structure
    const formattedProject = {
      ...deletedProject,
      technologies: deletedProject.technologies ? deletedProject.technologies.split(',') : [],
      images: deletedProject.images ? deletedProject.images.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedProject,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete project' },
      { status: 500 }
    );
  }
}