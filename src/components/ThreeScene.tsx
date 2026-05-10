import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface SceneProps {
  isActive: boolean;
  onInit: (container: HTMLDivElement) => {
    animate: (time: number) => void;
    dispose: () => void;
    onResize: (width: number, height: number) => void;
  };
}

export const ThreeScene: React.FC<SceneProps> = ({ isActive, onInit }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<{
    animate: (time: number) => void;
    dispose: () => void;
    onResize: (width: number, height: number) => void;
  } | null>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    if (containerRef.current && !engineRef.current) {
      engineRef.current = onInit(containerRef.current);
    }

    const handleResize = () => {
      if (containerRef.current && engineRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        engineRef.current.onResize(clientWidth, clientHeight);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [onInit]);

  useEffect(() => {
    const animate = (time: number) => {
      if (isActive && engineRef.current) {
        engineRef.current.animate(time);
      }
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameRef.current);
    };
  }, [isActive]);

  useEffect(() => {
    return () => {
      if (engineRef.current) {
        engineRef.current.dispose();
        engineRef.current = null;
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-none" />;
};
