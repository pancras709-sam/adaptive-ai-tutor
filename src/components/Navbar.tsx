import { useState } from 'react';
import { PageView, SkillLevel, CourseId } from '../types';
import { getCourseById } from '../data/courses';
import { useVoice } from '../context/VoiceContext';
import {
  Flame,
  BookOpen,
  MessageSquare,
  Sparkles,
  BarChart3,
  Home,
  Menu,
  X,
  ChevronDown,
  Layers,
  Award,
  Volume2,
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  selectedCourseId: CourseId | null;
  selectedLevel: SkillLevel | null;
  onOpenLevelModal: () => void;
  onOpenCourseModal: () => void;
}

export function Navbar({
  currentPage,
  onNavigate,
  selectedCourseId,
  selectedLevel,
  onOpenLevelModal,
  onOpenCourseModal,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentCourse = getCourseById(selectedCourseId);
  const { openVoiceSettings, speakingStatus, recognitionStatus } = useVoice();

  const navItems: { page: PageView; label: string; icon: React.ReactNode }[] = [
    { page: 'landing', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { page: 'dashboard', label: 'Curriculum', icon: <BookOpen className="w-4 h-4" /> },
    { page: 'tutor', label: 'AI Tutor', icon: <MessageSquare className="w-4 h-4" /> },
    { page: 'practice', label: 'Practice', icon: <Sparkles className="w-4 h-4" /> },
    { page: 'progress', label: 'Progress', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/90 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            id="brand-logo-btn"
            onClick={() => handleNavClick('landing')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-400 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5 fill-white text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-black text-white tracking-tight block leading-tight">
                  Genz Ai
                </span>
                <span className="text-[11px] font-extrabold px-1.5 py-0.5 rounded-md bg-orange-500 text-black tracking-wide uppercase">
                  tutir
                </span>
              </div>
              <span className="text-[10px] font-semibold text-orange-400/90 tracking-wider block">
                AI Voice & Code Mentor
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  id={`nav-link-${item.page}`}
                  onClick={() => handleNavClick(item.page)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-orange-500/15 text-orange-400 font-semibold border border-orange-500/30 shadow-inner'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Context Badges & Switchers */}
          <div className="hidden sm:flex items-center gap-2">
            {selectedCourseId && currentCourse && (
              <button
                type="button"
                id="navbar-course-badge-btn"
                onClick={onOpenCourseModal}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 text-zinc-200 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 transition-colors"
                title="Change Course"
              >
                <Layers className="w-3.5 h-3.5 text-orange-400" />
                <span>{currentCourse.shortName}</span>
                <ChevronDown className="w-3 h-3 text-zinc-400" />
              </button>
            )}

            {selectedLevel && (
              <button
                type="button"
                id="navbar-level-badge-btn"
                onClick={onOpenLevelModal}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 border border-orange-500/30 transition-colors"
                title="Change Skill Level"
              >
                <Award className="w-3.5 h-3.5 text-orange-400" />
                <span>{selectedLevel}</span>
                <ChevronDown className="w-3 h-3 text-orange-400/70" />
              </button>
            )}

            {/* Voice Settings Button */}
            <button
              type="button"
              id="navbar-voice-settings-btn"
              onClick={openVoiceSettings}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                speakingStatus === 'speaking'
                  ? 'bg-orange-500 text-black border-orange-400 animate-pulse shadow-md shadow-orange-500/30 font-bold'
                  : recognitionStatus === 'listening'
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500 animate-pulse'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-800 hover:border-orange-500/40'
              }`}
              title="Voice Tutor Settings & Speed"
            >
              <Volume2 className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden lg:inline">Voice</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-2">
            <button
              type="button"
              id="navbar-mobile-voice-btn"
              onClick={openVoiceSettings}
              className="p-2 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-900 border border-zinc-800"
              title="Voice Settings"
            >
              <Volume2 className="w-4 h-4 text-orange-400" />
            </button>

            <button
              type="button"
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-900"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950 px-4 pt-3 pb-4 space-y-2">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                id={`mobile-nav-${item.page}`}
                onClick={() => handleNavClick(item.page)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-orange-500 text-black font-bold'
                    : 'text-zinc-300 hover:bg-zinc-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-zinc-800 flex flex-col gap-2">
            {selectedCourseId && currentCourse && (
              <button
                type="button"
                onClick={() => {
                  onOpenCourseModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-900 text-zinc-200 border border-zinc-800"
              >
                <span className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-orange-400" />
                  <span>Course: {currentCourse.title}</span>
                </span>
                <span className="text-orange-400 font-bold">Switch</span>
              </button>
            )}

            {selectedLevel && (
              <button
                type="button"
                onClick={() => {
                  onOpenLevelModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold bg-orange-500/15 text-orange-300 border border-orange-500/30"
              >
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-orange-400" />
                  <span>Level: {selectedLevel}</span>
                </span>
                <span className="text-orange-400 font-bold">Change</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                openVoiceSettings();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold bg-zinc-900 text-zinc-200 border border-zinc-800"
            >
              <span className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-orange-400" />
                <span>Voice Settings & Audio</span>
              </span>
              <span className="text-orange-400 font-bold">Configure</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}


