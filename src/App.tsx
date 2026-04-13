/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, PerspectiveCamera } from '@react-three/drei';
import {
  Waves,
  MapPin,
  Shield,
  Heart,
  Check,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SurferModel from './components/SurferModel';

gsap.registerPlugin(ScrollTrigger);

function SurferScene() {
  const surferRef = useRef<any>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!surferRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#root',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    tl.to(surferRef.current.rotation, { y: Math.PI * 2, x: 0.2, duration: 1 })
      .to(surferRef.current.position, { x: 2, y: -0.5, duration: 1 }, 0)
      .to(surferRef.current.rotation, { z: 0.5, duration: 0.5 }, 0.5)
      .to(surferRef.current.position, { x: -2, y: 0.5, duration: 1 }, 1)
      .to(surferRef.current.rotation, { y: -Math.PI, duration: 1 }, 1);

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      <Canvas shadows gl={{ alpha: true, antialias: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={surferRef} scale={1.2}>
              <SurferModel />
            </group>
          </Float>
          <Environment preset="city" />
        </Suspense>

        <SceneUpdater surferRef={surferRef} mouse={mouse} />
      </Canvas>
    </div>
  );
}

function SceneUpdater({ surferRef, mouse }: { surferRef: any; mouse: any }) {
  useFrame(() => {
    if (surferRef.current) {
      surferRef.current.rotation.x += (mouse.current.y * 0.1 - surferRef.current.rotation.x) * 0.1;
      surferRef.current.rotation.y += (mouse.current.x * 0.1 - surferRef.current.rotation.y) * 0.1;
    }
  });
  return null;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="h-px w-8 bg-accent/60" />
      <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-accent">{children}</span>
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white font-sans font-light selection:bg-accent selection:text-white">
      <SurferScene />

      <nav className="fixed top-0 left-0 w-full p-6 md:p-8 flex justify-between items-center z-50 bg-gradient-to-b from-black/80 to-transparent">
        <a href="#" className="flex flex-col leading-none">
          <span className="font-display text-lg sm:text-xl tracking-tighter uppercase">Ajisurf</span>
          <span className="font-display text-lg sm:text-xl tracking-tighter uppercase">Arugambay</span>
        </a>

        <div className="hidden md:flex gap-10 text-[11px] font-normal uppercase tracking-[0.2em]">
          <a href="#philosophy" className="hover:text-accent transition-colors">
            Philosophy
          </a>
          <a href="#lessons" className="hover:text-accent transition-colors">
            Lessons
          </a>
          <a href="#pricing" className="hover:text-accent transition-colors">
            Pricing
          </a>
          <a href="#spots" className="hover:text-accent transition-colors">
            Spots
          </a>
        </div>

        <a
          href="#contact"
          className="text-[11px] font-medium uppercase tracking-[0.2em] border border-white/25 px-5 py-2.5 rounded-sm hover:bg-accent hover:border-accent transition-all"
        >
          Book
        </a>
      </nav>

      <main className="relative z-20">
        {/* Hero */}
        <section className="min-h-screen flex flex-col justify-end md:justify-center relative px-6 md:px-12 pt-28 pb-16 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.07]">
            <h1 className="font-display text-[22vw] md:text-[28vw] leading-none uppercase tracking-tighter text-white">
              Surf
            </h1>
          </div>

          <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-4">
            <div className="text-[10px] font-medium text-accent vertical-rl rotate-180 tracking-[0.35em]">
              Arugam Bay
            </div>
            <div className="w-px h-24 bg-white/10" />
          </div>

          <div className="relative z-30 max-w-3xl">
            <SectionLabel>Meet your instructor</SectionLabel>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase leading-[0.95] tracking-tight mb-8">
              Meet Your Surf Instructor in Arugam Bay
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-2xl mb-6">
              Surfing is more than a sport to me, it&apos;s a way of life, and the ocean is where I feel most alive.
            </p>
            <p className="text-white/55 text-sm md:text-base leading-relaxed max-w-2xl mb-10">
              With 10 years of surfing experience and 5 years of teaching experience, I focus on helping surfers of all
              levels build confidence, improve technique, and truly enjoy every moment in the water.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-accent px-10 py-4 rounded-[4px] font-medium uppercase tracking-[0.2em] text-xs glow-orange hover:scale-[1.02] transition-transform active:scale-95"
              >
                Book a lesson
              </a>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/35">
                From <span className="text-accent font-medium">$20</span> · small groups
              </span>
            </div>
          </div>

          <a
            href="#philosophy"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-accent transition-colors z-30"
            aria-label="Scroll to philosophy"
          >
            <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </a>
        </section>

        {/* Philosophy strip */}
        <section className="py-16 md:py-24 px-6 border-y border-white/[0.06] bg-white/[0.02]">
          <div className="max-w-6xl mx-auto text-center">
            <h3 className="font-display text-[12vw] sm:text-[10vw] md:text-[8vw] leading-[0.85] uppercase text-stroke select-none">
              Confidence
            </h3>
          </div>
        </section>

        <section id="philosophy" className="py-20 md:py-32 px-6 md:px-12 max-w-4xl mx-auto">
          <SectionLabel>Teaching philosophy</SectionLabel>
          <h3 className="font-display text-3xl md:text-4xl uppercase mb-8 tracking-tight">Simple, personal, clear</h3>
          <p className="text-white/70 leading-relaxed mb-6">
            My approach is simple: patient coaching, clear communication, and personalized guidance.
          </p>
          <p className="text-white/55 leading-relaxed mb-6">
            Every surfer is different, so each session is adapted to your level—whether you&apos;re standing on a board
            for the first time or learning to refine your turns on the wave.
          </p>
          <p className="text-white/55 leading-relaxed">
            From your first pop-up to riding clean waves at Arugam Bay point breaks, the goal is always progress with
            confidence and enjoyment.
          </p>
        </section>

        {/* Experience */}
        <section id="experience" className="py-20 md:py-28 px-6 md:px-12 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <SectionLabel>Experience in the water</SectionLabel>
              <ul className="space-y-4">
                {[
                  '10+ years surfing experience',
                  '5 years surf coaching experience',
                  'ISA-level structured teaching approach',
                  'Strong focus on ocean safety & lineup etiquette',
                ].map((item) => (
                  <li key={item} className="flex gap-4 text-white/75 leading-relaxed">
                    <Waves className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-sm border border-white/10 bg-white/[0.03] p-8 md:p-10">
              <Sparkles className="w-8 h-8 text-accent mb-4" />
              <h4 className="font-display text-2xl uppercase mb-4 tracking-tight">My mission</h4>
              <p className="text-white/70 leading-relaxed mb-4">
                My mission is to share the joy of surfing with people from all over the world and help them connect with
                the ocean in a meaningful way.
              </p>
              <p className="text-white/50 leading-relaxed text-sm">
                There is nothing more rewarding than seeing a student catch their first wave—it&apos;s a moment that
                changes everything, for both of us.
              </p>
            </div>
          </div>
        </section>

        {/* Lessons intro */}
        <section id="lessons" className="py-16 md:py-24 px-6 border-t border-white/[0.06]">
          <div className="max-w-4xl mx-auto text-center">
            <MapPin className="w-8 h-8 text-accent mx-auto mb-6 opacity-90" />
            <h3 className="font-display text-3xl md:text-5xl uppercase mb-6 tracking-tight">Surf Lessons in Arugam Bay</h3>
            <p className="text-white/65 leading-relaxed max-w-2xl mx-auto">
              If you&apos;re looking for surf lessons in Arugam Bay, Sri Lanka, or a private surf instructor in Arugam
              Bay, I offer safe, structured, and enjoyable coaching tailored to your level.
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-20 md:py-28 px-6 md:px-12 max-w-5xl mx-auto">
          <SectionLabel>Pricing</SectionLabel>
          <h3 className="font-display text-3xl md:text-4xl uppercase mb-12 md:mb-16 tracking-tight">Choose your session</h3>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <article className="group rounded-sm border border-white/12 bg-gradient-to-b from-white/[0.05] to-transparent p-8 md:p-10 flex flex-col hover:border-accent/40 transition-colors">
              <div className="text-[10px] font-medium uppercase tracking-[0.3em] text-accent mb-2">2:1</div>
              <h4 className="font-display text-2xl uppercase mb-4">Small Group Surf Lessons</h4>
              <p className="text-white/55 text-sm leading-relaxed mb-8 flex-grow">
                Learn with a partner or friend—just 2 students per instructor for better attention and faster progress.
              </p>
              <ul className="space-y-3 mb-8 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-white/60">Beginner</span>
                  <span className="font-medium text-accent">$20</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-white/60">Intermediate</span>
                  <span className="font-medium text-accent">$30</span>
                </li>
              </ul>
              <p className="text-[11px] text-white/40 uppercase tracking-wider">
                Perfect for: first-timers, couples, and friends looking for a fun, social surf experience.
              </p>
            </article>

            <article className="group rounded-sm border border-white/12 bg-gradient-to-b from-accent/10 to-transparent p-8 md:p-10 flex flex-col hover:border-accent/60 transition-colors">
              <div className="text-[10px] font-medium uppercase tracking-[0.3em] text-accent mb-2">1:1</div>
              <h4 className="font-display text-2xl uppercase mb-4">Private Surf Lessons</h4>
              <p className="text-white/55 text-sm leading-relaxed mb-8 flex-grow">
                One-on-one coaching for maximum focus and faster improvement.
              </p>
              <ul className="space-y-3 mb-8 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-white/60">Beginner</span>
                  <span className="font-medium text-accent">$30</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-white/60">Intermediate</span>
                  <span className="font-medium text-accent">$40</span>
                </li>
              </ul>
              <p className="text-[11px] text-white/40 uppercase tracking-wider">
                Perfect for: fast learners, solo travelers, and those wanting personalized guidance.
              </p>
            </article>
          </div>
        </section>

        {/* What's included */}
        <section id="included" className="py-20 md:py-24 px-6 md:px-12 max-w-4xl mx-auto border-t border-white/[0.06]">
          <SectionLabel>What&apos;s included</SectionLabel>
          <h3 className="font-display text-3xl uppercase mb-10 tracking-tight">Every lesson includes</h3>
          <ul className="grid sm:grid-cols-2 gap-4">
            {[
              'Surfboard',
              'Rash guard',
              'All essential surfing equipment',
              'Complimentary bottle of water',
              'ISA-qualified instruction',
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-white/75 py-3 border-b border-white/[0.06] sm:border-0"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check className="w-4 h-4" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Surf spots */}
        <section id="spots" className="py-20 md:py-32 px-6 md:px-12 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <SectionLabel>Surf spots & conditions</SectionLabel>
              <h3 className="font-display text-3xl md:text-4xl uppercase tracking-tight mb-6">Right wave, right day</h3>
              <p className="text-white/60 leading-relaxed">
                Lessons take place at the best surf spots in Arugam Bay, selected daily based on your level and wave
                conditions to ensure a safe and enjoyable experience.
              </p>
            </div>
            <div className="flex items-center gap-2 text-white/35 text-sm">
              <Shield className="w-4 h-4 text-accent" />
              <span>Safety-first lineup choices</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 md:gap-6">
            {['Point break', 'Beach break', 'Reef & lineup'].map((label, i) => (
              <figure
                key={label}
                className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10 bg-gradient-to-br from-white/[0.08] via-black to-accent/20 group"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[10px] uppercase tracking-[0.35em] text-white/25 group-hover:text-white/40 transition-colors">
                    Add photo
                  </span>
                </div>
                <figcaption className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                  <span className="text-xs font-medium uppercase tracking-wider text-white/80">{label}</span>
                  <span className="block text-[10px] text-white/35 mt-1">Arugam Bay · spot {i + 1}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-center text-[11px] text-white/35 uppercase tracking-[0.25em]">
            Replace placeholders with your surf point photography
          </p>
        </section>

        {/* Closing strip */}
        <section className="py-16 md:py-20 px-6 border-y border-white/[0.06] bg-white/[0.02]">
          <div className="max-w-6xl mx-auto text-center">
            <Heart className="w-10 h-10 text-accent mx-auto mb-6 opacity-80" />
            <h3 className="font-display text-[11vw] sm:text-[9vw] md:text-[7vw] leading-[0.85] uppercase text-[#333] select-none">
              Ocean
            </h3>
          </div>
        </section>

        {/* Contact / CTA */}
        <section id="contact" className="py-24 md:py-32 px-6 md:px-12 flex flex-col items-center text-center max-w-2xl mx-auto">
          <h3 className="font-display text-3xl md:text-4xl uppercase mb-6 tracking-tight">Ready to paddle out?</h3>
          <p className="text-white/50 text-sm mb-10 leading-relaxed">
            Message to book your session or ask about conditions—we&apos;ll match the day&apos;s waves to your level.
          </p>
          <a
            href="mailto:hello@example.com"
            className="border border-white/30 px-12 py-5 rounded-sm font-medium uppercase tracking-[0.25em] text-xs hover:bg-white hover:text-black transition-all"
          >
            Get in touch
          </a>
          <p className="mt-8 text-[10px] uppercase tracking-[0.35em] text-white/25">Arugam Bay · Sri Lanka</p>
        </section>
      </main>

      <footer className="relative z-20 pb-10 px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] uppercase tracking-[0.4em] text-white/20">
        <span>Ajisurfarugambay · Arugam Bay</span>
        <span>ISA-informed coaching</span>
      </footer>

      <div className="fixed bottom-8 left-8 text-[8px] uppercase tracking-[0.4em] opacity-20 z-50 pointer-events-none hidden md:block">
        LK
      </div>
    </div>
  );
}
