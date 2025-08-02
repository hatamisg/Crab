import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Yarndings_12 } from 'next/font/google';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingSubscriber = await prisma.newsletter.findUnique({
      where: { email: email.toLowerCase() }
    });

    if (existingSubscriber) {
      return NextResponse.json(
        { error: 'Email already subscribed' },
        { status: 409 }
      );
    }

    // Add new subscriber
    const newSubscriber = await prisma.newsletter.create({
      data: {
        email: email.toLowerCase(),
        subscribedAt: new Date(),
        active: true
      }
    });

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // In a real application, you would:
    // 1. Send welcome email
    // 2. Add to email marketing service (Mailchimp, ConvertKit, etc.)
    // 3. Send confirmation email

    console.log('New newsletter subscriber:', newSubscriber);

    return NextResponse.json(
      { message: 'Successfully subscribed to newsletter' },
      { status: 201 }
    );

  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // This would typically require admin authentication
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');
    const activeOnly = searchParams.get('active') === 'true';

    const whereClause = activeOnly ? { active: true } : {};
    
    const filteredSubscribers = await prisma.newsletter.findMany({
      where: whereClause,
      skip: offset,
      take: limit,
      orderBy: { subscribedAt: 'desc' }
      
    });

    // Get total counts
    const total = await prisma.newsletter.count({ where: whereClause });
    const totalActive = await prisma.newsletter.count({ where: { active: true } });

    return NextResponse.json({
      subscribers: filteredSubscribers,
      total,
      totalActive,
      limit,
      offset
    });

  } catch (error) {
    console.error('Error fetching newsletter subscribers:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { error: 'Email parameter is required' },
        { status: 400 }
      );
    }

    // Find subscriber
    const subscriber = await prisma.newsletter.findUnique({
      where: { email: email.toLowerCase() }
    });

    if (!subscriber) {
      return NextResponse.json(
        { error: 'Email not found in subscribers list' },
        { status: 404 }
      );
    }

    // Deactivate instead of deleting (for compliance)
    await prisma.newsletter.update({
      where: { email: email.toLowerCase() },
      data: { active: false }
    });

    // In a real application, you would:
    // 1. Remove from email marketing service
    // 2. Send unsubscribe confirmation
    // 3. Log the unsubscribe event

    return NextResponse.json(
      { message: 'Successfully unsubscribed from newsletter' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Newsletter unsubscribe error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}