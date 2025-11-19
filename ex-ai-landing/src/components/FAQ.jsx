import React, { useState, useEffect, useRef } from 'react';
import { Plus, Minus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FAQ = () => {
  const sectionRef = useRef(null);
  const faqsRef = useRef([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      faqsRef.current.forEach((faq, index) => {
        gsap.from(faq, {
          scrollTrigger: {
            trigger: faq,
            start: 'top bottom-=50',
            toggleActions: 'play none none reverse',
          },
          y: 50,
          opacity: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power3.out',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const faqs = [
    {
      question: 'How does Ex AI ensure the security of my emails?',
      answer: 'We take security seriously. Ex AI uses industry-standard AES-256 encryption for data at rest and TLS 1.3 for data in transit. We never store your email passwords - we use OAuth 2.0 for secure authentication with your email provider. Additionally, we are SOC 2 Type II certified and fully GDPR compliant.',
    },
    {
      question: 'Which email providers does Ex AI support?',
      answer: 'Ex AI currently supports Gmail, Google Workspace, Outlook, Microsoft 365, and Zoho Mail. We\'re constantly working to add support for more providers. If you need support for a specific provider, please contact our team.',
    },
    {
      question: 'Can I customize how Ex AI categorizes my emails?',
      answer: 'Absolutely! While our AI learns your preferences over time, you can also manually create custom categories, set rules, and adjust the AI\'s categorization to match your specific workflow. You have full control over how your emails are organized.',
    },
    {
      question: 'What happens to my data if I cancel my subscription?',
      answer: 'If you cancel your subscription, you can export all your data within 30 days. After that grace period, all your data is permanently deleted from our servers. We believe your data is yours, and we make it easy to take it with you.',
    },
    {
      question: 'How accurate is the AI at drafting replies?',
      answer: 'Our AI has been trained on millions of professional emails and achieves over 90% accuracy in matching your communication style. The more you use Ex AI, the better it gets at understanding your unique voice. You always have the option to review and edit any AI-generated response before sending.',
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required. You can explore all of Ex AI\'s capabilities and see how much time it can save you before making a commitment.',
    },
    {
      question: 'Can I use Ex AI on mobile devices?',
      answer: 'Yes, Ex AI works seamlessly on iOS and Android devices through our mobile-optimized web app. We also have native mobile apps in development that will be released soon with additional offline capabilities.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="py-20 lg:py-32 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Frequently Asked Questions</span>
          </h2>
          <p className="text-xl text-gray-400">
            Everything you need to know about Ex AI
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                ref={(el) => (faqsRef.current[index] = el)}
                className="glass rounded-xl overflow-hidden hover:shadow-glow-blue transition-all duration-300"
              >
                {/* Question */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors duration-200"
                >
                  <span className="text-lg font-semibold text-white pr-8">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0">
                    {isOpen ? (
                      <Minus size={24} className="text-blue-400" />
                    ) : (
                      <Plus size={24} className="text-gray-400" />
                    )}
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-5 text-gray-400 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center glass rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-3">
            Still have questions?
          </h3>
          <p className="text-gray-400 mb-6">
            Our support team is here to help you get started
          </p>
          <button className="px-8 py-3 bg-gradient-primary rounded-lg text-white font-semibold hover:shadow-glow-blue transition-all duration-300 hover:scale-105">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
