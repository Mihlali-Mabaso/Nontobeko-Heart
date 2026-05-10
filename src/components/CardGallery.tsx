import React from 'react';
import { motion } from 'motion/react';

const icons = [
  { p: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z", t: "Unconditional Love" },
  { p: "M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z", t: "Her Lullabies" },
  { p: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z", t: "Her Wisdom" },
  { p: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z", t: "My First Home" }
];

export const CardGallery = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full mt-20">
      {icons.map((icon, i) => (
        <motion.div
          key={i}
          whileHover={{ rotateY: 180 }}
          transition={{ duration: 0.6 }}
          className="relative h-48 [perspective:1000px] cursor-pointer"
        >
          <div className="relative w-full h-full text-center transition-all duration-500 [transform-style:preserve-3d] shadow-xl rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center p-6">
            <div className="absolute inset-0 flex flex-col items-center justify-center [backface-visibility:hidden]">
              <svg viewBox="0 0 24 24" className="w-12 h-12 fill-pink-400 mb-4">
                <path d={icon.p} />
              </svg>
              <span className="text-xs font-sans tracking-widest uppercase opacity-70">{icon.t}</span>
            </div>
            <div className="absolute inset-0 h-full w-full rounded-2xl bg-pink-500/20 px-6 flex items-center justify-center text-white [transform:rotateY(180deg)] [backface-visibility:hidden]">
              <p className="text-sm font-serif italic">Always there.</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
