'use client';

import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="bg-[#15192e] min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* 404 Animation */}
        <div className="mb-8">
          <div className="text-8xl md:text-9xl font-bold text-[#e5f4e3] mb-4 animate-bounce">
            404
          </div>
          <div className="text-6xl mb-6">🔍</div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-lg text-[#e5f4e3] mb-6">
            Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
          </p>
        </div>

        {/* Suggestions */}
        <div className="bg-[#15192e] rounded-xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">What can you do?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🏠</span>
              <div>
                <h3 className="text-white font-medium mb-1">Go Home</h3>
                <p className="text-[#A0ADB8] text-sm">Return to the homepage and start fresh</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🔍</span>
              <div>
                <h3 className="text-white font-medium mb-1">Search</h3>
                <p className="text-[#A0ADB8] text-sm">Use the navigation to find what you need</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📧</span>
              <div>
                <h3 className="text-white font-medium mb-1">Contact Me</h3>
                <p className="text-[#A0ADB8] text-sm">Let me know if something is broken</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">⬅️</span>
              <div>
                <h3 className="text-white font-medium mb-1">Go Back</h3>
                <p className="text-[#A0ADB8] text-sm">Return to the previous page</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" className="w-full sm:w-auto">
              🏠 Back to Home
            </Button>
          </Link>
          <Link href="/projects">
            <Button variant="secondary" className="w-full sm:w-auto">
              🚀 View Projects
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary" className="w-full sm:w-auto">
              📧 Contact Me
            </Button>
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="px-6 py-3 bg-transparent border border-[#15192e] text-[#A0ADB8] rounded-lg hover:bg-[#4A5568] hover:text-white transition-colors w-full sm:w-auto"
          >
            ⬅️ Go Back
          </button>
        </div>

        {/* Popular Pages */}
        <div className="mt-12 pt-8 border-t border-[#4A5568]">
          <h3 className="text-lg font-semibold text-white mb-4">Popular Pages</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/about" className="text-[#F6E05E] hover:text-white transition-colors">
              About Me
            </Link>
            <Link href="/projects" className="text-[#F6E05E] hover:text-[#ECC94B] transition-colors">
              Projects
            </Link>
            <Link href="/skills" className="text-[#F6E05E] hover:text-[#ECC94B] transition-colors">
              Skills
            </Link>
            <Link href="/blog" className="text-[#F6E05E] hover:text-[#ECC94B] transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="text-[#F6E05E] hover:text-[#ECC94B] transition-colors">
              Contact
            </Link>
          </div>
        </div>

        {/* Fun Fact */}
        <div className="mt-8 p-4 bg-[#4A5568] bg-opacity-50 rounded-lg">
          <p className="text-[#A0ADB8] text-sm">
            💡 <strong>Fun fact:</strong> The HTTP 404 error code means "Not Found" and was named after room 404 at CERN where the World Wide Web was invented!
          </p>
        </div>
      </div>
    </div>
  );
}