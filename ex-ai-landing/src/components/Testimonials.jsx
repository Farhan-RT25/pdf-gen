import React, { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top bottom-=100',
            toggleActions: 'play none none reverse',
          },
          y: 80,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.15,
          ease: 'power3.out',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CEO, TechFlow Inc.',
      company: 'TechFlow',
      quote: 'Ex AI has completely transformed how I manage my inbox. What used to take me 2 hours a day now takes 15 minutes. The AI really understands my communication style.',
      rating: 5,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Michael Rodriguez',
      role: 'VP of Operations, CloudScale',
      company: 'CloudScale',
      quote: 'The multi-provider support is a game-changer. I can manage all my business emails from one place, and the AI categorization is incredibly accurate.',
      rating: 5,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Emily Thompson',
      role: 'Founder, StartupHub',
      company: 'StartupHub',
      quote: 'As a founder, time is my most valuable asset. Ex AI helps me focus on what matters by automatically handling routine email management. Highly recommended!',
      rating: 5,
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      name: 'David Park',
      role: 'Executive Director, InnovateLabs',
      company: 'InnovateLabs',
      quote: 'The voice features are fantastic for when I\'m on the go. I can listen to emails during my commute and dictate quick responses. It\'s like having a personal assistant.',
      rating: 5,
      gradient: 'from-pink-500 to-purple-500',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-20 lg:py-32 relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-primary opacity-10 blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-gradient-accent opacity-10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">What Our Users Say</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join thousands of professionals who have transformed their email workflow
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="glass rounded-2xl p-8 hover:scale-105 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Quote icon */}
                <div className="mb-6">
                  <Quote size={40} className="text-blue-500 opacity-50" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>

                {/* Profile */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold text-lg`}>
                    {testimonial.name.charAt(0)}
                  </div>

                  {/* Details */}
                  <div>
                    <h4 className="text-white font-semibold">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Glow effect */}
              <div className={`absolute -inset-1 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`} />
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Active Users', value: '10,000+' },
            { label: 'Emails Processed', value: '5M+' },
            { label: 'Time Saved', value: '50K+ hrs' },
            { label: 'Satisfaction', value: '98%' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
