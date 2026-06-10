import React, { useState, useEffect } from 'react';
import { Agent, SecurityRecord } from './types';
import { PLANS, TESTIMONIALS } from './data';
import AgentDashboard from './components/AgentDashboard';
import QuantumVault from './components/QuantumVault';
import {
  Shield,
  Radio,
  Database,
  Cpu,
  Globe,
  Share2,
  Mail,
  ArrowRight,
  Terminal,
  Layers,
  Sparkles,
  Info,
  CheckCircle,
  X,
  Smartphone,
  ExternalLink,
  ChevronDown
} from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<'landing' | 'dashboard' | 'vault'>('landing');
  const [currentPlan, setCurrentPlan] = useState<'starter' | 'pro' | 'enterprise'>('pro');
  const [liveLatency, setLiveLatency] = useState<number>(0.002);
  const [showPlanBanner, setShowPlanBanner] = useState<boolean>(false);
  const [showContactModal, setShowContactModal] = useState<boolean>(false);
  const [contactFormStatus, setContactFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [deploymentProgress, setDeploymentProgress] = useState<number | null>(null);
  const [isDeploying, setIsDeploying] = useState<boolean>(false);

  // Helper to change views and scroll instantly to top to prevent scroll glitches
  const changeViewAndScroll = (view: 'landing' | 'dashboard' | 'vault') => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Lock body scroll of main page during fullscreen deployment overlay
  useEffect(() => {
    if (isDeploying) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isDeploying]);

  // Launch simulated secure DevOps deployment sequence lasting exactly 5-7s
  const triggerDeploymentAndLaunch = () => {
    // Force immediate scroll back to the absolute top coordinates before launch overlay
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.body.scrollTop = 0;
    if (document.documentElement) {
      document.documentElement.scrollTop = 0;
    }
    
    // Explicitly lock the page scrolls immediately to avoid any scrolling glitches
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    
    setDeploymentProgress(0);
    setIsDeploying(true);
  };

  useEffect(() => {
    if (!isDeploying) return;

    const startTime = Date.now();
    const duration = 5800; // Lasts exactly 5.8 seconds (lies perfectly in 5-7 seconds)

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progressPercent = Math.min(Math.floor((elapsed / duration) * 100), 100);
      
      setDeploymentProgress(progressPercent);

      if (progressPercent >= 100) {
        clearInterval(interval);
        
        // Stated timeout to reset the state back to loaded dashboard and reset scroll lock
        setTimeout(() => {
          setIsDeploying(false);
          setDeploymentProgress(null);
          setActiveView('dashboard');
          
          // Fully restore and unlock background scrolling
          document.body.style.overflow = '';
          document.documentElement.style.overflow = '';
          
          // Instantly reset the scroll layout to top coordinates of the dashboard
          window.scrollTo({ top: 0, behavior: 'instant' });
          document.body.scrollTop = 0;
          if (document.documentElement) {
            document.documentElement.scrollTop = 0;
          }
        }, 300); // Small delay to let user see 100% complete state
      }
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, [isDeploying]);

  // Dedicated hook to guarantee scroll resets to absolute top on view transitions and deployment state toggle
  useEffect(() => {
    const handleScrollReset = () => {
      window.scrollTo(0, 0);
      document.body.scrollTop = 0;
      if (document.documentElement) {
        document.documentElement.scrollTop = 0;
      }
    };

    // Run reset immediately
    handleScrollReset();

    // Cascading timeouts to fight off browser render/reflow race conditions
    const t1 = setTimeout(handleScrollReset, 10);
    const t2 = setTimeout(handleScrollReset, 50);
    const t3 = setTimeout(handleScrollReset, 150);
    const t4 = setTimeout(handleScrollReset, 300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [activeView, isDeploying]);

  // Slightly fluctuate live latency state in the footer to show live operations
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveLatency(0.001 + Math.random() * 0.002);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handlePlanSelect = (planId: 'starter' | 'pro' | 'enterprise') => {
    if (planId === 'enterprise') {
      setShowContactModal(true);
      return;
    }
    setCurrentPlan(planId);
    setShowPlanBanner(true);
    // Smooth transition to active workspace view instantly
    setTimeout(() => {
      triggerDeploymentAndLaunch();
    }, 1500);
    setTimeout(() => {
      setShowPlanBanner(false);
    }, 4500);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail) return;
    setContactFormStatus('sending');
    setTimeout(() => {
      setContactFormStatus('success');
      setTimeout(() => {
        setContactFormStatus('idle');
        setContactEmail('');
        setShowContactModal(false);
      }, 2000);
    }, 1500);
  };

  const scrollToSection = (id: string) => {
    setActiveView('landing');
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-sans overflow-x-hidden selection:bg-purple-500/30 flex flex-col justify-between">
      
      {/* Dynamic Plan Activation Banner */}
      {showPlanBanner && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className="bg-[#1c1b1b] border-2 border-purple-500/40 rounded-2xl p-4 shadow-[0_0_30px_rgba(139,92,246,0.3)] flex items-center gap-3 max-w-sm">
            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h5 className="font-sans text-sm text-white font-bold uppercase tracking-wider font-semibold">Plan Activated</h5>
              <p className="text-xs text-zinc-400 mt-1">Successfully switched to the {currentPlan.toUpperCase()} plan. Loading your active workspace...</p>
            </div>
          </div>
        </div>
      )}

      {/* Enterprise Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#1c1b1b] border border-white/10 rounded-3xl p-6 lg:p-8 max-w-lg w-full relative">
            <button
              onClick={() => setShowContactModal(false)}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono text-[10px] text-purple-400 uppercase tracking-widest font-bold">Enterprise Access</span>
            <h4 className="font-serif text-2xl text-white mt-1 mb-3">Talk to an Enterprise Expert</h4>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              Connect private datasets, deploy custom workflows, and establish isolated nodes for your entire team. Enter your coordinates below to connect with us in minutes.
            </p>

            {contactFormStatus === 'success' ? (
              <div className="py-8 text-center flex flex-col items-center justify-center gap-3">
                <CheckCircle className="w-12 h-12 text-emerald-400 animate-pulse" />
                <span className="font-mono text-sm text-emerald-400 uppercase tracking-widest font-bold font-semibold">Expert Channel Connected</span>
                <p className="text-xs text-zinc-400">Our solution architects are preparing your custom configuration...</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block font-mono text-[9px] text-zinc-400 uppercase tracking-widest mb-1.5">
                    Your Professional Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="architect@domain.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    required
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[9px] text-zinc-400 uppercase tracking-widest mb-1.5">
                      Expected Team Size
                    </label>
                    <select className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-zinc-300 focus:outline-none">
                      <option>10 - 50 Active Agents</option>
                      <option>50 - 200 Active Agents</option>
                      <option>200+ Enterprise Agents</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] text-zinc-400 uppercase tracking-widest mb-1.5">
                      Security Level
                    </label>
                    <select className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-zinc-300 focus:outline-none">
                      <option>Standard Encryption</option>
                      <option>High Security Standard</option>
                      <option>Custom Security Keys</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={contactFormStatus === 'sending'}
                  className="w-full py-3.5 mt-2 rounded-full bg-white text-[#0a0a0b] font-mono text-xs font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  {contactFormStatus === 'sending' ? 'ESTABLISHING HANDSHAKE...' : 'REQUEST ENTERPRISE DEMO'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 1. NAVBAR - IMMERSION ACCELERATOR */}
      <nav id="main-navigation-panel" className="fixed top-0 left-0 right-0 z-40 flex justify-center items-center pointer-events-none px-4">
        <div className="pointer-events-auto bg-white/5 backdrop-blur-3xl rounded-full mt-6 mx-auto w-full max-w-4xl px-4 md:px-6 py-2.5 border border-white/10 shadow-2xl flex items-center justify-between gap-4 md:gap-8 transition-all">
          
          {/* Logo Brand */}
          <button
            id="nav-brand-logo"
            onClick={() => changeViewAndScroll('landing')}
            className="flex items-center gap-2 hover:scale-105 active:scale-95 transition-all text-left focus:outline-none cursor-pointer"
          >
            <img
              alt="ToMatrix Logo"
              className="h-6 w-6 object-contain"
              referrerPolicy="no-referrer"
              src="https://lh3.googleusercontent.com/aida/AP1WRLvvEk0xXn-weOBRPXYdDppk286e2SJiDJHKOAiELor4XB4FLGbCAjEaRdIW2I721k9UbHIUFLg_O-K5vSsJoCt7sJ_wySBIk0FWDoX5BcjArCAk1a89NHjkvaWam3mt6Rg32SKpv1rMDe5H8_P7TzOhOWZ0HI7mMCmMTO-mTlijL0LFLr6TArotN4j_EtoYKZmeElxWm2RbkPCfFKngWVaDZdi1w8rIsbwe6GUNUfGxpqhA3AUZwrTN948"
            />
            <span className="font-mono text-xs md:text-sm font-bold tracking-tighter text-white">AgentX</span>
          </button>

          {/* Navigation Links */}
          <div className="flex gap-1 md:gap-4 items-center">
            
            {/* Landing Navigation Trigger */}
            <button
              id="nav-link-models"
              onClick={() => {
                if (activeView !== 'landing') {
                  changeViewAndScroll('landing');
                  setTimeout(() => scrollToSection('bento-showcase-section'), 100);
                } else {
                  scrollToSection('bento-showcase-section');
                }
              }}
              className={`font-mono text-[10px] md:text-xs px-2.5 py-1 rounded-full transition-all focus:outline-none ${
                activeView === 'landing' ? 'text-white hover:bg-white/5' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Features
            </button>

            {/* Simulated Live System Link */}
            <button
              id="nav-link-networks"
              onClick={() => {
                if (activeView !== 'dashboard') {
                  triggerDeploymentAndLaunch();
                }
              }}
              className={`font-mono text-[10px] md:text-xs px-2.5 py-1 rounded-full transition-all flex items-center gap-1 focus:outline-none ${
                activeView === 'dashboard'
                  ? 'bg-purple-500/10 text-purple-400 font-bold border border-purple-500/20'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Terminal className="w-3 h-3 text-purple-400" />
              Agent Cockpit
            </button>

            {/* Simulated Cryptography Vault Link */}
            <button
              id="nav-link-vault"
              onClick={() => changeViewAndScroll('vault')}
              className={`font-mono text-[10px] md:text-xs px-2.5 py-1 rounded-full transition-all flex items-center gap-1 focus:outline-none ${
                activeView === 'vault'
                  ? 'bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Shield className="w-3 h-3 text-emerald-400" />
              Secret Vault
            </button>
          </div>

          {/* Primary Action Button */}
          <button
            id="nav-btn-deploy"
            onClick={() => {
              if (activeView !== 'dashboard') {
                triggerDeploymentAndLaunch();
              }
            }}
            className="bg-white text-[#0a0a0b] font-mono text-[10px] md:text-xs px-3.5 py-1.5 rounded-full hover:scale-105 active:scale-95 transition-all font-bold cursor-pointer"
          >
            Launch App
          </button>
        </div>
      </nav>

      {/* VIEWPORT CONTROLLER */}
      <main className="flex-1 w-full pt-28 pb-16 px-4 md:px-8 relative z-10 flex flex-col items-center">
        
        {/* Dynamic Transition Canvas Area */}
        {activeView === 'landing' && (
          <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
            
            {/* HERO MARKETING SECTION */}
            <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 md:px-8 py-12 overflow-hidden w-full">
              
              {/* Background elegant radial blur glow */}
              <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] lg:w-[900px] h-[300px] sm:h-[600px] lg:h-[900px] bg-purple-500/5 rounded-full blur-[140px] opacity-40"></div>
                <div className="absolute top-[20%] right-[10%] w-[200px] sm:w-[500px] h-[200px] sm:h-[500px] bg-emerald-500/5 rounded-full blur-[120px]"></div>
              </div>

              {/* Tagline Badge */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-emerald-400 uppercase font-semibold">
                    High-Speed AI Automation
                  </span>
                </div>

                {/* Main Immersive Title headings with advanced mobile scaling limits */}
                <h1 className="font-serif text-6xl sm:text-8xl md:text-9xl lg:text-[18vw] xl:text-[230px] leading-[0.85] font-extrabold tracking-tighter mb-8 chromatic-text select-none cursor-pointer">
                  AgentX
                </h1>

                {/* Subtitle description details simplified */}
                <p className="text-zinc-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-10 px-2 font-sans">
                  Deploy powerful autonomous AI agents that run at lightning speed. Orchestrate complex workflows, synchronize datasets, and secure your systems instantly with zero delay.
                </p>

                {/* Trigger Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md px-4">
                  <button
                    id="hero-btn-deploy-now"
                    onClick={() => triggerDeploymentAndLaunch()}
                    className="w-full sm:w-auto bg-white text-[#0a0a0b] px-8 py-4.5 rounded-full font-mono text-xs font-bold uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)] cursor-pointer"
                  >
                    Get Started with AgentX
                  </button>
                  <button
                    id="hero-btn-explore"
                    onClick={() => scrollToSection('bento-showcase-section')}
                    className="w-full sm:w-auto glass-card px-8 py-4.5 rounded-full font-mono text-zinc-300 text-xs font-medium hover:bg-white/10 transition-all cursor-pointer"
                  >
                    Browse Features
                  </button>
                </div>
              </div>

              {/* Bouncing navigation prompt arrow */}
              <button
                onClick={() => scrollToSection('bento-showcase-section')}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce opacity-40 hover:opacity-100 transition focus:outline-none"
                aria-label="Scroll to Bento Features"
              >
                <ChevronDown className="w-8 h-8" />
              </button>
            </section>

            {/* BENTO GRID COMPONENT IMPLEMENTED WITH 12 COLS FOR PERFECT GRID MATH */}
            <section id="bento-showcase-section" className="py-20 w-full scroll-mt-24 px-2">
              <div className="grid grid-cols-1 md:grid-cols-12 grid-rows-auto gap-6">
                
                {/* 1. Main Bento: Multi-Agent Orchestration */}
                <div
                  onClick={() => triggerDeploymentAndLaunch()}
                  className="md:col-span-6 md:row-span-2 glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group hover:border-[#8b5cf6]/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.1)] transition-all cursor-pointer min-h-[300px]"
                >
                  <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-15 transition-opacity pointer-events-none">
                    <Layers className="w-48 h-48 text-white" />
                  </div>
                  
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-purple-400">
                      <Radio className="w-6 h-6 animate-pulse" />
                    </div>
                    <span className="font-mono text-[9px] text-purple-400 border border-purple-500/20 bg-purple-500/5 px-2.5 py-1 rounded-full uppercase font-bold tracking-wide font-semibold">
                      Interactive Live Demo Included
                    </span>
                  </div>

                  <div className="relative z-10 text-left mt-12">
                    <h3 className="font-serif text-2xl md:text-3xl text-white font-semibold mb-3">Multi-Agent Orchestration</h3>
                    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed font-sans">
                      Coordinate multiple AI agents seamlessly with real-time speed. Run complex background tasks in parallel and see instant results.
                    </p>
                  </div>
                </div>

                {/* 2. Medium Bento: Secure Code Encryption */}
                <div
                  onClick={() => changeViewAndScroll('vault')}
                  className="md:col-span-6 md:row-span-1 glass-card rounded-3xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 group hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.08)] transition-all cursor-pointer text-left"
                >
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/5 border border-emerald-500/25 flex items-center justify-center shrink-0 group-hover:scale-110 transition-all text-emerald-400">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center h-full">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-sans text-lg text-white font-bold mb-1">Secure Code Encryption</h3>
                      <span className="font-mono text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded uppercase font-bold font-semibold">Tested Secure</span>
                    </div>
                    <p className="text-zinc-400 text-xs leading-normal font-sans">
                      Protect confidential API keys, database credentials, and passwords with secure encryption. Click here to safeguard your secret credentials.
                    </p>
                  </div>
                </div>

                {/* 3. Small Bento 1: Smart Long-Term Memory */}
                <div
                  onClick={() => triggerDeploymentAndLaunch()}
                  className="col-span-1 md:col-span-3 md:row-span-1 glass-card rounded-3xl p-6 flex flex-col justify-between gap-4 group hover:border-[#8b5cf6]/20 transition-all cursor-pointer text-left min-h-[180px]"
                >
                  <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 text-purple-400 w-fit group-hover:scale-105 transition">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm text-white font-bold uppercase tracking-wider mb-1">Smart Long-Term Memory</h3>
                    <p className="text-zinc-400 text-[11px] leading-normal font-sans">Equip your agents with secure persistent memory to remember user profiles and key parameters across active sessions.</p>
                  </div>
                </div>

                {/* 4. Small Bento 2: Lightning Fast Speed */}
                <div
                  onClick={() => triggerDeploymentAndLaunch()}
                  className="col-span-1 md:col-span-3 md:row-span-1 glass-card rounded-3xl p-6 flex flex-col justify-between gap-4 group hover:border-[#8b5cf6]/20 transition-all cursor-pointer text-left min-h-[180px]"
                >
                  <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 text-zinc-300 w-fit group-hover:scale-105 transition">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm text-white font-bold uppercase tracking-wider mb-1">Lightning Fast Speed</h3>
                    <p className="text-zinc-400 text-[11px] leading-normal font-sans">Execute heavy data workflows at scale with extreme speeds, boosting overall system capacity and productivity by 10x.</p>
                  </div>
                </div>

              </div>
            </section>

            {/* INTEGRATED STRATEGIC BANNER */}
            <section className="py-12 w-full px-2">
              <div className="rounded-[40px] bg-gradient-to-r from-zinc-900 via-zinc-950 to-[#141313] border border-white/5 p-8 md:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
                {/* Embedded decorative light radial map */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.06),transparent)] pointer-events-none"></div>
                
                <div className="relative z-10 max-w-2xl text-left">
                  <h2 className="font-serif text-3xl md:text-4xl text-white font-semibold leading-tight text-center lg:text-left">
                    Ready to build standard or <span className="italic font-normal text-purple-300">advanced agents</span>?
                  </h2>
                  <p className="text-zinc-400 text-xs sm:text-sm mt-3 leading-relaxed text-center lg:text-left font-sans">
                    Activate your workspace instantly. Join hundreds of team members driving modern, reliable automation securely.
                  </p>
                </div>

                <div className="relative z-10 shrink-0">
                  <button
                    id="banner-btn-initialize"
                    onClick={() => triggerDeploymentAndLaunch()}
                    className="bg-white text-[#0a0a0b] px-8 py-4 rounded-full font-mono text-xs font-bold uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] cursor-pointer"
                  >
                    Launch Your Dashboard
                  </button>
                </div>
              </div>
            </section>

            {/* TUNED FREQUENCY PRICING SECTION */}
            <section className="py-20 w-full px-2">
              <div className="text-center mb-12">
                <span className="font-mono text-[10px] text-purple-400 uppercase tracking-[0.2em] font-semibold">Flexible Value Plans</span>
                <h2 className="font-serif text-3xl md:text-4xl text-white font-semibold mt-2">Choose the Best Plan for Your Team</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch max-w-6xl mx-auto">
                {PLANS.map((plan) => {
                  const isPro = plan.id === 'pro';
                  const isActive = currentPlan === plan.id;
                  
                  return (
                    <div
                      key={plan.id}
                      className={`rounded-3xl p-8 flex flex-col justify-between text-left transition-all ${
                        isPro
                          ? 'bg-[#1c1b1b] border-2 border-purple-500/40 shadow-[0_0_40px_rgba(139,92,246,0.15)] relative scale-100 lg:scale-105 z-10'
                          : 'glass-card border border-white/5 opacity-80 hover:opacity-100'
                      }`}
                    >
                      {isPro && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-400 to-[#8b5cf6] text-[#0a0a0b] font-mono text-[9px] font-bold px-4 py-1 rounded-full uppercase tracking-widest font-semibold">
                          Most Popular
                        </div>
                      )}

                      <div className="mb-6">
                        <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">{plan.name}</span>
                        <div className="flex items-baseline mt-2 mb-1">
                          <span className="font-serif text-3xl md:text-4xl text-white font-bold">{plan.price}</span>
                          {plan.price !== 'Custom' && <span className="font-sans text-xs text-zinc-500 ml-1">/mo</span>}
                        </div>
                        <span className="font-mono text-[9px] text-[#8b5cf6] uppercase tracking-wide font-medium">
                          {plan.frequencyLabel}
                        </span>
                      </div>

                      <div className="border-t border-white/5 pt-6 flex-1 flex flex-col justify-between mb-8">
                        <ul className="space-y-3.5 font-sans text-xs text-zinc-300">
                          {plan.features.map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-center gap-2">
                              <span className="font-sans text-[11px] text-emerald-400 font-bold">&#x2713;</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        id={`btn-select-plan-${plan.id}`}
                        onClick={() => handlePlanSelect(plan.id as any)}
                        className={`w-full py-3 rounded-full font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center ${
                          isActive
                            ? 'bg-purple-600 text-white border border-purple-500 shadow-md animate-pulse'
                            : isPro
                            ? 'bg-white text-[#0a0a0b] hover:shadow-[0_0_20px_rgba(255,255,255,0.25)]'
                            : 'border border-white/10 hover:bg-white/5 text-zinc-300'
                        }`}
                      >
                        {isActive && plan.id !== 'enterprise' ? 'Active Plan' : plan.buttonText}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* TRUSTED ARCHITECTS SECTION */}
            <section className="py-20 w-full px-2 bg-gradient-to-b from-transparent to-[#0e0e0e]/20 rounded-3xl">
              <h2 className="font-serif text-3xl text-center text-white font-semibold mb-12">What Product Leaders Say</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {TESTIMONIALS.map((test) => (
                  <div
                    key={test.id}
                    className="glass-card p-6 md:p-8 rounded-3xl flex flex-col justify-between min-h-[220px] text-left hover:border-white/15 transition-all"
                  >
                    <p className="font-sans text-sm italic text-zinc-300 leading-relaxed mb-6">
                      {test.quote}
                    </p>
                    
                    <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-xs font-mono font-bold text-white shadow-inner font-semibold">
                        {test.initials}
                      </div>
                      <div>
                        <h4 className="font-mono text-xs text-white font-semibold">{test.name}</h4>
                        <span className="font-mono text-[9px] text-zinc-500 uppercase">{test.role}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

          </div>
        )}

        {/* ACTIVE COCKPIT WORKSPACE DASHBOARD VIEW */}
        {activeView === 'dashboard' && (
          <div className="w-full max-w-7xl mx-auto">
            
            {/* Header detail */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-4 mb-6">
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] text-[#8b5cf6] uppercase tracking-widest font-semibold bg-[#8b5cf6]/10 px-2.5 py-0.5 rounded border border-[#8b5cf6]/20">
                    Connected to Production
                  </span>
                  <span className="font-mono text-[9px] text-zinc-500">Plan: {currentPlan.toUpperCase()} Authorized</span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl text-white font-medium mt-1">AgentX Control Center</h2>
              </div>

              {/* View toggle helper */}
              <div className="flex items-center gap-2 mt-4 sm:mt-0 bg-white/5 p-1 rounded-xl border border-white/5">
                <button
                  id="tab-view-landing"
                  onClick={() => changeViewAndScroll('landing')}
                  className="px-4 py-1.5 font-mono text-[10px] text-zinc-400 hover:text-white rounded-lg transition"
                >
                  HOME SCREEN
                </button>
                <button
                  id="tab-view-vault"
                  onClick={() => changeViewAndScroll('vault')}
                  className="px-4 py-1.5 font-mono text-[10px] text-zinc-400 hover:text-white bg-white/5 border border-white/5 text-purple-400 rounded-lg transition-all"
                >
                  ENCRYPTION VAULT
                </button>
              </div>
            </div>

            {/* Embedded Active Dashboard component */}
            <AgentDashboard
              currentPlan={currentPlan}
              onUpgradeRequest={() => {
                changeViewAndScroll('landing');
                setTimeout(() => scrollToSection('bento-showcase-section'), 150);
              }}
            />
          </div>
        )}

        {/* ENCRYPTED VAULT COMPONENT VIEW */}
        {activeView === 'vault' && (
          <div className="w-full max-w-7xl mx-auto">
            
            {/* Header detail */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-white/5 pb-4 mb-6">
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest font-semibold bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                    Encrypted Session Connected
                  </span>
                  <span className="font-mono text-[9px] text-zinc-500">Protected Secret Keys</span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl text-white font-medium mt-1">Confidential Key Manager</h2>
              </div>

              {/* View toggle helper */}
              <div className="flex items-center gap-2 mt-4 sm:mt-0 bg-white/5 p-1 rounded-xl border border-white/5">
                <button
                  id="vault-tab-landing"
                  onClick={() => changeViewAndScroll('landing')}
                  className="px-4 py-1.5 font-mono text-[10px] text-zinc-400 hover:text-white rounded-lg transition"
                >
                  HOME SCREEN
                </button>
                <button
                  id="vault-tab-dashboard"
                  onClick={() => changeViewAndScroll('dashboard')}
                  className="px-4 py-1.5 font-mono text-[10px] text-zinc-400 hover:text-white bg-white/5 border border-white/5 text-emerald-400 rounded-lg transition-all"
                >
                  DASHBOARD
                </button>
              </div>
            </div>

            {/* Stored key-ring and input form */}
            <QuantumVault />
          </div>
        )}

      </main>

      {/* 6. IMMERSIVE CHROMATIC FOOTER */}
      <footer className="w-full pt-16 pb-8 px-6 md:px-12 bg-surface-container-lowest border-t border-white/5 relative overflow-hidden text-left mt-16 font-sans">
        
        {/* Background purple bottom glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[250px] bg-purple-500/5 blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 relative z-10">
          
          {/* Logo description Column */}
          <div className="lg:col-span-2 flex flex-col text-left">
            <button
              onClick={() => changeViewAndScroll('landing')}
              className="flex items-center gap-2 mb-4 hover:opacity-80 transition text-left focus:outline-none cursor-pointer"
            >
              <img
                alt="ToMatrix Logo"
                className="h-8 w-8 object-contain"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida/AP1WRLvvEk0xXn-weOBRPXYdDppk286e2SJiDJHKOAiELor4XB4FLGbCAjEaRdIW2I721k9UbHIUFLg_O-K5vSsJoCt7sJ_wySBIk0FWDoX5BcjArCAk1a89NHjkvaWam3mt6Rg32SKpv1rMDe5H8_P7TzOhOWZ0HI7mMCmMTO-mTlijL0LFLr6TArotN4j_EtoYKZmeElxWm2RbkPCfFKngWVaDZdi1w8rIsbwe6GUNUfGxpqhA3AUZwrTN948"
              />
              <span className="font-serif text-2xl text-white font-bold leading-none">ToMatrix</span>
            </button>
            <p className="text-zinc-400 text-xs max-w-sm mb-6 leading-relaxed">
              Empowering team collaboration with smart, fast, and fully secure autonomous AI agents.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 border border-white/10 rounded-full flex items-center justify-center hover:text-purple-300 hover:border-purple-300 transition-colors" title="Global Status">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 border border-white/10 rounded-full flex items-center justify-center hover:text-purple-300 hover:border-purple-300 transition-colors" title="Share Network">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 border border-white/10 rounded-full flex items-center justify-center hover:text-purple-300 hover:border-purple-300 transition-colors" title="Internal Communications">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

           {/* Directory Column */}
          <div>
            <h4 className="font-mono text-xs font-bold mb-4 uppercase tracking-wider text-white">Directory</h4>
            <ul className="space-y-2.5 font-sans text-xs text-zinc-400">
              <li>
                <button onClick={() => changeViewAndScroll('vault')} className="hover:text-purple-300 transition-colors focus:outline-none">
                  Key Encryption Vault
                </button>
              </li>
              <li>
                <button onClick={() => triggerDeploymentAndLaunch()} className="hover:text-purple-300 transition-colors focus:outline-none">
                  System Terminal Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => changeViewAndScroll('landing')} className="hover:text-purple-300 transition-colors focus:outline-none">
                  Flexible Pricing Plan
                </button>
              </li>
              <li>
                <a href="#main-navigation-panel" className="hover:text-purple-300 transition-colors">
                  Live System Latency
                </a>
              </li>
            </ul>
          </div>

          {/* Deployment Activation Column */}
          <div className="flex flex-col justify-between">
            <div>
              <h4 className="font-mono text-xs font-bold mb-4 uppercase tracking-wider text-white font-semibold">Deployment States</h4>
              <button
                id="footer-btn-deploy"
                onClick={() => triggerDeploymentAndLaunch()}
                className="bg-white text-[#0a0a0b] px-6 py-2.5 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider hover:scale-105 active:scale-95 transition-all text-center inline-block cursor-pointer shadow-md"
              >
                Launch Dashboard Now
              </button>
            </div>
            
            <div className="mt-6 flex flex-col gap-1.5">
              <p className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 uppercase tracking-wide font-bold font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-ping"></span>
                All Services Operational
              </p>
              <p className="text-[10px] font-mono text-zinc-500">
                Latency: <span className="text-zinc-300 font-semibold">{liveLatency.toFixed(4)} ms</span>
              </p>
            </div>
          </div>

        </div>

        {/* Fine-print copyright and terms */}
        <div className="max-w-7xl mx-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10 font-sans text-xs text-zinc-500">
          <p>© 2026 ToMatrix. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>

      </footer>

      {/* Immersive Terminal Deployment Overlay */}
      {deploymentProgress !== null && (
        <div className="fixed inset-0 bg-[#090809] z-50 flex flex-col items-center justify-center p-6 text-left selection:bg-purple-500/20">
          {/* Cyberpunk grid background pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,18,0.95)_1px,transparent_1px),linear-gradient(90deg,rgba(18,16,18,0.95)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-30"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.08),transparent_70%)] pointer-events-none"></div>

          <div className="relative z-10 w-full max-w-xl bg-[#121113] border border-purple-500/30 rounded-3xl p-6 md:p-8 shadow-[0_0_50px_rgba(139,92,246,0.15)] flex flex-col gap-6">
            
            {/* Header branding */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-ping"></div>
                <span className="font-mono text-xs text-purple-400 font-bold uppercase tracking-widest">ToMatrix Deployer v4.11</span>
              </div>
              <span className="font-mono text-[10px] text-zinc-500">SECURE HANDSHAKE MODE</span>
            </div>

            {/* Circular glowing progress indicator */}
            <div className="flex flex-col items-center justify-center py-6 gap-4">
              <div className="relative w-24 h-24 flex items-center justify-center">
                {/* Visual pulsating circles */}
                <div className="absolute inset-0 rounded-full border-2 border-purple-500/10 animate-pulse"></div>
                <div className="absolute inset-2 rounded-full border border-purple-500/20"></div>
                {/* Spinning loader */}
                <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="rgba(139, 92, 246, 0.1)"
                    strokeWidth="4"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="#a855f7"
                    strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - deploymentProgress / 100)}`}
                    className="transition-all duration-300"
                  />
                </svg>
                <span className="font-mono text-lg font-bold text-white tracking-tighter">
                  {deploymentProgress}%
                </span>
              </div>

              <div className="text-center">
                <h4 className="font-mono text-xs text-zinc-300 uppercase tracking-widest font-semibold">Orchestrating Workspace Node...</h4>
                <p className="text-[10px] text-zinc-500 mt-1">Please hold connection active for 5-10 seconds</p>
              </div>
            </div>

            {/* Terminal Live logs based on current progress */}
            <div className="bg-[#090809] border border-white/5 rounded-xl p-4 font-mono text-[10px] leading-relaxed text-zinc-400 min-h-[160px] flex flex-col justify-end gap-1.5 overflow-hidden">
              <div className="flex items-center gap-1.5 text-zinc-600">
                <span>$</span>
                <span>tomatrix-cli cluster-init --prod</span>
              </div>
              
              {deploymentProgress >= 5 && (
                <div className="flex items-center gap-1 text-emerald-400 text-[10px]">
                  <span className="font-bold">[SUCCESS]</span>
                  <span>INITIATING SECURE DEPLOYMENT PROTOCOLS...</span>
                </div>
              )}
              {deploymentProgress >= 15 && (
                <div className="flex items-center gap-1 text-emerald-400 text-[10px]">
                  <span className="font-bold">[SUCCESS]</span>
                  <span>RESOLVING TOMATRIX NETWORK INGRESS GATEWAYS...</span>
                </div>
              )}
              {deploymentProgress >= 30 && (
                <div className="flex items-center gap-1 text-emerald-400 text-[10px]">
                  <span className="font-bold">[SUCCESS]</span>
                  <span>PROVISIONING CLOUD RESOURCE CLUSTERS (6000mhz)...</span>
                </div>
              )}
              {deploymentProgress >= 45 && (
                <div className="flex items-center gap-1 text-emerald-400 text-[10px]">
                  <span className="font-bold">[SUCCESS]</span>
                  <span>ESTABLISHING ROTATING ENCRYPTED WORKSPACE COCKPITS...</span>
                </div>
              )}
              {deploymentProgress >= 60 && (
                <div className="flex items-center gap-1 text-emerald-400 text-[10px]">
                  <span className="font-bold">[SUCCESS]</span>
                  <span>SYNCHRONIZING SYNC FREQUENCIES AT ULTRALOW LIMITS...</span>
                </div>
              )}
              {deploymentProgress >= 75 && (
                <div className="flex items-center gap-1 text-purple-400 text-[10px]">
                  <span className="font-bold animate-pulse">[RUNNING]</span>
                  <span>AUTHENTICATING DEPLOYED MODEL PIPELINES & PARALLEL AGENTS...</span>
                </div>
              )}
              {deploymentProgress >= 90 && (
                <div className="flex items-center gap-1 text-zinc-500 text-[10px]">
                  <span className="font-bold">[PENDING]</span>
                  <span>TESTING LATENCY PATHS AND ENCRYPTION INTEGRITY...</span>
                </div>
              )}
              {deploymentProgress >= 100 && (
                <div className="flex items-center gap-1 text-emerald-400 text-[10px]">
                  <span className="font-bold">[COMPLETED]</span>
                  <span>HANDSHAKE ENUMERATED! REDIRECTING TO COCKPIT AREA...</span>
                </div>
              )}

              <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-purple-500 transition-all duration-300"
                  style={{ width: `${deploymentProgress}%` }}
                ></div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
