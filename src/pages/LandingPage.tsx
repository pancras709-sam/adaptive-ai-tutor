import React from 'react';
import { Flame, Sliders, Eye, HelpCircle, ArrowRight, Terminal, Sparkles, Volume2, MessageSquare } from 'lucide-react';
import { CourseId } from '../types';

interface LandingPageProps {
  onStartLearning: () => void;
  onSelectCourseQuick: (courseId: CourseId) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartLearning,
  onSelectCourseQuick,
}) => {
  const highlights = [
    {
      icon: <Flame className="w-6 h-6 text-orange-400" />,
      title: 'Engaging Mindset',
      description: 'Socratic dialogue, real-world analogies, and voice explanations calibrated to your learning rhythm.',
    },
    {
      icon: <Sliders className="w-6 h-6 text-orange-400" />,
      title: 'Adaptive Difficulty',
      description: 'Diagnostic assessment places you into Beginner, Intermediate, or Advanced tracks automatically.',
    },
    {
      icon: <Eye className="w-6 h-6 text-orange-400" />,
      title: 'Interactive Visualizer',
      description: 'Step-by-step animated visualizers for arrays, searches, sorting, stacks, queues, and tree traversals.',
    },
    {
      icon: <HelpCircle className="w-6 h-6 text-orange-400" />,
      title: 'Active Code Quizzes',
      description: 'Instant practice questions, output prediction, and code exercises with level-adjusted hints.',
    },
  ];

  return (
    <div id="landing-page" className="min-h-[calc(100vh-4rem)] bg-black text-white flex flex-col justify-between">
      {/* Hero Section */}
      <section className="pt-14 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold mb-6 shadow-lg shadow-orange-500/10">
          <Sparkles className="w-3.5 h-3.5 text-orange-400" />
          <span>Next-Gen Voice & Code AI Tutor</span>
        </div>

        {/* Exact Branding Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight mb-6">
          Level Up Your Code with <br className="hidden sm:block" />
          <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300 bg-clip-text text-transparent drop-shadow-sm">
            Genz Ai tutir
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          An interactive, high-energy AI tutor that understands your exact skill level, explains code with voice, and teaches with an engaging Socratic mindset.
        </p>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto mb-12">
          <button
            type="button"
            id="start-learning-hero-btn"
            onClick={onStartLearning}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold text-base shadow-xl shadow-orange-500/25 transition-all flex items-center justify-center gap-2.5 group cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Start Learning</span>
            <ArrowRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Quick Course Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-zinc-400">
          <span className="font-semibold text-zinc-300">Featured Curriculums:</span>
          <button
            onClick={() => onSelectCourseQuick('java-dsa')}
            className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:border-orange-500 hover:text-orange-400 transition-colors font-medium flex items-center gap-2 shadow-sm"
          >
            <Terminal className="w-4 h-4 text-orange-400" />
            <span>Java + DSA (29 Topics)</span>
          </button>
          <button
            onClick={() => onSelectCourseQuick('python')}
            className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:border-orange-500 hover:text-orange-400 transition-colors font-medium flex items-center gap-2 shadow-sm"
          >
            <Terminal className="w-4 h-4 text-orange-400" />
            <span>Python (23 Topics)</span>
          </button>
        </div>
      </section>

      {/* 4 Feature Highlights Grid */}
      <section className="py-14 bg-zinc-950/80 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
              Learn → Visualize → Practice → Master
            </h2>
            <p className="text-sm text-zinc-400">
              A high-impact framework designed for active engagement, immediate voice feedback, and deep conceptual clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, i) => (
              <div
                key={i}
                id={`highlight-card-${i}`}
                className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-orange-500/50 shadow-md hover:shadow-orange-500/10 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="p-3 rounded-xl bg-black border border-zinc-800 text-orange-400 w-fit mb-4 group-hover:border-orange-500/40 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 border-t border-zinc-800 text-center text-xs text-zinc-500 bg-black">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-zinc-400 font-medium">Genz Ai tutir • Interactive Voice & Code Mentor</span>
          <span>Zero Login Required • Client Persisted State</span>
        </div>
      </footer>
    </div>
  );
};

