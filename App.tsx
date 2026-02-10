
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Zap, 
  Target, 
  Users, 
  Wallet, 
  ChevronDown, 
  MessageCircle, 
  ArrowRight, 
  PlayCircle,
  Menu,
  X as CloseIcon,
  Star,
  Clock,
  ShieldCheck,
  Award,
  Instagram,
  Youtube,
  Linkedin,
  Twitter
} from 'lucide-react';
import { PRICING_PLANS, TESTIMONIALS, FAQS, BUSINESS_NAME } from './constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-lg mr-2 overflow-hidden flex items-center justify-center p-1">
              {/* Assuming the logo file is uploaded as logo.png. Using an inline SVG-like placeholder if image loading fails */}
              <img 
                src="https://raw.githubusercontent.com/wavegfx/assets/main/logo.png" 
                alt="WaveGFX Logo" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://api.dicebear.com/7.x/initials/svg?seed=WG&backgroundColor=6366f1";
                }}
              />
            </div>
            <span className={`text-2xl font-bold font-['Poppins'] tracking-tight ${scrolled ? 'text-gray-900' : 'text-gray-900'}`}>{BUSINESS_NAME}</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('how-it-works')} className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">How it Works</button>
            <button onClick={() => scrollToSection('why-us')} className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Why Us</button>
            <button onClick={() => scrollToSection('pricing')} className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Pricing</button>
            <button onClick={() => scrollToSection('faq')} className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">FAQ</button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg"
            >
              Get Started
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 p-2">
              {isOpen ? <CloseIcon className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full left-0 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
            <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left px-3 py-4 text-gray-600 border-b border-gray-50">How it Works</button>
            <button onClick={() => scrollToSection('why-us')} className="block w-full text-left px-3 py-4 text-gray-600 border-b border-gray-50">Why Us</button>
            <button onClick={() => scrollToSection('pricing')} className="block w-full text-left px-3 py-4 text-gray-600 border-b border-gray-50">Pricing</button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-left px-3 py-4 text-gray-600 border-b border-gray-50">FAQ</button>
            <div className="mt-4 px-3">
              <button 
                onClick={() => scrollToSection('pricing')}
                className="w-full bg-orange-500 text-white px-6 py-4 rounded-lg font-bold text-center"
              >
                Book Free Strategy Call
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const whatsappUrl = "https://wa.me/917389256464?text=Hi,%20I'm%20interested%20in%20your%20video%20editing%20services.%20Can%20you%20share%20more%20details?";

  return (
    <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-500 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        {/* Discount Badge */}
        <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full font-bold text-sm mb-8 animate-float shadow-sm border border-green-200">
          <span className="mr-2">🔥</span> Limited Time: Save Up to ₹15,000/Month
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight max-w-5xl mx-auto">
          Get 15 Viral-Ready Videos Every Month — <span className="text-indigo-600">Without Hiring a Full-Time Editor</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          Cinema-grade editing, trending hooks, and lightning-fast delivery — so you can focus on creating content, not editing it.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
          <button 
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-xl shadow-indigo-200 transition-all hover:-translate-y-1 flex items-center justify-center"
          >
            Book Your Free Strategy Call
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
          
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-8 py-5 rounded-xl font-bold text-lg shadow-xl shadow-green-100 transition-all hover:-translate-y-1 flex items-center justify-center"
          >
            <MessageCircle className="mr-2 w-6 h-6" />
            Get Quote on WhatsApp
          </a>
        </div>

        {/* Trust Elements */}
        <div className="flex flex-wrap justify-center gap-6 text-gray-500 font-medium">
          <div className="flex items-center"><CheckCircle2 className="text-green-500 w-5 h-5 mr-2" /> 500+ Videos Delivered</div>
          <div className="flex items-center"><CheckCircle2 className="text-green-500 w-5 h-5 mr-2" /> 50+ Creators</div>
          <div className="flex items-center"><CheckCircle2 className="text-green-500 w-5 h-5 mr-2" /> 4.9★ Average Rating</div>
        </div>

        {/* Hero Image / Video Placeholder */}
        <div className="mt-16 relative mx-auto max-w-5xl rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
          <img src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200" alt="Video Editing Work" className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-center justify-center group cursor-pointer">
             <div className="bg-white/90 p-6 rounded-full shadow-2xl transition-transform duration-300 group-hover:scale-110">
                <PlayCircle className="text-indigo-600 w-12 h-12" />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section id="social-proof" className="py-20 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900">Trusted by Creators Just Like You</h2>
        
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-4 text-orange-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-gray-700 italic mb-8">"{t.quote}"</p>
              <div className="flex items-center">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full mr-4 border-2 border-indigo-100" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.platform} ({t.subs})</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="bg-indigo-600 rounded-3xl p-10 md:p-14 text-white flex flex-col md:flex-row items-center justify-around gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-black mb-2">2,000+</div>
            <div className="text-indigo-100 uppercase tracking-widest font-semibold text-sm">Videos Edited</div>
          </div>
          <div className="hidden md:block w-px h-16 bg-indigo-500/50"></div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-black mb-2">50+</div>
            <div className="text-indigo-100 uppercase tracking-widest font-semibold text-sm">Active Clients</div>
          </div>
          <div className="hidden md:block w-px h-16 bg-indigo-500/50"></div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-black mb-2">4.9★</div>
            <div className="text-indigo-100 uppercase tracking-widest font-semibold text-sm">Customer Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const PASSection = () => {
  const painPoints = [
    "Your editor constantly misses deadlines",
    "Edits feel outdated, not matching trending styles",
    "You waste 5+ hours giving feedback on revisions",
    "Inconsistent quality is killing your engagement"
  ];

  const steps = [
    {
      num: "1",
      title: "Share Your Footage",
      desc: "Upload to Google Drive or send via WeTransfer. Just dump it, we'll handle the rest."
    },
    {
      num: "2",
      title: "We Edit in 24-48 Hours",
      desc: "Get trending hooks, smooth transitions, and optimized pacing within hours, not days."
    },
    {
      num: "3",
      title: "Approve & Post",
      desc: "Multiple revision rounds included. Once approved, you're ready to hit viral status."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 scroll-mt-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">Tired of These <span className="text-red-500 underline decoration-2 underline-offset-8">Editing Nightmares?</span></h2>
            <div className="space-y-6">
              {painPoints.map((point, i) => (
                <div key={i} className="flex items-start bg-red-50 p-4 rounded-xl border border-red-100">
                  <XCircle className="text-red-500 w-6 h-6 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-lg font-medium text-red-900">{point}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-indigo-50 rounded-3xl p-8 md:p-12 border border-indigo-100 shadow-sm">
            <h3 className="text-2xl font-bold mb-6 text-indigo-900">The Solution Is Here</h3>
            <p className="text-xl text-indigo-800 leading-relaxed font-medium">
              We Built a System That Guarantees High-Retention Edits — Every Single Time. No more babysitting editors or settling for mediocre quality.
            </p>
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-600 text-lg">Streamlined process designed for busy creators.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-indigo-100 -z-10"></div>
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-black mx-auto mb-8 shadow-xl border-8 border-white">
                {step.num}
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-900">{step.title}</h4>
              <p className="text-gray-600 leading-relaxed text-lg">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 bg-gray-50 scroll-mt-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black mb-6">Choose Your Growth Plan</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Save up to ₹20,000/month with our limited-time pricing. No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {PRICING_PLANS.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative flex flex-col bg-white rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
                plan.highlight 
                ? 'border-4 border-indigo-600 shadow-2xl scale-105 z-10' 
                : 'border border-gray-200 shadow-md'
              }`}
            >
              {plan.highlight && (
                <div className="bg-indigo-600 text-white py-3 text-center text-sm font-black uppercase tracking-widest">
                  ⭐ BEST FOR MOST USERS
                </div>
              )}
              
              <div className="p-8 pb-0">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${plan.highlight ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                    {plan.badge}
                  </span>
                  <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-black">
                    {plan.savings}
                  </div>
                </div>
                <h3 className="text-2xl font-black mb-4">{plan.name}</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-gray-400 line-through text-xl mr-2">₹{plan.originalPrice}</span>
                  <span className="text-4xl font-black text-gray-900">₹{plan.discountPrice}</span>
                  <span className="text-gray-500 ml-1">/mo</span>
                </div>
              </div>

              <div className="px-8 flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className={`text-gray-700 ${feature.isBold ? 'font-bold text-gray-900' : ''}`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 pt-0">
                <div className="text-center text-sm text-gray-500 font-bold mb-6 uppercase tracking-widest">
                  Best for: {plan.bestFor}
                </div>
                <button 
                  className={`w-full py-5 rounded-2xl font-black text-lg shadow-lg transition-all ${
                    plan.highlight 
                    ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-200' 
                    : 'bg-gray-900 hover:bg-black text-white'
                  }`}
                >
                  Choose {plan.name.charAt(0) + plan.name.slice(1).toLowerCase()}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-20 overflow-x-auto bg-white rounded-3xl border border-gray-200 shadow-xl p-8">
          <h3 className="text-2xl font-bold mb-10 text-center">Plan Comparison</h3>
          <table className="w-full text-left min-w-[700px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-4 font-bold text-gray-400 uppercase text-xs">Feature</th>
                <th className="py-4 font-bold text-gray-900">Essentials</th>
                <th className="py-4 font-bold text-indigo-600">Growth</th>
                <th className="py-4 font-bold text-gray-900">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <tr><td className="py-5 font-medium">Short-form videos</td><td className="py-5">12</td><td className="py-5">15</td><td className="py-5">15</td></tr>
              <tr><td className="py-5 font-medium">Long-form videos</td><td className="py-5">2 (8-10min)</td><td className="py-5">4 (10-15min)</td><td className="py-5">4 (10-15min)</td></tr>
              <tr><td className="py-5 font-medium">Hooks</td><td className="py-5">Custom</td><td className="py-5">Optimized</td><td className="py-5">Optimized</td></tr>
              <tr><td className="py-5 font-medium">Editing level</td><td className="py-5">Standard</td><td className="py-5 font-bold">Advanced</td><td className="py-5 font-bold">Cinema-grade</td></tr>
              <tr><td className="py-5 font-medium">Delivery time</td><td className="py-5">48 hours</td><td className="py-5 font-bold">36 hours</td><td className="py-5 font-bold">24 hours</td></tr>
              <tr><td className="py-5 font-medium">Revisions</td><td className="py-5">2 rounds</td><td className="py-5">3 rounds</td><td className="py-5 font-bold">Unlimited</td></tr>
              <tr><td className="py-5 font-medium">Support response</td><td className="py-5">24 hours</td><td className="py-5">12 hours</td><td className="py-5 font-bold">2 hours</td></tr>
              <tr><td className="py-5 font-medium">Performance analysis</td><td className="py-5">Basic</td><td className="py-5">Monthly</td><td className="py-5">Detailed</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <Clock className="w-10 h-10 text-orange-500" />,
      title: "Lightning-Fast Delivery",
      desc: "From 24 to 48 hours depending on your plan. Most editors take 5-7 days — we're built for speed without compromising quality."
    },
    {
      icon: <Award className="w-10 h-10 text-indigo-600" />,
      title: "Cinema-Grade Quality",
      desc: "Advanced color grading, trending hooks, and professional transitions. We don't just edit — we elevate your personal brand."
    },
    {
      icon: <Users className="w-10 h-10 text-indigo-600" />,
      title: "Dedicated Account Manager",
      desc: "One point of contact for all your projects. No miscommunication, seamless workflow, and someone who understands your voice."
    },
    {
      icon: <Wallet className="w-10 h-10 text-orange-500" />,
      title: "Transparent Pricing",
      desc: "Save up to ₹20,000/month. No surprise charges or hidden fees. Flat monthly subscription that scales with your growth."
    }
  ];

  return (
    <section id="why-us" className="py-24 scroll-mt-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-16">Why 50+ Creators Trust Us</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((r, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="mb-6 bg-gray-50 inline-block p-4 rounded-2xl">{r.icon}</div>
              <h4 className="text-xl font-black mb-4">{r.title}</h4>
              <p className="text-gray-600 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gray-50 scroll-mt-navbar">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-black text-center mb-16">Got Questions? We've Got Answers</h2>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-8 py-6 text-left flex justify-between items-center group"
              >
                <span className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{faq.question}</span>
                <ChevronDown className={`w-6 h-6 text-gray-400 transition-transform ${openIndex === i ? 'rotate-180 text-indigo-600' : ''}`} />
              </button>
              {openIndex === i && (
                <div className="px-8 pb-8 text-gray-600 leading-relaxed text-lg animate-in fade-in duration-300">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  const whatsappUrl = "https://wa.me/917389256464?text=Hi,%20I'm%20interested%20in%20your%20video%20editing%20services.%20Can%20you%20share%20more%20details?";

  return (
    <section className="py-24 bg-indigo-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-[100px] -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Ready to Transform Your Content?</h2>
        <p className="text-xl md:text-2xl text-indigo-100 mb-12 max-w-3xl mx-auto">
          Book a free 15-minute strategy call. We'll analyze your content and show you exactly how we can help you grow.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
          <button 
            className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-2xl shadow-orange-900/40 transition-all hover:scale-105"
          >
            Book Your Free Strategy Call
          </button>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-2 border-white/20 px-8 py-5 rounded-2xl font-black text-xl backdrop-blur-sm transition-all"
          >
            Quick Quote on WhatsApp
          </a>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-indigo-200 font-bold uppercase tracking-widest text-sm">
          <div className="flex items-center"><Clock className="w-5 h-5 mr-2 text-orange-400" /> Limited Time Offer: Save Up to ₹20,000/Month</div>
          <div className="flex items-center"><ShieldCheck className="w-5 h-5 mr-2 text-green-400" /> 30-Day Satisfaction Guarantee</div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-indigo-600 rounded-lg mr-2 overflow-hidden flex items-center justify-center p-1.5 shadow-lg shadow-indigo-900/20">
                <img 
                  src="https://raw.githubusercontent.com/wavegfx/assets/main/logo.png" 
                  alt="WaveGFX Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://api.dicebear.com/7.x/initials/svg?seed=WG&backgroundColor=6366f1";
                  }}
                />
              </div>
              <span className="text-2xl font-bold font-['Poppins'] text-white tracking-tight">{BUSINESS_NAME}</span>
            </div>
            <p className="text-lg mb-8 max-w-md leading-relaxed">
              Professional video editing service for creators who want to scale their personal brand without the stress of managing editors.
            </p>
            <div className="flex space-x-5">
              <a href="https://www.instagram.com/wavegfx__?igsh=eGZicWtvY2J0bGV3&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="https://youtube.com/@wavegfx-007?si=8K4QszL3DFHi61Zw" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="YouTube">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/imtiyaz-hussain-a90a931bb?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://x.com/imtiyaz7z?s=21" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" aria-label="X (Twitter)">
                <Twitter className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-white transition-colors">Home</button></li>
              <li><button onClick={() => document.getElementById('pricing')?.scrollIntoView({behavior: 'smooth'})} className="hover:text-white transition-colors">Pricing</button></li>
              <li><button onClick={() => document.getElementById('faq')?.scrollIntoView({behavior: 'smooth'})} className="hover:text-white transition-colors">Support</button></li>
              <li><button className="hover:text-white transition-colors">Case Studies</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm md:text-base">
              <li>Email: imtiyaaz9575451939@gmail.com</li>
              <li>WhatsApp: +91-7389256464</li>
              <li>Location: Jabalpur, India</li>
              <li>Hours: Mon-Fri, 10am - 7pm</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2026 {BUSINESS_NAME}. All rights reserved.</p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SocialProof />
      <PASSection />
      <PricingSection />
      <WhyChooseUs />
      <FAQSection />
      <FinalCTA />
      <Footer />
      
      {/* Floating WhatsApp CTA for Mobile */}
      <a 
        href="https://wa.me/917389256464"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 md:hidden bg-green-500 text-white p-4 rounded-full shadow-2xl animate-bounce"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  );
};

export default App;
