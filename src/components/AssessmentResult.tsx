import React from 'react';
import { AssessmentResultData, SkillLevel, CourseId } from '../types';
import { SkillLevelBadge } from './SkillLevelBadge';
import { CheckCircle2, ArrowRight, RotateCcw, BrainCircuit, Sparkles, BookOpen, Layers, Award } from 'lucide-react';

interface AssessmentResultProps {
  result: AssessmentResultData;
  courseTitle: string;
  onStartLearning: () => void;
  onRetake: () => void;
  onChangeLevelManually: (level: SkillLevel) => void;
}

export const AssessmentResult: React.FC<AssessmentResultProps> = ({
  result,
  courseTitle,
  onStartLearning,
  onRetake,
  onChangeLevelManually,
}) => {
  const { percentage, correct, total, detectedLevel, breakdownByCategory } = result;

  const levelExplanations = {
    Beginner: {
      summary: 'You are starting your programming journey! We will focus on building rock-solid foundations with intuitive real-world analogies, step-by-step visual demonstrations, and gentle coding exercises.',
      approach: [
        'Real-world physical analogies (e.g. arrays as numbered cubbies)',
        'Visual interactive memory diagrams and step-by-step traces',
        'Beginner-friendly code walkthroughs with zero jargon',
        'Guided confidence-building practice problems'
      ],
      color: 'emerald',
    },
    Intermediate: {
      summary: 'You already understand programming fundamentals. We will focus on strengthening your data structure implementations, practical problem solving, and building efficient algorithmic habits.',
      approach: [
        'Technical definitions paired with practical software patterns',
        'Direct memory layout & pointer updates during data mutations',
        'Common pitfalls, debugging insights, and time complexity overviews',
        'Application-oriented coding challenges and quizzes'
      ],
      color: 'indigo',
    },
    Advanced: {
      summary: 'You have a strong grasp of programming and core concepts! We will tailor your lessons toward algorithmic optimization, asymptotic complexity, hardware memory models, and interview-grade problem solving.',
      approach: [
        'Rigorous asymptotic time & space complexity analysis',
        'Algorithmic trade-offs, edge-case mitigation, and memory hierarchy',
        'Optimization techniques and idiomatic language internals',
        'Interview-level algorithmic challenges'
      ],
      color: 'purple',
    },
  };

  const info = levelExplanations[detectedLevel] || levelExplanations.Beginner;

  return (
    <div id="assessment-result-container" className="max-w-3xl mx-auto py-8 px-4 sm:px-6 space-y-6">
      {/* Main Result Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm text-center relative overflow-hidden">
        {/* Subtle Decorative Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="inline-flex p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 mb-4 border border-indigo-100 dark:border-indigo-900/50">
            <Award className="w-8 h-8" />
          </div>

          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1">
            Diagnostic Assessment Complete
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
            Your Learning Level
          </h2>

          <div className="my-4">
            <SkillLevelBadge level={detectedLevel} size="lg" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-sm font-semibold mb-6">
            <span>Assessment Score:</span>
            <span className="text-indigo-600 dark:text-indigo-400">{percentage}%</span>
            <span className="text-slate-400">({correct}/{total} correct)</span>
          </div>

          {/* Explanation Text */}
          <div className="max-w-xl text-center text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-8 bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
            {info.summary}
          </div>

          {/* Primary Action Button */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
            <button
              onClick={onStartLearning}
              className="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 text-base"
            >
              <Sparkles className="w-4 h-4" />
              Start Personalized Learning
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Adaptive Roadmap Strategy */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-500" />
          How Your AI Tutor Adapts for {detectedLevel} Level
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
          {info.approach.map((point, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{point}</span>
            </div>
          ))}
        </div>

        {/* Category Breakdown */}
        {breakdownByCategory && Object.keys(breakdownByCategory).length > 0 && (
          <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Diagnostic Category Breakdown
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(breakdownByCategory).map(([category, stats]) => {
                const catPercent = Math.round((stats.correct / stats.total) * 100);
                return (
                  <div
                    key={category}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center justify-between"
                  >
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{category}</span>
                    <span className="text-xs font-mono font-semibold text-slate-900 dark:text-white">
                      {stats.correct}/{stats.total} ({catPercent}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Override / Retake Options */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <button
            onClick={onRetake}
            className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1.5 font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Retake Diagnostic Assessment
          </button>

          <div className="flex items-center gap-2">
            <span className="text-slate-400">Prefer a different level?</span>
            {(['Beginner', 'Intermediate', 'Advanced'] as SkillLevel[]).map((lvl) => (
              <button
                key={lvl}
                onClick={() => onChangeLevelManually(lvl)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  detectedLevel === lvl
                    ? 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold'
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
