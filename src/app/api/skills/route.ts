import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Skill } from '@/types';

// GET - Fetch all skills
export async function GET() {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: { name: 'asc' }
    });
    
    // Convert comma-separated strings back to arrays
    const formattedSkills = skills.map(skill => ({
      ...skill,
      projects: skill.projects ? skill.projects.split(',') : []
    }));
    
    return NextResponse.json({
      success: true,
      data: formattedSkills,
      count: formattedSkills.length
    });
  } catch (error) {
    console.error('Error fetching skills:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch skills' },
      { status: 500 }
    );
  }
}

// POST - Create new skill
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const newSkill = await prisma.skill.create({
      data: {
        name: body.name,
        category: body.category,
        proficiency: body.proficiency || 1,
        icon: body.icon || '⚙️',
        projects: Array.isArray(body.projects) ? body.projects.join(',') : (body.projects || '')
      }
    });
    
    // Format response to match expected structure
    const formattedSkill = {
      ...newSkill,
      projects: newSkill.projects ? newSkill.projects.split(',') : []
    };

    return NextResponse.json({
      success: true,
      data: formattedSkill,
      message: 'Skill created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating skill:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create skill' },
      { status: 500 }
    );
  }
}

// PUT - Update all skills (bulk update)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    // This is a bulk operation - not commonly used
    // For now, we'll return an error as it's not safe
    return NextResponse.json(
      { success: false, error: 'Bulk update not supported. Use individual skill update endpoints.' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error in bulk update:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update skills' },
      { status: 500 }
    );
  }
}

// DELETE - Delete all skills
export async function DELETE() {
  try {
    await prisma.skill.deleteMany();

    return NextResponse.json({
      success: true,
      message: 'All skills deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting all skills:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete skills' },
      { status: 500 }
    );
  }
}