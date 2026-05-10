import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Section } from './components/Section';
import { CardGallery } from './components/CardGallery';
import momAndMeImg from './assets/mom-and-me.jpg';
import {
  createPetalsScene,
  createCandleScene,
  createExplosionScene,
  createBookScene,
  createGlobeScene,
  createHeartScene
} from './lib/threeScenes';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [userName, setUserName] = useState("Mom");

  return (
    <div className="relative w-full">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-pink-500 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* SECTION 1: THE OPENING */}
      <Section id="opening" onInitScene={createPetalsScene} className="text-white">
        <motion.h1
          className="text-5xl md:text-8xl font-serif mb-6 leading-tight tracking-tight"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
        >
          For the woman who made me <span className="italic text-pink-400">everything</span>.
        </motion.h1>

        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-8"
        >
          <svg viewBox="0 0 24 24" className="w-16 h-16 fill-pink-500/40 blur-[1px]">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>

        <motion.div
          className="absolute bottom-10 flex flex-col items-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span className="text-[10px] uppercase tracking-[0.4em] mb-2 opacity-50">Scroll to begin</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-pink-500 to-transparent" />
        </motion.div>
      </Section>

      {/* SECTION 2: THE FIRST MEMORY */}
      <Section id="memory" onInitScene={createCandleScene} className="bg-black/40">
        <div className="max-w-2xl px-4">
          <p className="text-xl md:text-3xl font-serif italic leading-relaxed opacity-90 indent-8">
            Before words, there was your voice.
            Before steps, there was your hand.
            In the quiet of the night, your love was the light
            that told me the world was a safe place to be beautiful.
          </p>
        </div>
      </Section>

      {/* SECTION 3: THE ROLLERCOASTER DROP */}
      <Section id="joy" onInitScene={createExplosionScene} className="bg-pink-900/10">
        <div className="w-screen overflow-hidden py-6 md:py-10 border-y border-white/5 bg-white/2 backdrop-blur-md mb-8 md:mb-12">
          <div className="scrolling-ticker flex items-center gap-6 md:gap-10 text-[10px] md:text-sm font-sans tracking-[0.3em] uppercase opacity-60">
            &bull; her laugh &bull; warm hands &bull; sunday mornings &bull; safety &bull; home &bull; her voice &bull; unconditional &bull; forever &bull; my first home &bull; she chose me every day &bull; her laugh &bull; warm hands &bull; sunday mornings &bull; safety &bull; home &bull; her voice &bull; unconditional &bull; forever &bull; my first home &bull; she chose me every day
          </div>
        </div>

        <h2 className="text-3xl md:text-5xl font-serif mb-4 px-4">The rhythm of my heart.</h2>
        <p className="text-xs md:text-sm uppercase tracking-widest opacity-50 mb-8 md:mb-12">A collection of moments</p>

        <div className="px-4 w-full">
          <CardGallery />
        </div>
      </Section>

      {/* NEW SECTION: THE CINEMATIC MEMORY */}
      <Section id="photo-memory" className="bg-white/5">
        <div className="relative group max-w-sm w-full mx-auto px-4">
          <motion.div
            className="relative bg-white p-3 pb-12 shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500"
            whileInView={{ scale: [0.9, 1], rotate: [-5, -2] }}
          >
            <div className="relative aspect-square overflow-hidden bg-gray-200">
              <img
                src={momAndMeImg}
                alt="Memory with Mom"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-pink-500/10 mix-blend-overlay" />
            </div>
            <div className="mt-4 flex flex-col items-center">
              <span className="font-script text-2xl text-gray-800">Love you always mom!</span>
            </div>
          </motion.div>

          <div className="mt-12 text-center">
            <p className="text-lg md:text-xl font-serif italic text-pink-200 opacity-80 px-6">
              "In your eyes, I always saw the person I hoped to become."
            </p>
          </div>
        </div>
      </Section>

      {/* SECTION: DO YOU REMEMBER */}
      <Section id="remember-when" className="bg-black/20">
        <div className="max-w-3xl w-full px-6">
          <motion.h2
            className="text-4xl md:text-6xl font-serif mb-16 italic text-pink-100"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            Do you remember...
          </motion.h2>

          <div className="space-y-12 text-left">
            {[
              "The way you used to check up on me even when i kept saying i am okay but you knew my heart more than anything?",
              "How you taught me that the biggest savour in life was Jesus Christ and i believe that with all my life but you will forever be my superwoman?",
              "That time we had endless debates everytime we had dinner and you will always have the last word we laugh until we go to sleep, these are my core memories with you?",
              "The quiet strength in your eyes when things got hard, telling me we'd be okay?",
              "When I was in grade 12 and you will literaly be halve awake  to keep making sure i was still okay, everytime when i was studying i could feel you around me and that was enough for me? "
            ].map((memory, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: index * 0.2 }}
                className="relative group p-6 rounded-2xl bg-white/5 border-l-2 border-pink-400/30 hover:border-pink-400 transition-colors"
              >
                <p className="text-lg md:text-2xl font-serif leading-relaxed opacity-80 group-hover:opacity-100">
                  "{memory}"
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 text-center opacity-40 font-script text-2xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.4 }}
          >
            And a thousand other moments only we know...
          </motion.div>
        </div>
      </Section>

      {/* SECTION 4: THE QUIET VALLEY */}
      <Section id="valley" onInitScene={createBookScene}>
        <div className="max-w-3xl px-4">
          <motion.p
            className="text-3xl md:text-6xl font-serif italic leading-tight mb-8 md:mb-12"
          >
            "She didn't just raise me. <br className="hidden md:block" />
            She became the <span className="text-pink-300">ground I stand on</span>."
          </motion.p>
          <div className="w-12 h-[1px] bg-white/30 mx-auto mb-10" />
          <p className="text-[10px] md:text-sm font-sans uppercase tracking-[0.4em] opacity-40">Chapter 1 &bull; The Infinite Story</p>
        </div>
      </Section>

      {/* SECTION 5: THE CLIMB */}
      <Section id="world" onInitScene={createGlobeScene} className="bg-blue-950/20">
        <h2 className="text-5xl md:text-7xl font-serif mb-6">My whole world.</h2>
        <p className="text-xl md:text-2xl font-script text-pink-300 mb-8">My every world.</p>
        <div className="grid grid-cols-3 gap-8 mt-12 opacity-40">
          <div className="flex flex-col items-center">
            <span className="text-lg font-serif">Past</span>
            <div className="w-8 h-[1px] bg-white mt-2" />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-lg font-serif">Present</span>
            <div className="w-8 h-[1px] bg-white mt-2" />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-lg font-serif">Future</span>
            <div className="w-8 h-[1px] bg-white mt-2" />
          </div>
        </div>
      </Section>

      {/* SECTION 6: THE GRAND FINALE */}
      <Section id="finale" onInitScene={createHeartScene}>
        <motion.div
          className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-16 rounded-3xl max-w-2xl mx-4 mt-[20vh] md:mt-[30vh]"
          whileHover={{ scale: 1.02 }}
        >
          <h3 className="text-xl md:text-2xl font-serif italic mb-6 text-pink-400">Dearest Mom,</h3>
          <p className="text-base md:text-xl font-serif leading-relaxed mb-8 opacity-80">
            No words will ever be enough. But I hope this moment — right here, right now —
            lets you feel even 1% of what you mean to me. You are the architect of my soul
            and the silent strength in my every breath.
          </p>
          <p className="text-lg md:text-2xl font-serif">
            Happy Mother's Day. <br />
            <span className="italic">I love you beyond every universe.</span>
          </p>
          <div className="mt-8 md:mt-12 flex justify-end">
            <span className="font-script text-2xl md:text-3xl">Forever yours.</span>
          </div>
        </motion.div>
      </Section>

      {/* SECTION 7: THE LANDING */}
      <Section id="landing" className="bg-black">
        <motion.div className="flex flex-col items-center">
          <h1 className="text-8xl md:text-[12rem] font-serif tracking-tighter mb-4 opacity-20">
            {userName}
          </h1>

          <div className="relative w-32 h-32 mb-12">
            <motion.svg
              viewBox="0 0 100 100"
              className="w-full h-full stroke-pink-500 fill-none"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 3, ease: "easeInOut" }}
            >
              <path d="M50,90 C50,90 20,60 20,40 C20,20 40,10 50,30 C60,10 80,20 80,40 C80,60 50,90 50,90" strokeWidth="1" />
              <path d="M50,90 L50,100" strokeWidth="1" />
              <path d="M50,70 Q30,60 20,70" strokeWidth="0.5" opacity="0.3" />
            </motion.svg>
          </div>

          <p className="text-xs uppercase tracking-[0.5em] opacity-40 mb-2">Made with every piece of my heart</p>
          <div className="text-2xl">💗</div>
        </motion.div>
      </Section>
    </div>
  );
}
