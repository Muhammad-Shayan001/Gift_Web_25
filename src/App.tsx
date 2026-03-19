/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Heart, Star, Sparkles, Gift, Music, Mail, Cake, ChevronDown } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Components ---

const FloatingParticles = () => {
  const particles = Array.from({ length: 30 });
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300/40"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            scale: Math.random() * 0.5 + 0.5,
            rotate: 0
          }}
          animate={{ 
            y: [null, '-120%'],
            rotate: 360,
            x: [null, (Math.random() - 0.5) * 20 + '%']
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 10
          }}
        >
          {i % 3 === 0 ? <Heart size={24} fill="currentColor" /> : i % 3 === 1 ? <Star size={18} fill="currentColor" /> : <Sparkles size={20} />}
        </motion.div>
      ))}
    </div>
  );
};

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "To the most loving and beautiful soul in my life...";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10"
      >
        <h1 className="text-6xl md:text-8xl font-bold text-pink-600 drop-shadow-lg mb-4 cursive">
          Happy Birthday, Mom ❤️
        </h1>
        <p className="text-xl md:text-2xl text-pink-500/80 font-light h-8">
          {text}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-1 h-6 bg-pink-500 ml-1 align-middle"
          />
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 animate-bounce text-pink-400"
      >
        <ChevronDown size={32} />
      </motion.div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-lavender/30 rounded-full blur-3xl" 
        />
      </div>
    </section>
  );
};

const MemoryTimeline = () => {
  const memories = [
    { title: "Endless Love", desc: "Your hugs are the safest place in the world.", icon: <Heart className="text-pink-500" /> },
    { title: "Guiding Light", desc: "Thank you for always showing me the right path.", icon: <Star className="text-gold" /> },
    { title: "Warmest Smile", desc: "Your laughter is the music of our home.", icon: <Sparkles className="text-lavender-600" /> },
    { title: "Strength & Grace", desc: "The strongest woman I know, with the kindest heart.", icon: <Gift className="text-peach-600" /> },
  ];

  return (
    <section className="py-24 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-pink-600 mb-16 cursive">
        Memories of Love
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {memories.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass p-8 rounded-3xl flex items-start gap-6 group cursor-default"
          >
            <div className="p-4 bg-white/50 rounded-2xl shadow-inner group-hover:scale-110 transition-transform">
              {m.icon}
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-pink-700 mb-2">{m.title}</h3>
              <p className="text-slate-600 leading-relaxed">{m.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const HeartfeltMessage = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 px-4 bg-white/40 relative overflow-hidden">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-pink-600 mb-12 cursive">A Special Message for You</h2>
        
        <div className="relative h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.2, opacity: 0, rotateY: 90 }}
                onClick={() => setIsOpen(true)}
                className="cursor-pointer group"
              >
                <div className="w-64 h-48 bg-pink-100 rounded-lg shadow-2xl border-2 border-pink-200 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-pink-50 to-transparent" />
                  <Mail size={64} className="text-pink-400 group-hover:scale-110 transition-transform" />
                  <div className="absolute bottom-4 right-4 animate-pulse">
                    <Sparkles size={20} className="text-gold" />
                  </div>
                </div>
                <p className="mt-6 text-pink-500 font-medium tracking-wide uppercase text-sm">Click to open</p>
              </motion.div>
            ) : (
              <motion.div
                key="message"
                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                className="glass p-10 rounded-3xl max-w-xl shadow-2xl relative"
              >
                <button 
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-pink-400 hover:text-pink-600 transition-colors"
                >
                  ✕
                </button>
                <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-light italic">
                  "Dear Mom, <br/><br/>
                  On your special day, I want to thank you for being my rock, my inspiration, and my best friend. 
                  Your love has shaped me into who I am today. You deserve all the happiness, laughter, and beauty 
                  the world has to offer. <br/><br/>
                  May your year be as bright and wonderful as your heart. <br/><br/>
                  Happy Birthday, Mom! I love you forever."
                </p>
                <div className="mt-8 flex justify-center gap-2 text-pink-500">
                  <Heart fill="currentColor" size={20} />
                  <Heart fill="currentColor" size={20} />
                  <Heart fill="currentColor" size={20} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Celebration = () => {
  const [wished, setWished] = useState(false);

  const handleWish = () => {
    setWished(true);
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <section className="py-32 px-4 text-center bg-gradient-to-b from-transparent to-pink-100/50">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="relative inline-block">
            <Cake size={120} className="text-pink-500 mx-auto mb-4" />
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute -top-4 left-1/2 -translate-x-1/2"
            >
              <Sparkles size={40} className="text-gold" />
            </motion.div>
          </div>
          <h2 className="text-4xl font-bold text-pink-600 cursive mt-6">Time to Celebrate!</h2>
        </motion.div>

        {!wished ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWish}
            className="bg-pink-500 hover:bg-pink-600 text-white px-10 py-4 rounded-full text-xl font-semibold shadow-lg shadow-pink-200 transition-colors flex items-center gap-3 mx-auto"
          >
            Make a Wish 🎉
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <p className="text-3xl font-bold text-pink-600 cursive">
              I love you forever, Mom ❤️
            </p>
            <p className="text-slate-500">May all your dreams come true today and always.</p>
            <motion.button
              onClick={() => setWished(false)}
              className="text-pink-400 underline text-sm"
            >
              Wish again?
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen relative">
      <FloatingParticles />
      
      <main className="relative z-10">
        <Hero />
        <MemoryTimeline />
        <HeartfeltMessage />
        <Celebration />
      </main>

      <footer className="py-12 text-center text-pink-400/60 text-sm">
        <p>Made with all the love in the world ❤️</p>
      </footer>
    </div>
  );
}
