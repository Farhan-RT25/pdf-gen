import React, { useEffect, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const subheadingRef = useRef(null);
  const ctaRef = useRef(null);
  const blobRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(headlineRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        delay: 0.3,
      })
        .from(
          subheadingRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.5'
        )
        .from(
          ctaRef.current.children,
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.2,
          },
          '-=0.4'
        );

      // Blob animation
      gsap.to(blobRef.current, {
        rotate: 360,
        duration: 20,
        repeat: -1,
        ease: 'none',
      });

      gsap.to(blobRef.current, {
        scale: 1.1,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      id="hero"
    >
      {/* Background gradient blob */}
      <div
        ref={blobRef}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-accent opacity-30 blur-3xl rounded-full animate-gradient"
        style={{ transform: 'translate(50%, -50%)' }}
      />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-primary opacity-20 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1
            ref={headlineRef}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="gradient-text">AI-Powered</span>
            <br />
            Email Management
          </h1>

          {/* Subheading */}
          <p
            ref={subheadingRef}
            className="text-xl sm:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto"
          >
            Reclaim Hours Every Week with Intelligent Email Categorization
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="group px-8 py-4 bg-gradient-primary rounded-lg text-white font-semibold text-lg hover:shadow-glow-blue transition-all duration-300 hover:scale-105 flex items-center gap-2">
              Start Free Trial
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="group px-8 py-4 glass rounded-lg text-white font-semibold text-lg hover:shadow-glow-purple transition-all duration-300 hover:scale-105 flex items-center gap-2">
              <Play size={20} />
              See Demo
            </button>
          </div>

          {/* 3D Visual Element */}
          <div className="mt-20 relative">
            <div className="glass rounded-2xl p-8 max-w-4xl mx-auto transform hover:scale-105 transition-transform duration-500">
              <div className="relative aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-cyan-600/20">
                {/* Simulated dashboard preview */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center animate-pulse">
                      <span className="text-3xl font-bold">AI</span>
                    </div>
                    <p className="text-gray-400">Email Intelligence Dashboard</p>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-32 h-2 bg-gradient-primary rounded-full opacity-50" />
                <div className="absolute top-8 left-4 w-48 h-2 bg-gradient-accent rounded-full opacity-30" />
                <div className="absolute bottom-4 right-4 w-40 h-2 bg-gradient-primary rounded-full opacity-40" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-gradient-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
