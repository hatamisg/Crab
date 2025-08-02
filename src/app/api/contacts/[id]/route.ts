import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ContactForm } from '@/types';

// Contact interface for admin
interface Contact extends ContactForm {
  id: string;
  status: 'read' | 'unread';
  createdAt: Date;
}

// GET - Fetch single contact by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const contact = await prisma.contact.findUnique({
      where: { id: id }
    });
    
    if (!contact) {
      return NextResponse.json(
        { success: false, error: 'Contact not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: contact
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch contact' },
      { status: 500 }
    );
  }
}

// PUT - Update single contact (mark as read/unread)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    // Check if contact exists
    const existingContact = await prisma.contact.findUnique({
      where: { id: id }
    });
    
    if (!existingContact) {
      return NextResponse.json(
        { success: false, error: 'Contact not found' },
        { status: 404 }
      );
    }

    const updatedContact = await prisma.contact.update({
      where: { id: id },
      data: {
        name: body.name || existingContact.name,
        email: body.email || existingContact.email,
        subject: body.subject || existingContact.subject,
        message: body.message || existingContact.message,
        budget: body.budget !== undefined ? body.budget : existingContact.budget,
        timeline: body.timeline !== undefined ? body.timeline : existingContact.timeline,
        projectType: body.projectType !== undefined ? body.projectType : existingContact.projectType
      }
    });

    return NextResponse.json({
      success: true,
      data: updatedContact,
      message: 'Contact updated successfully'
    });
  } catch (error) {
    console.error('Error updating contact:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update contact' },
      { status: 500 }
    );
  }
}

// DELETE - Delete single contact
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    
    // Check if contact exists
    const existingContact = await prisma.contact.findUnique({
      where: { id: id }
    });
    
    if (!existingContact) {
      return NextResponse.json(
        { success: false, error: 'Contact not found' },
        { status: 404 }
      );
    }

    const deletedContact = await prisma.contact.delete({
      where: { id: id }
    });

    return NextResponse.json({
      success: true,
      data: deletedContact,
      message: 'Contact deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting contact:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete contact' },
      { status: 500 }
    );
  }
}