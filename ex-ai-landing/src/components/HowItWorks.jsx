import React, { useEffect, useRef } from 'react';
import { Link2, Brain, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HowItWorks = () => {
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepsRef.current.forEach((step, index) => {
        gsap.from(step, {
          scrollTrigger: {
            trigger: step,
            start: 'top bottom-=100',
            toggleActions: 'play none none reverse',
          },
          x: index % 2 === 0 ? -100 : 100,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      number: '01',
      icon: Link2,
      title: 'Connect Email Account',
      description: 'Securely link your Gmail, Outlook, or Zoho account in just a few clicks. We use industry-standard encryption to protect your data.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      number: '02',
      icon: Brain,
      title: 'AI Learns Your Communication Style',
      description: 'Our advanced AI analyzes your email patterns, writing style, and preferences to provide personalized assistance.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      number: '03',
      icon: CheckCircle,
      title: 'Enjoy a Perfectly Organized Inbox',
      description: 'Watch as Ex AI automatically categorizes emails, drafts responses, and helps you stay on top of what matters most.',
      gradient: 'from-cyan-500 to-blue-500',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-20 lg:py-32 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">How It Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get started in minutes with our simple three-step process
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-16 lg:space-y-24">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                ref={(el) => (stepsRef.current[index] = el)}
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Step Visual */}
                <div className="flex-1 w-full">
                  <div className="glass rounded-2xl p-8 lg:p-12 relative overflow-hidden group">
                    {/* Background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
                    
                    {/* Number indicator */}
                    <div className="absolute top-4 right-4 lg:top-8 lg:right-8">
                      <span className={`text-7xl lg:text-9xl font-bold bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent opacity-20`}>
                        {step.number}
                      </span>
                    </div>

                    {/* Icon */}
                    <div className="relative z-10">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon size={40} className="text-white" />
                      </div>
                    </div>

                    {/* Visual representation */}
                    <div className="relative z-10 mt-8 h-32 flex items-center justify-center">
                      <div className={`w-full h-2 bg-gradient-to-r ${step.gradient} rounded-full opacity-50`} />
                    </div>
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 w-full text-center lg:text-left">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <span className={`text-2xl font-bold bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent`}>
                      Step {step.number}
                    </span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <button className="px-8 py-4 bg-gradient-primary rounded-lg text-white font-semibold text-lg hover:shadow-glow-blue transition-all duration-300 hover:scale-105">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
