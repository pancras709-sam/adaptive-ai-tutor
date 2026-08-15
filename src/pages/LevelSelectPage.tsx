import { useState } from 'react';
import { SkillLevel } from '../types';
import { LevelCard } from '../components/LevelCard';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

interface LevelSelectPageProps {
  initialLevel: SkillLevel | null;
  onConfirmLevel: (level: SkillLevel) => void;
  onBack: () => void;
}

export function LevelSelectPage({
  initialLevel,
  onConfirmLevel,
  onBack,
}: LevelSelectPageProps) {
  const [selected, setSelected] = useState<SkillLevel>(initialLevel || 'Beginner');

  const levels: {
    level: SkillLevel;
    title: string;
    tagline: string;
    description: string;
    points: string[];
  }[] = [
    {
      level: 'Beginner',
      title: 'Beginner',
      tagline: 'Start from the fundamentals.',
      description:
        'Focus on core concepts with very simple language, intuitive analogies, small code examples, and jargon explained before usage.',
      points: [
        'Gentle step-by-step explanations',
        'Intuitive real-life analogies',
        'Short, digestible code snippets',
        'No prior background required',
      ],
    },
    {
      level: 'Intermediate',
      title: 'Intermediate',
      tagline: 'Build practical programming knowledge.',
      description:
        'Focus on practical applications, common software patterns, interview concepts, and standard library methods with moderate depth.',
      points: [
        'Technical & idiomatic explanations',
        'Real-world software scenarios',
        'Practical coding exercises',
        'Common interview focus areas',
      ],
    },
    {
      level: 'Advanced',
      title: 'Advanced',
      tagline: 'Master concepts and solve harder problems.',
      description:
        'Focus on deep technical architecture, algorithmic optimization, memory layout, Big-O time and space complexity, and tricky edge cases.',
      points: [
        'Deep technical dive & internals',
        'Big-O time & space complexity',
        'Edge cases & performance optimization',
        'Complex algorithmic challenges',
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back button */}
      <button
        type="button"
        id="level-select-back-btn"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" /> Step 1 of 2: Learning Profile
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
          How do you want to learn?
        </h2>
        <p className="text-sm sm:text-base text-zinc-400">
          Choose the learning mode that matches your current background. Your AI Tutor adapts tone, complexity, and quizzes accordingly.
        </p>
      </div>

      {/* Level cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {levels.map((lvl) => (
          <LevelCard
            key={lvl.level}
            level={lvl.level}
            title={lvl.title}
            tagline={lvl.tagline}
            description={lvl.description}
            points={lvl.points}
            isSelected={selected === lvl.level}
            onSelect={(l) => setSelected(l)}
          />
        ))}
      </div>

      {/* Continue button */}
      <div className="flex justify-center">
        <button
          type="button"
          id="confirm-level-btn"
          onClick={() => onConfirmLevel(selected)}
          className="px-8 py-3.5 rounded-2xl bg-orange-500 text-black font-bold text-sm hover:bg-orange-400 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/25"
        >
          <span>Continue to Course Selection</span>
          <ArrowRight className="w-4 h-4 text-black" />
        </button>
      </div>
    </div>
  );
}

