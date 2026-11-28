import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import assets from '../assets/assets';
import img99 from '../assets/img99.jpeg';
import talknetSvg from '../assets/talknet.svg';

/**
 * Crisp inline Talklet interlocking speech-bubbles logo mark
 * matching the official violet (#bd6fe9) + cyan (#03e9ef) brand identity.
 */
function TalkletMark({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left Violet Bubble */}
      <path
        d="M44 14C24.67 14 9 28.1 9 45.5C9 53.52 12.33 60.84 17.85 66.4L13.5 81L29.15 74.1C33.76 75.97 38.77 77 44 77C63.33 77 79 62.9 79 45.5C79 28.1 63.33 14 44 14Z"
        stroke="#bd6fe9"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right Cyan Bubble */}
      <path
        d="M76 14C56.67 14 41 28.1 41 45.5C41 62.9 56.67 77 76 77C81.23 77 86.24 75.97 90.85 74.1L106.5 81L102.15 66.4C107.67 60.84 111 53.52 111 45.5C111 28.1 95.33 14 76 14Z"
        stroke="#03e9ef"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FEATURES = [
  {
    accent: 'from-[#bd6fe9]/25 to-purple-600/10 border-[#bd6fe9]/30',
    iconBg: 'bg-[#bd6fe9]/15 text-[#bd6fe9]',
    title: 'Real-Time Messaging & Presence',
    description:
      'Low-latency Socket.io chat with live online dots, typing indicators, voice-recording status, and read tracking.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    accent: 'from-[#03e9ef]/20 to-cyan-600/10 border-[#03e9ef]/30',
    iconBg: 'bg-[#03e9ef]/15 text-[#03e9ef]',
    title: 'WebRTC Voice & Video Calls',
    description:
      'Crystal-clear peer-to-peer audio and video calling right inside your browser with instant socket call signaling.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    accent: 'from-amber-400/20 to-yellow-600/10 border-amber-400/30',
    iconBg: 'bg-amber-400/15 text-amber-300',
    title: 'Bumble Bee AI Assistant',
    description:
      'Chat anytime with Bumble Bee, Talklet’s built-in AI companion ready to answer questions, brainstorm, and guide you.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
  },
  {
    accent: 'from-indigo-400/20 to-purple-600/10 border-indigo-400/30',
    iconBg: 'bg-indigo-400/15 text-indigo-300',
    title: 'Voice Notes, Media & Replies',
    description:
      'Record audio clips on the fly, share images via cloud storage, and quote-reply to keep every thread crystal clear.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
      </svg>
    ),
  },
  {
    accent: 'from-fuchsia-400/20 to-pink-600/10 border-fuchsia-400/30',
    iconBg: 'bg-fuchsia-400/15 text-fuchsia-300',
    title: 'Group Chats & Invites',
    description:
      'Create group conversations with multiple friends, collaborate collectively, and stay synced in real time.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    accent: 'from-emerald-400/20 to-teal-600/10 border-emerald-400/30',
    iconBg: 'bg-emerald-400/15 text-emerald-300',
    title: 'Privacy & Public Directory',
    description:
      'Switch between Private and Public visibility, discover new people in the directory, and customize your chat theme.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
];

const PREVIEW_CONTACTS = [
  {
    id: 'bumble',
    name: 'Bumble Bee 🐝',
    status: 'AI Assistant • Online',
    avatar: assets.Chitti,
    online: true,
    snippet: 'Ask me anything or explore Talklet!',
    messages: [
      { from: 'peer', text: 'Hey there! 👋 I’m Bumble Bee, your AI companion on Talklet.' },
      { from: 'me', text: 'Can I jump on a quick video call or send voice notes here?' },
      { from: 'peer', text: 'Yes! HD WebRTC voice & video calls, voice notes, groups, and real-time replies are all built in.' },
    ],
  },
  {
    id: 'alison',
    name: 'Alex Morgan',
    status: 'typing…',
    avatar: assets.profile_martin,
    online: true,
    snippet: 'Sent the updated design link 🎨',
    messages: [
      { from: 'peer', text: 'Hey! Did you check out the new Talklet workspace theme?' },
      { from: 'me', text: 'Love the violet & cyan glassmorphism look ✨' },
      { from: 'peer', text: 'Right? Hop on a call in 5 when you’re ready!' },
    ],
  },
  {
    id: 'arjun',
    name: 'Arjun Kumar',
    status: 'Online',
    avatar: assets.avatar_icon,
    online: true,
    snippet: 'Group chat is live for tonight',
    messages: [
      { from: 'peer', text: 'Created the weekend sprint group room 🚀' },
      { from: 'me', text: 'Awesome, dropping the voice update there now.' },
    ],
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [activePreviewId, setActivePreviewId] = useState('bumble');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeContact =
    PREVIEW_CONTACTS.find((c) => c.id === activePreviewId) || PREVIEW_CONTACTS[0];

  return (
    <div className="min-h-screen bg-[#06060d] text-white relative overflow-x-hidden selection:bg-[#bd6fe9]/40 selection:text-white">
      {/* Ambient Background Layers matching Talklet bgImage & logo palette */}
      <div
        className="pointer-events-none fixed inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: "url('/bgImage.svg')" }}
      />
      <div className="pointer-events-none fixed -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-[#bd6fe9]/20 blur-[140px]" />
      <div className="pointer-events-none fixed top-1/4 -right-36 w-[36rem] h-[36rem] rounded-full bg-[#03e9ef]/15 blur-[150px]" />
      <div className="pointer-events-none fixed bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-indigo-600/20 blur-[140px]" />

      {/* ── Top Navigation Bar ────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#070711]/75 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group cursor-pointer bg-transparent border-none p-0"
          >
            <div className="w-10 h-10 rounded-xl bg-black border border-white/15 flex items-center justify-center shadow-lg shadow-purple-950/40 group-hover:border-[#bd6fe9]/50 transition-colors overflow-hidden">
              <TalkletMark className="w-8 h-8" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xl font-bold tracking-tight text-white leading-none">
                Talklet
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#03e9ef]/85 font-semibold mt-0.5">
                Real-Time Chat
              </span>
            </div>
          </button>

          {/* Desktop Section Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm text-gray-300">
            <a href="#features" className="hover:text-white transition-colors no-underline text-gray-300">
              Features
            </a>
            <a href="#demo-spotlight" className="hover:text-white transition-colors no-underline text-gray-300">
              Interactive Demo
            </a>
            <a href="#privacy" className="hover:text-white transition-colors no-underline text-gray-300">
              Privacy & AI
            </a>
          </nav>

          {/* Desktop Action Buttons: Demo, Login, Sign Up */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              id="nav-demo-btn"
              onClick={() => navigate('/demo')}
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-[#03e9ef]/40 bg-[#03e9ef]/10 hover:bg-[#03e9ef]/20 text-[#03e9ef] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-[#03e9ef] animate-pulse" />
              Try Demo
            </button>
            <button
              id="nav-login-btn"
              onClick={() => navigate('/login')}
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-white/15 bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
            >
              Login
            </button>
            <button
              id="nav-signup-btn"
              onClick={() => navigate('/signup')}
              className="px-4 py-2 rounded-xl text-sm font-bold bg-gradient-to-r from-[#bd6fe9] to-indigo-600 hover:from-[#c780f0] hover:to-indigo-500 text-white shadow-lg shadow-purple-900/35 transition-all active:scale-[0.98] cursor-pointer"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="sm:hidden p-2 rounded-lg border border-white/15 bg-white/5 text-white cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="sm:hidden px-5 pb-5 pt-3 border-t border-white/10 bg-[#080814]/95 flex flex-col gap-3">
            <div className="flex gap-4 text-sm text-gray-300 pb-2 border-b border-white/10">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="no-underline text-gray-300">
                Features
              </a>
              <a href="#demo-spotlight" onClick={() => setMobileMenuOpen(false)} className="no-underline text-gray-300">
                Demo
              </a>
              <a href="#privacy" onClick={() => setMobileMenuOpen(false)} className="no-underline text-gray-300">
                Privacy & AI
              </a>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => navigate('/demo')}
                className="py-2.5 rounded-xl text-xs font-semibold border border-[#03e9ef]/40 bg-[#03e9ef]/10 text-[#03e9ef]"
              >
                Try Demo
              </button>
              <button
                onClick={() => navigate('/login')}
                className="py-2.5 rounded-xl text-xs font-semibold border border-white/15 bg-white/5 text-white"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#bd6fe9] to-indigo-600 text-white"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ── Hero Section ──────────────────────────────────────────────────────── */}
      <main className="relative z-10">
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20 lg:pt-20 lg:pb-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/10 backdrop-blur-md text-xs font-medium text-gray-200">
                <span className="w-2 h-2 rounded-full bg-[#03e9ef]" />
                <span>Real-time Chat • HD WebRTC Calls • Bumble Bee AI</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white">
                Conversations that{' '}
                <span className="bg-gradient-to-r from-[#bd6fe9] via-indigo-300 to-[#03e9ef] bg-clip-text text-transparent">
                  spark &amp; connect
                </span>{' '}
                in real time.
              </h1>

              <p className="text-base sm:text-lg text-gray-300/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Talklet brings instant Socket.io messaging, peer-to-peer WebRTC voice &amp; video calls,
                group rooms, and your built-in AI assistant <strong className="text-white">Bumble Bee</strong> into
                one sleek glassmorphic workspace.
              </p>

              {/* Primary CTA Row */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
                <button
                  id="hero-signup-btn"
                  onClick={() => navigate('/signup')}
                  className="px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base bg-gradient-to-r from-[#bd6fe9] to-indigo-600 hover:from-[#c981f2] hover:to-indigo-500 text-white shadow-xl shadow-purple-900/40 transition-all hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                >
                  Sign Up Free
                </button>

                <button
                  id="hero-login-btn"
                  onClick={() => navigate('/login')}
                  className="px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white backdrop-blur-md transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  Login
                </button>

                <button
                  id="hero-demo-btn"
                  onClick={() => navigate('/demo')}
                  className="px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base border border-[#03e9ef]/45 bg-[#03e9ef]/10 hover:bg-[#03e9ef]/20 text-[#03e9ef] shadow-lg shadow-cyan-950/30 transition-all hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Launch 15-Min Demo
                </button>
              </div>

              {/* Quick Trust / Highlights */}
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <span className="text-[#03e9ef]">✓</span> No sign-up needed for Demo
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-[#bd6fe9]">✓</span> 6 preloaded contacts &amp; AI bot
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-400">✓</span> Public &amp; Private profile control
                </span>
              </div>
            </div>

            {/* Right Interactive App Preview */}
            <div className="lg:col-span-6">
              <div className="relative">
                {/* Glow behind card */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#bd6fe9]/35 via-indigo-500/20 to-[#03e9ef]/35 blur-xl opacity-70" />

                <div className="relative rounded-2xl border border-white/15 bg-[#0e0e1c]/90 backdrop-blur-2xl shadow-2xl overflow-hidden">
                  {/* Window Top Bar */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/40">
                    <div className="flex items-center gap-2">
                      <img src={talknetSvg} alt="Talklet icon" className="w-6 h-6 rounded-md" />
                      <span className="text-xs font-semibold text-gray-200 tracking-wide">
                        Talklet Workspace
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-mono text-[#03e9ef] bg-[#03e9ef]/10 border border-[#03e9ef]/30 px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#03e9ef] animate-pulse" />
                      LIVE PREVIEW
                    </div>
                  </div>

                  {/* Mock Sidebar + Chat Split */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[370px]">
                    {/* Contacts Sidebar */}
                    <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-white/10 bg-[#8185B2]/10 p-3 flex flex-col gap-2">
                      <div className="px-3 py-2 rounded-full bg-[#282142] text-xs text-gray-400 flex items-center gap-2">
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <span>Click a chat to preview…</span>
                      </div>

                      <div className="space-y-1.5 mt-1">
                        {PREVIEW_CONTACTS.map((c) => {
                          const selected = c.id === activePreviewId;
                          return (
                            <button
                              key={c.id}
                              onClick={() => setActivePreviewId(c.id)}
                              className={`w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-all cursor-pointer border ${
                                selected
                                  ? 'bg-[#282142]/90 border-[#bd6fe9]/40 shadow-md'
                                  : 'bg-transparent border-transparent hover:bg-white/5'
                              }`}
                            >
                              <div className="relative flex-shrink-0">
                                <img
                                  src={c.avatar}
                                  alt={c.name}
                                  className="w-9 h-9 rounded-full object-cover"
                                />
                                {c.online && (
                                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0e0e1c]" />
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-semibold text-white truncate">{c.name}</p>
                                <p className="text-[11px] text-gray-400 truncate">{c.snippet}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Brand card inside sidebar */}
                      <div className="mt-auto pt-3 hidden sm:flex items-center gap-2.5 px-2 py-2 rounded-xl bg-black/50 border border-white/10">
                        <img src={img99} alt="Talklet Logo" className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="text-xs font-bold text-white">Talklet App</p>
                          <p className="text-[10px] text-gray-400">Chat • Call • AI</p>
                        </div>
                      </div>
                    </div>

                    {/* Chatbox Area */}
                    <div className="sm:col-span-7 flex flex-col justify-between bg-black/25">
                      {/* Chat Header */}
                      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-black/30">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={activeContact.avatar}
                            alt={activeContact.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                          <div>
                            <p className="text-sm font-semibold text-white leading-tight">
                              {activeContact.name}
                            </p>
                            <p className="text-[11px] text-emerald-400">{activeContact.status}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 text-gray-300">
                          <span
                            title="WebRTC Voice Call"
                            className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs"
                          >
                            📞
                          </span>
                          <span
                            title="WebRTC Video Call"
                            className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs"
                          >
                            🎥
                          </span>
                        </div>
                      </div>

                      {/* Messages */}
                      <div className="p-4 space-y-3 flex-1">
                        {activeContact.messages.map((m, idx) => (
                          <div
                            key={idx}
                            className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow ${
                                m.from === 'me'
                                  ? 'bg-gradient-to-r from-[#bd6fe9] to-indigo-600 text-white rounded-br-none'
                                  : 'bg-[#282142] text-gray-100 border border-white/10 rounded-bl-none'
                              }`}
                            >
                              {m.text}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Mock Input Bar */}
                      <div className="p-3 border-t border-white/10 bg-black/30 flex items-center gap-2">
                        <div className="flex-1 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400 flex items-center justify-between">
                          <span>Send a message…</span>
                          <span className="text-[11px] text-gray-500">🖼️ Image</span>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-red-500/80 flex items-center justify-center text-[10px] font-semibold text-white">
                          Mic
                        </span>
                        <span className="w-8 h-8 rounded-full bg-gradient-to-r from-[#bd6fe9] to-[#03e9ef] flex items-center justify-center text-xs font-bold text-black">
                          ➤
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Features Grid ─────────────────────────────────────────────────────── */}
        <section id="features" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#03e9ef] mb-3">
              Everything Built In
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
              Designed for fast, expressive communication
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              Every feature in Talklet works seamlessly together — from instant text and voice notes
              to browser-native WebRTC calls and AI assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat) => (
              <div
                key={feat.title}
                className={`group rounded-2xl p-6 bg-gradient-to-br ${feat.accent} border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              >
                <div className={`w-12 h-12 rounded-xl ${feat.iconBg} flex items-center justify-center mb-5`}>
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-gray-300/85 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Interactive Demo & Bumble Bee Spotlight ───────────────────────────── */}
        <section id="demo-spotlight" className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-20">
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-2xl overflow-hidden shadow-2xl">
            <div className="h-1 w-full bg-gradient-to-r from-[#bd6fe9] via-indigo-500 to-[#03e9ef]" />

            <div className="grid lg:grid-cols-12 gap-8 p-7 sm:p-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#bd6fe9]/15 border border-[#bd6fe9]/30 text-[#bd6fe9] text-xs font-bold uppercase tracking-wider">
                  Instant Sandbox • 15-Minute Timer
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Try Talklet live before creating an account
                </h2>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Launch a preloaded interactive workspace with 6 sample friends, realistic message
                  history, voice note support, and <strong className="text-white">Bumble Bee AI</strong>.
                  Reset anytime, and all temporary session data is automatically wiped when you’re done.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-gray-300">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[#03e9ef]">⚡</span> Instant Socket.io replies
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-amber-300">🐝</span> Chat with Bumble Bee AI
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-[#bd6fe9]">🔄</span> One-click demo reset
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-emerald-400">🔒</span> Auto-wiped after 15 mins
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-3">
                  <button
                    id="spotlight-demo-btn"
                    onClick={() => navigate('/demo')}
                    className="px-6 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-[#03e9ef] to-indigo-500 hover:opacity-95 text-slate-950 shadow-lg shadow-cyan-950/40 transition-all cursor-pointer"
                  >
                    ▶ Try Interactive Demo
                  </button>
                  <button
                    id="spotlight-signup-btn"
                    onClick={() => navigate('/signup')}
                    className="px-6 py-3 rounded-xl font-semibold text-sm border border-white/15 bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
                  >
                    Create Free Account
                  </button>
                </div>
              </div>

              {/* Right Logo + Bumble Bee Card */}
              <div id="privacy" className="lg:col-span-5 flex flex-col gap-4">
                <div className="rounded-2xl bg-black/70 border border-white/10 p-6 flex items-center gap-5">
                  <img
                    src={img99}
                    alt="Talklet Official Logo"
                    className="w-24 h-24 rounded-xl object-cover border border-white/10 flex-shrink-0"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white">Your Privacy, Your Rules</h3>
                    <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                      Toggle your profile between Private and Public visibility, customize chat
                      wallpapers, and approve friend requests on your terms.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#282142]/70 border border-[#bd6fe9]/25 p-5 flex items-center gap-4">
                  <img
                    src={assets.hiHeyGif}
                    alt="Bumble Bee AI"
                    className="w-16 h-16 object-contain flex-shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-white flex items-center gap-1.5">
                      Meet Bumble Bee <span>🐝</span>
                    </p>
                    <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                      “Hi! I’m right inside Talklet ready to answer questions or help you explore.”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Final Bottom CTA Banner ───────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-5 sm:px-8 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Ready to start talking?
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Create your free Talklet account, sign back in, or jump straight into the 15-minute live demo.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate('/signup')}
              className="px-8 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-[#bd6fe9] to-indigo-600 hover:from-[#c981f2] hover:to-indigo-500 text-white shadow-xl shadow-purple-900/40 transition-all cursor-pointer"
            >
              Sign Up Now
            </button>
            <button
              onClick={() => navigate('/login')}
              className="px-8 py-3.5 rounded-xl font-semibold text-sm border border-white/15 bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer"
            >
              Login
            </button>
            <button
              onClick={() => navigate('/demo')}
              className="px-8 py-3.5 rounded-xl font-semibold text-sm border border-[#03e9ef]/40 bg-[#03e9ef]/10 hover:bg-[#03e9ef]/20 text-[#03e9ef] transition-all cursor-pointer"
            >
              Try Demo
            </button>
          </div>
        </section>
      </main>

      {/* ── Footer ────────────────────────────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-white/10 bg-black/50 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <TalkletMark className="w-7 h-7" />
            <span className="font-bold text-white">Talklet</span>
            <span className="text-xs text-gray-500">• Real-time Chat, Calls &amp; AI</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-gray-400">
            <button onClick={() => navigate('/demo')} className="hover:text-[#03e9ef] transition-colors bg-transparent border-none cursor-pointer text-gray-400">
              Live Demo
            </button>
            <button onClick={() => navigate('/login')} className="hover:text-white transition-colors bg-transparent border-none cursor-pointer text-gray-400">
              Login
            </button>
            <button onClick={() => navigate('/signup')} className="hover:text-[#bd6fe9] transition-colors bg-transparent border-none cursor-pointer text-gray-400">
              Sign Up
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
