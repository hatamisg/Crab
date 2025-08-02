import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

// Simple admin credentials (in production, use proper authentication)
const ADMIN_PASSWORD = 'admin123';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password, action } = body;

    if (action === 'login') {
      // Validate password
      if (!password) {
        return NextResponse.json(
          { error: 'Password is required' },
          { status: 400 }
        );
      }

      if (password !== ADMIN_PASSWORD) {
        return NextResponse.json(
          { error: 'Invalid password' },
          { status: 401 }
        );
      }

      // Create session token (in production, use JWT or proper session management)
      const sessionToken = Buffer.from(
        JSON.stringify({
          authenticated: true,
          timestamp: Date.now(),
          expires: Date.now() + SESSION_DURATION
        })
      ).toString('base64');

      // Set secure cookie
      const response = NextResponse.json(
        { 
          message: 'Authentication successful',
          authenticated: true
        },
        { status: 200 }
      );

      response.cookies.set('admin-session', sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: SESSION_DURATION / 1000
      });

      return response;

    } else if (action === 'logout') {
      // Clear session
      const response = NextResponse.json(
        { message: 'Logged out successfully' },
        { status: 200 }
      );

      response.cookies.delete('admin-session');
      return response;

    } else if (action === 'verify') {
      // Verify current session
      const cookieStore = await cookies();
      const sessionCookie = cookieStore.get('admin-session');

      if (!sessionCookie) {
        return NextResponse.json(
          { authenticated: false },
          { status: 401 }
        );
      }

      try {
        const sessionData = JSON.parse(
          Buffer.from(sessionCookie.value, 'base64').toString()
        );

        if (sessionData.expires < Date.now()) {
          return NextResponse.json(
            { authenticated: false, error: 'Session expired' },
            { status: 401 }
          );
        }

        return NextResponse.json(
          { authenticated: true },
          { status: 200 }
        );

      } catch (error) {
        return NextResponse.json(
          { authenticated: false, error: 'Invalid session' },
          { status: 401 }
        );
      }

    } else {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('Admin auth error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Verify current session
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('admin-session');

    if (!sessionCookie) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    try {
      const sessionData = JSON.parse(
        Buffer.from(sessionCookie.value, 'base64').toString()
      );

      if (sessionData.expires < Date.now()) {
        return NextResponse.json(
          { authenticated: false, error: 'Session expired' },
          { status: 401 }
        );
      }

      return NextResponse.json(
        { 
          authenticated: true,
          expiresAt: sessionData.expires
        },
        { status: 200 }
      );

    } catch (error) {
      return NextResponse.json(
        { authenticated: false, error: 'Invalid session' },
        { status: 401 }
      );
    }

  } catch (error) {
    console.error('Admin auth verification error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}