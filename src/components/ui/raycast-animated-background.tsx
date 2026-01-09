"use client";

import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import UnicornScene from "unicornstudio-react";

export const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { ...windowSize, isClient };
};

export const RaycastAnimatedBackground = () => {
  const { width, height, isClient } = useWindowSize();

  // Don't render until client-side hydration is complete
  if (!isClient) {
    return (
      <div className={cn("flex flex-col items-center w-full h-full bg-black overflow-hidden")}>
        <div className="w-full h-full bg-gradient-to-br from-amber-900/30 via-yellow-800/20 to-amber-600/30 animate-pulse" />
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col items-center w-full h-full overflow-hidden")}>
        <div 
          className="w-full h-full"
          style={{
            filter: 'hue-rotate(25deg) saturate(1.4) brightness(1.1) contrast(1.1) sepia(0.4) saturate(1.6)',
          }}
        >
          <UnicornScene 
            production={true} 
            projectId="cbmTT38A0CcuYxeiyj5H" 
            width={width} 
            height={height} 
          />
        </div>
    </div>
  );
};
