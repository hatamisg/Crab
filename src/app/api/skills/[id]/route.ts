import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Skill } from '@/types';

// GET - Fetch single skill by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const skill = await prisma.skill.findUnique({
      where: { id: id }
    });
    
    if (!skill) {
      return NextResponse.json(
        { success: false, error: 'Skill not found' },
        { status: 404 }
      );
    }
    
    // Format response to match expected structure
    const formattedSkill = {
      ...skill,
      projects: skill.projects ? skill.projects.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedSkill
    });
  } catch (error) {
    console.error('Error fetching skill:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch skill' },
      { status: 500 }
    );
  }
}

// PUT - Update single skill
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // Check if skill exists
    const existingSkill = await prisma.skill.findUnique({
      where: { id: id }
    });
    
    if (!existingSkill) {
      return NextResponse.json(
        { success: false, error: 'Skill not found' },
        { status: 404 }
      );
    }

    const updatedSkill = await prisma.skill.update({
      where: { id: id },
      data: {
        name: body.name || existingSkill.name,
        category: body.category || existingSkill.category,
        proficiency: body.proficiency || existingSkill.proficiency,
        icon: body.icon || existingSkill.icon,
        projects: Array.isArray(body.projects) ? body.projects.join(',') : (body.projects || existingSkill.projects)
      }
    });
    
    // Format response to match expected structure
    const formattedSkill = {
      ...updatedSkill,
      projects: updatedSkill.projects ? updatedSkill.projects.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedSkill,
      message: 'Skill updated successfully'
    });
  } catch (error) {
    console.error('Error updating skill:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update skill' },
      { status: 500 }
    );
  }
}

// DELETE - Delete single skill
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    
    // Check if skill exists
    const existingSkill = await prisma.skill.findUnique({
      where: { id: id }
    });
    
    if (!existingSkill) {
      return NextResponse.json(
        { success: false, error: 'Skill not found' },
        { status: 404 }
      );
    }

    const deletedSkill = await prisma.skill.delete({
      where: { id: id }
    });
    
    // Format response to match expected structure
    const formattedSkill = {
      ...deletedSkill,
      projects: deletedSkill.projects ? deletedSkill.projects.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedSkill,
      message: 'Skill deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting skill:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete skill' },
      { status: 500 }
    );
  }
}