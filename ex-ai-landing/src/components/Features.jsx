import React, { useEffect, useRef } from 'react';
import { Brain, Mail, CloudCog, Mic, BarChart3, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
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
          y: 100,
          opacity: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'power3.out',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: Brain,
      title: 'Smart Email Categorization',
      description: 'AI automatically organizes your emails into meaningful categories, saving you hours of manual sorting.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Zap,
      title: 'AI Draft Replies in Your Voice',
      description: 'Generate personalized email responses that match your unique communication style and tone.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: CloudCog,
      title: 'Multi-Provider Support',
      description: 'Seamlessly connect Gmail, Outlook, Zoho, and other major email providers in one unified platform.',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Mic,
      title: 'Voice Features',
      description: 'Listen to your emails on the go or dictate responses hands-free with advanced voice recognition.',
      gradient: 'from-pink-500 to-purple-500',
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Gain insights into your email patterns, response times, and productivity metrics with visual analytics.',
      gradient: 'from-blue-500 to-purple-500',
    },
    {
      icon: Mail,
      title: 'Priority Inbox',
      description: 'AI identifies and highlights important emails so you never miss critical communications.',
      gradient: 'from-cyan-500 to-pink-500',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="features"
      className="py-20 lg:py-32 relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-primary opacity-10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-accent opacity-10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to master your inbox and boost productivity
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                ref={(el) => (cardsRef.current[index] = el)}
                className="glass rounded-2xl p-8 hover:scale-105 transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={28} className="text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Glow effect on hover */}
                <div className={`absolute -inset-1 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
