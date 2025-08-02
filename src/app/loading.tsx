import React from 'react';

export default function Loading() {
  return (
    <div className="bg-[#15192e] min-h-screen flex items-center justify-center">
      <div className="text-center">
        {/* Main Loading Spinner */}
        <div className="relative mb-8">
          <div className="w-16 h-16 border-4 border-[#4A5568] border-t-[#F6E05E] rounded-full animate-spin mx-auto"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-[#38B2AC] rounded-full animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>

        {/* Loading Text */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white mb-2">Loading...</h2>
          <p className="text-[#A0ADB8]">Please wait while we prepare your content</p>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 bg-[#F6E05E] rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-[#F6E05E] rounded-full animate-pulse" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 bg-[#F6E05E] rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
        </div>

        {/* Skeleton Content Preview */}
        <div className="mt-12 max-w-md mx-auto">
          <div className="bg-[#15192e] rounded-lg p-6 animate-pulse">
            <div className="h-4 bg-[#2D3748] rounded mb-4"></div>
            <div className="h-3 bg-[#2D3748] rounded mb-2"></div>
            <div className="h-3 bg-[#2D3748] rounded mb-2 w-3/4"></div>
            <div className="h-3 bg-[#2D3748] rounded w-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  );
}