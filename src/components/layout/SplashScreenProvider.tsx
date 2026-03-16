'use client';

import React, { useState, useEffect } from 'react';
import { SplashLoader } from '@/components/ui/SplashLoader';

export function SplashScreenProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide loader after page is fully loaded
    const handleLoad = () => {
      // Add a slight delay for a smoother "reveal" effect
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1500);
      return () => clearTimeout(timer);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0F172A] transition-opacity duration-500">
          <SplashLoader />
          <div className="mt-8">
            <div className="glitch-wrapper">
              <span className="glitch-text text-xl">
                ESTABLISHING SECURE LINK...
                <span aria-hidden="true">ESTABLISHING SECURE LINK...</span>
                <span aria-hidden="true">ESTABLISHING SECURE LINK...</span>
              </span>
            </div>
          </div>
        </div>
      )}
      <div className={isLoading ? 'invisible' : 'visible'}>
        {children}
      </div>
    </>
  );
}
