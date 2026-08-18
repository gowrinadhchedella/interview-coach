import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, LogOut, Settings, User, Home, BookOpen, TrendingUp, Trophy, 
  Lock, Wallet, Bell, Moon, Sun, Play, Pause, StopCircle, Mic, Camera,
  Clock, BarChart3, Zap, Target, CheckCircle2, ArrowRight, ChevronRight,
  Search, Plus, Download, Share2, Lock as LockIcon, Unlock, Volume2
} from 'lucide-react';

// ============================================================================
// THEME & DESIGN TOKENS
// ============================================================================

const COLORS = {
  background: '#05060A',
  backgroundSecondary: '#080B14',
  backgroundTertiary: '#0B1020',
  card: '#0F1424',
  cardElevated: '#131A2E',
  border: 'rgba(255,255,255,0.08)',
  borderHover: 'rgba(255,255,255,0.15)',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  primary: '#3B82F6',
  primaryLight: '#60A5FA',
  indigo: '#6366F1',
  purple: '#8B5CF6',
  violet: '#A78BFA',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
};

const gradients = {
  primary: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 50%, #8B5CF6 100%)',
  glow: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)',
};

// ============================================================================
// 3D BACKGROUND COMPONENTS
// ============================================================================

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Base background */}
      <div className="absolute inset-0" style={{ backgroundColor: COLORS.background }} />
      
      {/* Radial glows */}
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
          top: '-10%',
          right: '10%',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)',
          bottom: '-10%',
          left: '5%',
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
      />
      
      {/* Subtle grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px),
            linear-gradient(0deg, rgba(59,130,246,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  );
};

// 3D Floating Orb for Hero
const FloatingOrb = () => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center"
      style={{ perspective: '1000px' }}
    >
      {/* Outer rings */}
      <motion.div
        className="absolute w-80 h-80 border border-blue-500/30 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          transform: `rotateX(${mousePosition.y * 20}deg) rotateY(${mousePosition.x * 20}deg)`,
        }}
      />
      
      {/* Middle ring */}
      <motion.div
        className="absolute w-64 h-64 border border-purple-500/20 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />

      {/* Core orb */}
      <motion.div
        className="absolute w-48 h-48 rounded-full blur-2xl"
        style={{
          background: gradients.primary,
          opacity: 0.6,
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Inner shine */}
      <motion.div
        className="absolute w-40 h-40 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
          border: '1px solid rgba(255,255,255,0.1)',
        }}
        animate={{
          scale: [1.05, 0.95, 1.05],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-blue-400 rounded-full"
          style={{
            opacity: 0.6,
          }}
          animate={{
            x: [0, Math.cos((i / 6) * Math.PI * 2) * 120, 0],
            y: [0, Math.sin((i / 6) * Math.PI * 2) * 120, 0],
          }}
          transition={{ duration: 6 + i, repeat: Infinity }}
        />
      ))}
    </div>
  );
};

// ============================================================================
// UI COMPONENTS
// ============================================================================

const NavBar = ({ onNavigate, currentPage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Product', 'How It Works', 'Features', 'Pricing', 'Progress'];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      style={{
        backgroundColor: scrolled
          ? 'rgba(5, 6, 10, 0.85)'
          : 'rgba(5, 6, 10, 0.5)',
        backdropFilter: 'blur(10px)',
        borderBottom: scrolled ? `1px solid ${COLORS.border}` : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <motion.button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.05 }}
        >
          <div
            className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white group-hover:shadow-lg transition-shadow"
            style={{
              background: gradients.primary,
              boxShadow: '0 0 20px rgba(59,130,246,0.3)',
            }}
          >
            iC
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-white font-bold text-sm">interview</span>
            <span className="text-blue-400 font-bold text-sm -mt-1">Coach</span>
          </div>
        </motion.button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.button
              key={item}
              onClick={() => onNavigate('landing')}
              className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
              whileHover={{ color: '#F8FAFC' }}
            >
              {item}
            </motion.button>
          ))}
        </div>

        {/* Right Section */}
        <div className="hidden md:flex items-center gap-4">
          <motion.button
            onClick={() => onNavigate('login')}
            className="text-gray-300 hover:text-white text-sm font-medium transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            Sign In
          </motion.button>
          <motion.button
            onClick={() => onNavigate('dashboard')}
            className="px-6 py-2 rounded-lg font-medium text-white text-sm"
            style={{
              background: gradients.primary,
              boxShadow: '0 0 20px rgba(59,130,246,0.3)',
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 30px rgba(59,130,246,0.5)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            Start Practicing
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <motion.button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2"
          whileTap={{ scale: 0.95 }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-4 space-y-2"
          >
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  onNavigate('landing');
                  setMobileOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded transition-colors"
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate('login');
                setMobileOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded transition-colors"
            >
              Sign In
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// Premium Card Component
const PremiumCard = ({ children, className = '', onClick, hover = true }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!hover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientY - rect.top - rect.height / 2) / 20;
    const y = (e.clientX - rect.left - rect.width / 2) / -20;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`rounded-xl p-6 transition-all cursor-pointer ${className}`}
      style={{
        background: `rgba(15, 20, 36, 0.6)`,
        border: `1px solid ${COLORS.border}`,
        backdropFilter: 'blur(10px)',
        transform: hover ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` : 'none',
      }}
      whileHover={hover ? { y: -4, boxShadow: '0 20px 40px rgba(59,130,246,0.15)' } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {children}
    </motion.div>
  );
};

const StatCard = ({ icon: Icon, label, value, trend }) => (
  <PremiumCard className="col-span-1">
    <div className="flex items-start justify-between mb-4">
      <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg">
        <Icon size={24} className="text-blue-400" />
      </div>
      {trend && (
        <span className={`text-sm font-medium ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
          {trend > 0 ? '+' : ''}{trend}%
        </span>
      )}
    </div>
    <p className="text-gray-400 text-sm mb-2">{label}</p>
    <p className="text-2xl font-bold text-white">{value}</p>
  </PremiumCard>
);

// ============================================================================
// PAGES
// ============================================================================

// Landing Page
const LandingPage = ({ onNavigate }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20"
    >
      {/* Hero Section */}
      <section className="min-h-screen flex items-center px-6 pt-12">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div
                className="px-4 py-2 rounded-full text-sm font-medium text-blue-300"
                style={{
                  background: 'rgba(59,130,246,0.1)',
                  border: `1px solid ${COLORS.border}`,
                }}
              >
                ✨ AI-powered interview practice
              </div>
            </motion.div>

            <motion.h1
              className="text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="text-white">AI Mock Interview </span>
              <span style={{ background: gradients.primary, backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Coach
              </span>
            </motion.h1>

            <motion.p
              className="text-xl text-gray-400 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Practice realistic interviews with AI, receive instant feedback, and build the confidence to perform your best.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <motion.button
                onClick={() => onNavigate('interview-setup')}
                className="px-8 py-4 rounded-lg font-bold text-white text-lg"
                style={{
                  background: gradients.primary,
                  boxShadow: '0 0 30px rgba(59,130,246,0.3)',
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 40px rgba(59,130,246,0.5)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free →
              </motion.button>
              <motion.button
                onClick={() => onNavigate('landing')}
                className="px-8 py-4 rounded-lg font-bold text-white text-lg border transition-colors"
                style={{
                  borderColor: COLORS.border,
                  backgroundColor: 'transparent',
                }}
                whileHover={{
                  backgroundColor: 'rgba(59,130,246,0.1)',
                  borderColor: COLORS.borderHover,
                }}
                whileTap={{ scale: 0.95 }}
              >
                Explore How It Works
              </motion.button>
            </motion.div>

            <motion.div
              className="mt-12 space-y-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="text-gray-500 text-sm">Trusted by professionals preparing for:</p>
              <div className="flex flex-wrap gap-3">
                {['Technical Interviews', 'Behavioral Questions', 'System Design', 'HR Rounds'].map((tag) => (
                  <div
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium text-gray-300"
                    style={{
                      background: 'rgba(59,130,246,0.1)',
                      border: `1px solid ${COLORS.border}`,
                    }}
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right - 3D Orb */}
          <motion.div
            className="hidden lg:block h-96"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <FloatingOrb />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 border-t" style={{ borderColor: COLORS.border }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Everything you need to interview with confidence</h2>
            <p className="text-gray-400 text-lg">Master every interview type with AI-powered coaching</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Play,
                title: 'AI Mock Interviews',
                desc: 'Practice realistic AI-generated interviews tailored to your target role and company.',
              },
              {
                icon: Zap,
                title: 'Real-Time Feedback',
                desc: 'Get instant analysis on confidence, clarity, technical depth, and communication.',
              },
              {
                icon: TrendingUp,
                title: 'Progress Tracking',
                desc: 'Track improvement with detailed analytics and personalized recommendations.',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <PremiumCard>
                  <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg w-fit mb-4">
                    <feature.icon size={32} className="text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </PremiumCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-white text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Choose Your Target', desc: 'Select company, role, seniority, and interview type' },
              { num: '02', title: 'Start Your Interview', desc: 'Answer realistic questions with AI coaching' },
              { num: '03', title: 'Get Personalized Feedback', desc: 'Receive detailed analysis and recommendations' },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative"
              >
                <div className="absolute -left-4 -top-4 w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white">
                  {step.num}
                </div>
                <PremiumCard className="pt-12">
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                </PremiumCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Ready to land your dream job?</h2>
            <p className="text-xl text-gray-400 mb-8">Join thousands of professionals improving their interview skills</p>
            <motion.button
              onClick={() => onNavigate('dashboard')}
              className="px-8 py-4 rounded-lg font-bold text-white text-lg"
              style={{
                background: gradients.primary,
                boxShadow: '0 0 30px rgba(59,130,246,0.3)',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 40px rgba(59,130,246,0.5)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              Start Practicing Today →
            </motion.button>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

// Login Page
const LoginPage = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div
            className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-2xl mx-auto mb-6"
            style={{
              background: gradients.primary,
              boxShadow: '0 0 30px rgba(59,130,246,0.3)',
            }}
          >
            iC
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
          <p className="text-gray-400">Continue your interview preparation</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <PremiumCard className="p-8">
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-gray-900/50 border text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ borderColor: COLORS.border }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-lg bg-gray-900/50 border text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ borderColor: COLORS.border }}
                />
              </div>
            </div>

            <motion.button
              onClick={() => onNavigate('dashboard')}
              className="w-full py-3 rounded-lg font-bold text-white mb-4"
              style={{
                background: gradients.primary,
                boxShadow: '0 0 20px rgba(59,130,246,0.3)',
              }}
              whileHover={{
                boxShadow: '0 0 30px rgba(59,130,246,0.5)',
              }}
              whileTap={{ scale: 0.98 }}
            >
              Continue
            </motion.button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t" style={{ borderColor: COLORS.border }} />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 text-gray-500">or</span>
              </div>
            </div>

            <motion.button
              className="w-full py-3 rounded-lg font-medium text-white border"
              style={{ borderColor: COLORS.border }}
              whileHover={{ backgroundColor: 'rgba(59,130,246,0.1)' }}
              whileTap={{ scale: 0.98 }}
            >
              Continue with Google
            </motion.button>
          </PremiumCard>

          <p className="text-center text-gray-400 mt-6">
            Don't have an account?{' '}
            <button onClick={() => onNavigate('register')} className="text-blue-400 hover:text-blue-300 font-medium">
              Sign up
            </button>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Dashboard
const Dashboard = ({ onNavigate, user = 'Alex' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { icon: Home, label: 'Overview', page: 'dashboard' },
    { icon: Play, label: 'New Interview', page: 'interview-setup' },
    { icon: BookOpen, label: 'Interview History', page: 'dashboard' },
    { icon: TrendingUp, label: 'Progress', page: 'progress' },
    { icon: Trophy, label: 'Achievements', page: 'achievements' },
    { icon: Lock, label: 'Saved Questions', page: 'dashboard' },
    { icon: Wallet, label: 'Billing', page: 'pricing' },
    { icon: Settings, label: 'Settings', page: 'settings' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex h-screen pt-16"
    >
      {/* Sidebar */}
      <motion.div
        className="hidden md:flex flex-col w-64 border-r"
        style={{ borderColor: COLORS.border, backgroundColor: COLORS.backgroundSecondary }}
        animate={{ width: sidebarOpen ? 256 : 80 }}
      >
        <div className="p-6 border-b" style={{ borderColor: COLORS.border }}>
          <motion.button onClick={() => onNavigate('landing')} className="flex items-center gap-3 group w-full">
            <div
              className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white flex-shrink-0"
              style={{
                background: gradients.primary,
                boxShadow: '0 0 20px rgba(59,130,246,0.3)',
              }}
            >
              iC
            </div>
            {sidebarOpen && (
              <div className="text-left">
                <p className="text-white font-bold text-sm">interview</p>
                <p className="text-blue-400 font-bold text-sm -mt-1">Coach</p>
              </div>
            )}
          </motion.button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <motion.button
              key={item.label}
              onClick={() => onNavigate(item.page)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors text-sm"
              whileHover={{ x: 4 }}
            >
              <item.icon size={20} className="flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </motion.button>
          ))}
        </nav>

        <div className="p-4 border-t" style={{ borderColor: COLORS.border }}>
          <motion.button
            onClick={() => onNavigate('login')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors text-sm"
          >
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </motion.button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div
          className="border-b px-8 py-4 flex items-center justify-between"
          style={{ borderColor: COLORS.border }}
        >
          <div className="flex items-center gap-4">
            <motion.button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 hover:bg-gray-800 rounded-lg transition-colors"
              whileTap={{ scale: 0.95 }}
            >
              <Menu size={24} />
            </motion.button>
            <div>
              <h1 className="text-2xl font-bold text-white">Dashboard</h1>
              <p className="text-gray-400 text-sm">Welcome back, {user}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <motion.button className="p-3 rounded-lg hover:bg-gray-800 transition-colors" whileTap={{ scale: 0.95 }}>
              <Bell size={20} className="text-gray-300" />
            </motion.button>
            <motion.button className="p-3 rounded-lg hover:bg-gray-800 transition-colors" whileTap={{ scale: 0.95 }}>
              <Settings size={20} className="text-gray-300" />
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* CTA */}
            <motion.button
              onClick={() => onNavigate('interview-setup')}
              className="w-full py-4 rounded-lg font-bold text-white text-lg flex items-center justify-between"
              style={{
                background: gradients.primary,
                boxShadow: '0 0 30px rgba(59,130,246,0.3)',
              }}
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 40px rgba(59,130,246,0.5)',
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span>+ Start New Interview</span>
              <ArrowRight size={20} />
            </motion.button>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard icon={Play} label="Interviews Taken" value="24" trend={12} />
              <StatCard icon={Zap} label="Average Score" value="82/100" trend={8} />
              <StatCard icon={Clock} label="Practice Time" value="6h 42m" trend={-2} />
              <StatCard icon={Trophy} label="Current Streak" value="7 days" trend={100} />
            </div>

            {/* Recent Interviews */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Recent Interviews</h3>
              <div className="space-y-3">
                {[
                  { company: 'Google', role: 'Frontend Developer', score: 87, type: 'Technical' },
                  { company: 'Amazon', role: 'Backend Developer', score: 79, type: 'Behavioral' },
                  { company: 'Microsoft', role: 'Software Engineer', score: 91, type: 'Mixed' },
                ].map((interview, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <PremiumCard className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-bold">
                          {interview.company} — {interview.role}
                        </p>
                        <p className="text-gray-400 text-sm">{interview.type} Interview</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold text-lg">{interview.score}/100</p>
                        <p className="text-green-400 text-sm">+{Math.floor(Math.random() * 15) + 5}% improvement</p>
                      </div>
                    </PremiumCard>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// Interview Setup
const InterviewSetup = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    seniority: '',
    interviewType: '',
    deadline: '',
  });

  const companies = ['Google', 'Amazon', 'Microsoft', 'Meta', 'Apple', 'Netflix', 'Startup', 'Custom'];
  const roles = ['Frontend Developer', 'Backend Developer', 'Full Stack', 'Data Scientist', 'DevOps Engineer', 'Product Manager'];
  const seniorities = ['Junior', 'Mid-Level', 'Senior'];
  const interviewTypes = ['Technical', 'Behavioral', 'HR', 'System Design', 'Mixed'];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const isComplete = formData.company && formData.role && formData.seniority && formData.interviewType;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center px-6 pt-24"
    >
      <div className="w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <motion.button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
            whileHover={{ x: -4 }}
          >
            ← Back to Dashboard
          </motion.button>
          <h1 className="text-4xl font-bold text-white mb-2">Configure Your Interview</h1>
          <p className="text-gray-400">Customize your practice session for maximum relevance</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <PremiumCard className="p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Company */}
              <div>
                <label className="block text-sm font-bold text-white mb-3">Company</label>
                <select
                  value={formData.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-gray-900/50 border text-white focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ borderColor: COLORS.border }}
                >
                  <option value="">Select company...</option>
                  {companies.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-bold text-white mb-3">Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => handleChange('role', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-gray-900/50 border text-white focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ borderColor: COLORS.border }}
                >
                  <option value="">Select role...</option>
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              {/* Seniority */}
              <div>
                <label className="block text-sm font-bold text-white mb-3">Seniority Level</label>
                <select
                  value={formData.seniority}
                  onChange={(e) => handleChange('seniority', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-gray-900/50 border text-white focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ borderColor: COLORS.border }}
                >
                  <option value="">Select level...</option>
                  {seniorities.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Interview Type */}
              <div>
                <label className="block text-sm font-bold text-white mb-3">Interview Type</label>
                <select
                  value={formData.interviewType}
                  onChange={(e) => handleChange('interviewType', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-gray-900/50 border text-white focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ borderColor: COLORS.border }}
                >
                  <option value="">Select type...</option>
                  {interviewTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Deadline */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-bold text-white mb-3">Preparation Deadline (Optional)</label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => handleChange('deadline', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-gray-900/50 border text-white focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ borderColor: COLORS.border }}
                />
              </div>
            </div>

            <motion.button
              onClick={() => onNavigate('interview')}
              disabled={!isComplete}
              className="w-full py-4 rounded-lg font-bold text-white text-lg"
              style={{
                background: isComplete ? gradients.primary : 'rgba(59,130,246,0.3)',
                boxShadow: isComplete ? '0 0 30px rgba(59,130,246,0.3)' : 'none',
                opacity: isComplete ? 1 : 0.5,
                cursor: isComplete ? 'pointer' : 'not-allowed',
              }}
              whileHover={isComplete ? { scale: 1.02, boxShadow: '0 0 40px rgba(59,130,246,0.5)' } : {}}
              whileTap={isComplete ? { scale: 0.98 } : {}}
            >
              Start Interview →
            </motion.button>
          </PremiumCard>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Interview Experience
const InterviewPage = ({ onNavigate }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(720);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const metrics = [
    { label: 'Confidence', value: 86 },
    { label: 'Clarity', value: 91 },
    { label: 'Technical Depth', value: 78 },
    { label: 'Communication', value: 88 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col pt-16"
    >
      {/* Header */}
      <div
        className="border-b px-6 py-4 flex items-center justify-between"
        style={{ borderColor: COLORS.border }}
      >
        <div>
          <h1 className="text-2xl font-bold text-white">Google Interview - Frontend Developer</h1>
          <p className="text-gray-400 text-sm">Technical Interview • Seniority: Mid-Level</p>
        </div>
        <motion.button
          onClick={() => onNavigate('dashboard')}
          className="px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
          whileTap={{ scale: 0.95 }}
        >
          End Interview
        </motion.button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex gap-6 p-6 overflow-hidden">
        {/* Left - Question & Conversation */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          {/* AI Section */}
          <PremiumCard className="p-8 flex items-center gap-6">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: gradients.primary,
                boxShadow: '0 0 30px rgba(59,130,246,0.4)',
              }}
            >
              <motion.div
                animate={{
                  scale: isRecording ? [1, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.6, repeat: isRecording ? Infinity : 0 }}
              >
                <Volume2 size={40} className="text-white" />
              </motion.div>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-2">AI Interviewer (Listening)</p>
              <p className="text-white text-lg font-medium">
                Tell me about a challenging project you worked on and how you solved it.
              </p>
            </div>
          </PremiumCard>

          {/* Question Display */}
          <PremiumCard className="p-8 flex-1">
            <p className="text-gray-400 text-sm mb-4">Question 3 of 5</p>
            <p className="text-white text-xl font-medium">
              "Can you walk us through a time when you had to debug a complex performance issue? What tools and strategies did you use?"
            </p>
          </PremiumCard>
        </div>

        {/* Right - Metrics & Controls */}
        <div className="w-full lg:w-80 flex flex-col gap-6">
          {/* Webcam Preview */}
          <PremiumCard className="p-4 aspect-square flex flex-col items-center justify-center">
            <div
              className="w-full h-full rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-col gap-4"
            >
              <Camera size={48} className="text-gray-400" />
              <p className="text-gray-400 text-sm text-center">Webcam enabled</p>
            </div>
          </PremiumCard>

          {/* Metrics */}
          <div className="space-y-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">{metric.label}</span>
                  <span className="text-white font-bold">{metric.value}</span>
                </div>
                <div
                  className="w-full h-2 rounded-full overflow-hidden"
                  style={{ backgroundColor: COLORS.card }}
                >
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.value}%` }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Timer */}
          <PremiumCard className="p-4 text-center">
            <p className="text-gray-400 text-sm mb-2">Time Remaining</p>
            <p className="text-white text-3xl font-bold font-mono">{formatTime(timeRemaining)}</p>
          </PremiumCard>

          {/* Controls */}
          <div className="flex gap-3">
            <motion.button
              onClick={() => setIsRecording(!isRecording)}
              className="flex-1 py-3 rounded-lg font-bold text-white flex items-center justify-center gap-2"
              style={{
                background: isRecording ? '#EF4444' : gradients.primary,
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isRecording ? <StopCircle size={20} /> : <Play size={20} />}
              {isRecording ? 'Stop' : 'Record'}
            </motion.button>
            <motion.button
              className="flex-1 py-3 rounded-lg font-bold text-white border"
              style={{ borderColor: COLORS.border }}
              whileHover={{ backgroundColor: 'rgba(59,130,246,0.1)' }}
              whileTap={{ scale: 0.95 }}
            >
              Submit Answer
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Feedback/Report Page
const FeedbackPage = ({ onNavigate }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col pt-20 px-6 pb-12"
    >
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="inline-block mb-6"
          >
            <div
              className="w-32 h-32 rounded-full flex items-center justify-center text-5xl font-bold text-white"
              style={{
                background: gradients.primary,
                boxShadow: '0 0 40px rgba(59,130,246,0.4)',
              }}
            >
              87
            </div>
          </motion.div>
          <h1 className="text-4xl font-bold text-white mb-2">Interview Complete!</h1>
          <p className="text-xl text-gray-400">Your overall score out of 100</p>
        </motion.div>

        {/* Performance Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Performance Breakdown</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Confidence', score: 86 },
              { label: 'Clarity', score: 91 },
              { label: 'Technical Depth', score: 78 },
              { label: 'Communication', score: 88 },
            ].map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
              >
                <PremiumCard>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-300 font-medium">{metric.label}</span>
                    <span className="text-white font-bold">{metric.score}/100</span>
                  </div>
                  <div
                    className="w-full h-3 rounded-full overflow-hidden"
                    style={{ backgroundColor: COLORS.card }}
                  >
                    <motion.div
                      className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.score}%` }}
                      transition={{ duration: 1.5, delay: 0.3 }}
                    />
                  </div>
                </PremiumCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Feedback Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {[
            {
              title: 'Strengths',
              icon: CheckCircle2,
              color: '#22C55E',
              items: ['Clear communication', 'Strong technical understanding', 'Good structured answers'],
            },
            {
              title: 'Areas to Improve',
              icon: Target,
              color: '#F59E0B',
              items: ['Add more measurable results', 'Reduce filler words', 'Explain technical decisions better'],
            },
            {
              title: 'AI Coach Tips',
              icon: Zap,
              color: '#3B82F6',
              items: ['Practice STAR method more', 'Record and review answers', 'Focus on metrics in examples'],
            },
          ].map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <PremiumCard>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${section.color}20` }}
                  >
                    <section.icon size={24} style={{ color: section.color }} />
                  </div>
                  <h3 className="text-lg font-bold text-white">{section.title}</h3>
                </div>
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="text-gray-400 text-sm flex items-start gap-2">
                      <span className="text-gray-500 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </PremiumCard>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            onClick={() => onNavigate('progress')}
            className="flex-1 py-4 rounded-lg font-bold text-white text-lg flex items-center justify-center gap-2"
            style={{
              background: gradients.primary,
              boxShadow: '0 0 30px rgba(59,130,246,0.3)',
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 40px rgba(59,130,246,0.5)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            <TrendingUp size={20} />
            View Progress
          </motion.button>
          <motion.button
            onClick={() => onNavigate('interview-setup')}
            className="flex-1 py-4 rounded-lg font-bold text-white text-lg border"
            style={{ borderColor: COLORS.border }}
            whileHover={{ backgroundColor: 'rgba(59,130,246,0.1)' }}
            whileTap={{ scale: 0.95 }}
          >
            Practice Again
          </motion.button>
          <motion.button
            className="flex-1 py-4 rounded-lg font-bold text-white text-lg border"
            style={{ borderColor: COLORS.border }}
            whileHover={{ backgroundColor: 'rgba(59,130,246,0.1)' }}
            whileTap={{ scale: 0.95 }}
          >
            <Share2 size={20} className="inline mr-2" />
            Share Results
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Progress Page
const ProgressPage = ({ onNavigate }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col pt-20 px-6 pb-12"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <motion.button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
            whileHover={{ x: -4 }}
          >
            ← Back to Dashboard
          </motion.button>
          <h1 className="text-4xl font-bold text-white mb-2">Your Interview Progress</h1>
          <p className="text-gray-400">Track your improvement over time</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard icon={Zap} label="Overall Score" value="85.3" trend={12} />
          <StatCard icon={TrendingUp} label="Interviews" value="24" trend={0} />
          <StatCard icon={Trophy} label="Best Score" value="91" trend={5} />
          <StatCard icon={Clock} label="Total Practice" value="42h" trend={8} />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <PremiumCard className="h-full">
              <h3 className="text-xl font-bold text-white mb-6">Score Progression</h3>
              <div className="space-y-4">
                {[65, 70, 73, 76, 80, 82, 85].map((score, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="text-gray-400 text-sm min-w-fit">Week {i + 1}</span>
                    <div
                      className="flex-1 h-3 rounded-full overflow-hidden"
                      style={{ backgroundColor: COLORS.card }}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${score}%` }}
                        transition={{ duration: 1, delay: 0.1 * i }}
                      />
                    </div>
                    <span className="text-white font-bold min-w-fit">{score}</span>
                  </div>
                ))}
              </div>
            </PremiumCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <PremiumCard className="h-full">
              <h3 className="text-xl font-bold text-white mb-6">Skills Breakdown</h3>
              <div className="space-y-4">
                {[
                  { skill: 'Technical', value: 88 },
                  { skill: 'Communication', value: 82 },
                  { skill: 'Problem Solving', value: 85 },
                  { skill: 'Confidence', value: 79 },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-300 text-sm">{item.skill}</span>
                      <span className="text-white font-bold">{item.value}%</span>
                    </div>
                    <div
                      className="w-full h-2 rounded-full overflow-hidden"
                      style={{ backgroundColor: COLORS.card }}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </PremiumCard>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// Pricing Page
const PricingPage = ({ onNavigate }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col pt-20 px-6 pb-12"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-400">Choose the plan that fits your goals</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {[
            {
              name: 'Free',
              price: '$0',
              period: '/month',
              features: [
                '1 AI interview/month',
                'Basic feedback',
                'Basic progress tracking',
                'Interview history',
              ],
              cta: 'Start Free',
              highlighted: false,
            },
            {
              name: 'Pro',
              price: '$9.99',
              period: '/month',
              features: [
                '10 AI interviews/month',
                'Advanced feedback',
                'Detailed analytics',
                'Company-specific interviews',
                'Personalized AI coaching',
                'Progress insights',
              ],
              cta: 'Upgrade to Pro',
              highlighted: true,
            },
          ].map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              {plan.highlighted && (
                <div
                  className="absolute -inset-px rounded-xl pointer-events-none"
                  style={{
                    background: gradients.primary,
                    padding: '1px',
                  }}
                >
                  <div className="rounded-xl bg-transparent" />
                </div>
              )}
              <PremiumCard className={plan.highlighted ? 'border-0 relative z-10' : ''}>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">{plan.name}</h2>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-400">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 size={20} className="text-green-400 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  onClick={() => onNavigate('dashboard')}
                  className="w-full py-3 rounded-lg font-bold text-white text-lg"
                  style={{
                    background: plan.highlighted ? gradients.primary : 'transparent',
                    border: plan.highlighted ? 'none' : `2px solid ${COLORS.border}`,
                    boxShadow: plan.highlighted
                      ? '0 0 30px rgba(59,130,246,0.3)'
                      : 'none',
                  }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: plan.highlighted
                      ? '0 0 40px rgba(59,130,246,0.5)'
                      : 'none',
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {plan.cta}
                </motion.button>
              </PremiumCard>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Settings Page
const SettingsPage = ({ onNavigate }) => {
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: false,
    darkMode: true,
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col pt-20 px-6 pb-12"
    >
      <div className="max-w-2xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <motion.button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
            whileHover={{ x: -4 }}
          >
            ← Back to Dashboard
          </motion.button>
          <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
          <p className="text-gray-400">Manage your account and preferences</p>
        </motion.div>

        <div className="space-y-6">
          {/* Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl font-bold text-white mb-4">Profile</h2>
            <PremiumCard className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue="Alex Johnson"
                  className="w-full px-4 py-3 rounded-lg bg-gray-900/50 border text-white focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ borderColor: COLORS.border }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  defaultValue="alex@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-gray-900/50 border text-white focus:outline-none focus:border-blue-500 transition-colors"
                  style={{ borderColor: COLORS.border }}
                />
              </div>
            </PremiumCard>
          </motion.div>

          {/* Preferences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold text-white mb-4">Preferences</h2>
            <PremiumCard className="space-y-4">
              {[
                { key: 'notifications', label: 'Interview Notifications' },
                { key: 'emailUpdates', label: 'Weekly Progress Email' },
              ].map((pref) => (
                <div key={pref.key} className="flex items-center justify-between">
                  <span className="text-gray-300">{pref.label}</span>
                  <motion.button
                    onClick={() =>
                      setSettings((prev) => ({
                        ...prev,
                        [pref.key]: !prev[pref.key],
                      }))
                    }
                    className="relative inline-flex h-8 w-14 items-center rounded-full"
                    style={{
                      backgroundColor: settings[pref.key] ? '#3B82F6' : '#374151',
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="inline-block h-6 w-6 transform rounded-full bg-white"
                      animate={{
                        x: settings[pref.key] ? 28 : 4,
                      }}
                      transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                    />
                  </motion.button>
                </div>
              ))}
            </PremiumCard>
          </motion.div>

          {/* Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-white mb-4">Security</h2>
            <PremiumCard className="space-y-4">
              <motion.button
                className="w-full py-3 rounded-lg font-medium text-white border text-left flex items-center justify-between px-4"
                style={{ borderColor: COLORS.border }}
                whileHover={{ backgroundColor: 'rgba(59,130,246,0.1)' }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Change Password</span>
                <ChevronRight size={20} />
              </motion.button>
            </PremiumCard>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// Achievements Page
const AchievementsPage = ({ onNavigate }) => {
  const achievements = [
    { title: 'First Interview', desc: 'Complete your first mock interview', icon: Play, unlocked: true },
    { title: '5 Interviews', desc: 'Complete 5 mock interviews', icon: Trophy, unlocked: true },
    { title: '7-Day Streak', desc: 'Practice 7 days in a row', icon: Zap, unlocked: true },
    { title: 'Score 80+', desc: 'Achieve a score of 80 or higher', icon: Target, unlocked: false },
    { title: 'Score 90+', desc: 'Achieve a score of 90 or higher', icon: CheckCircle2, unlocked: false },
    { title: 'Tech Master', desc: 'Get 90+ in all technical interviews', icon: Trophy, unlocked: false },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col pt-20 px-6 pb-12"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <motion.button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
            whileHover={{ x: -4 }}
          >
            ← Back to Dashboard
          </motion.button>
          <h1 className="text-4xl font-bold text-white mb-2">Achievements</h1>
          <p className="text-gray-400">Celebrate your interview mastery milestones</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <PremiumCard
                className={`text-center h-full flex flex-col items-center justify-center ${
                  !achievement.unlocked ? 'opacity-50' : ''
                }`}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  style={{
                    background: achievement.unlocked
                      ? gradients.primary
                      : 'rgba(59,130,246,0.2)',
                    boxShadow: achievement.unlocked
                      ? '0 0 20px rgba(59,130,246,0.4)'
                      : 'none',
                  }}
                >
                  <achievement.icon size={32} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{achievement.title}</h3>
                <p className="text-gray-400 text-sm text-center">{achievement.desc}</p>
                {achievement.unlocked && (
                  <div className="mt-4 text-green-400 text-sm font-medium">✓ Unlocked</div>
                )}
              </PremiumCard>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// MAIN APP
// ============================================================================

export default function InterviewCoachApp() {
  const [currentPage, setCurrentPage] = useState('landing');

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: COLORS.background, color: COLORS.text }}>
      <AnimatedBackground />
      
      <div className="relative z-10">
        {currentPage !== 'landing' && <NavBar onNavigate={handleNavigate} currentPage={currentPage} />}

        <AnimatePresence mode="wait">
          {currentPage === 'landing' && (
            <div key="landing">
              <NavBar onNavigate={handleNavigate} currentPage={currentPage} />
              <LandingPage onNavigate={handleNavigate} />
            </div>
          )}
          {currentPage === 'login' && <LoginPage key="login" onNavigate={handleNavigate} />}
          {currentPage === 'register' && <LoginPage key="register" onNavigate={handleNavigate} />}
          {currentPage === 'dashboard' && <Dashboard key="dashboard" onNavigate={handleNavigate} />}
          {currentPage === 'interview-setup' && <InterviewSetup key="interview-setup" onNavigate={handleNavigate} />}
          {currentPage === 'interview' && <InterviewPage key="interview" onNavigate={handleNavigate} />}
          {currentPage === 'feedback' && <FeedbackPage key="feedback" onNavigate={handleNavigate} />}
          {currentPage === 'progress' && <ProgressPage key="progress" onNavigate={handleNavigate} />}
          {currentPage === 'achievements' && <AchievementsPage key="achievements" onNavigate={handleNavigate} />}
          {currentPage === 'pricing' && <PricingPage key="pricing" onNavigate={handleNavigate} />}
          {currentPage === 'settings' && <SettingsPage key="settings" onNavigate={handleNavigate} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
