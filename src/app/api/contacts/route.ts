import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ContactForm } from '@/types';

// Contact interface for admin
interface Contact extends ContactForm {
  id: string;
  status: 'read' | 'unread';
  createdAt: Date;
}

// GET - Fetch all contacts
export async function GET() {
  try {
    const contacts = await prisma.contact.findMany({
      orderBy: { createdAt: 'desc' }
    });
    
    return NextResponse.json({
      success: true,
      data: contacts,
      count: contacts.length
    });
  } catch (error) {
    console.error('Error fetching contacts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch contacts' },
      { status: 500 }
    );
  }
}

// POST - Create new contact (from contact form)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const newContact = await prisma.contact.create({
      data: {
        name: body.name,
        email: body.email,
        subject: body.subject,
        message: body.message,
        budget: body.budget || null,
        timeline: body.timeline || null,
        projectType: body.projectType || null,
        createdAt: new Date()
      }
    });

    return NextResponse.json({
      success: true,
      data: newContact,
      message: 'Contact message sent successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating contact:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send contact message' },
      { status: 500 }
    );
  }
}

// PUT - Bulk update contacts (mark all as read, etc.)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === 'mark-all-read') {
      // Note: This would require adding a status field to the Contact model
      // For now, we'll return an error as the current schema doesn't support status
      return NextResponse.json(
        { success: false, error: 'Status field not implemented in current schema' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error updating contacts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update contacts' },
      { status: 500 }
    );
  }
}

// DELETE - Delete all contacts
export async function DELETE() {
  try {
    await prisma.contact.deleteMany();

    return NextResponse.json({
      success: true,
      message: 'All contacts deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting contacts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete contacts' },
      { status: 500 }
    );
  }
}