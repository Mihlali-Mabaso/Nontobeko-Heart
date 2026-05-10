import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ThreeScene } from './ThreeScene';

interface SectionProps {
  id: string;
  children: React.ReactNode;
  onInitScene?: (container: HTMLDivElement) => {
    animate: (time: number) => void;
    dispose: () => void;
    onResize: (width: number, height: number) => void;
  };
  className?: string;
  bgContainer?: boolean;
}

export const Section: React.FC<SectionProps> = ({ id, children, onInitScene, className = "", bgContainer = true }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3, once: false });

  return (
    <section
      id={id}
      ref={ref}
      className={`relative min-h-[100vh] w-full flex flex-col items-center justify-center overflow-hidden py-20 px-6 ${className}`}
    >
      {onInitScene && <ThreeScene isActive={isInView} onInit={onInitScene} />}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center"
      >
        {children}
      </motion.div>
    </section>
  );
};
