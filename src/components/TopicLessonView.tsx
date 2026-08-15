import React, { useState, useEffect } from 'react';
import { Course, Topic, SkillLevel, TopicQuickCheck } from '../types';
import { CodeBlock } from './CodeBlock';
import { Visualizer } from './Visualizer';
import { SkillLevelBadge } from './SkillLevelBadge';
import { VoiceListenButton } from './voice/VoiceListenButton';
import {
  BookOpen,
  Sparkles,
  Eye,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  Code2,
  ListOrdered,
  Lightbulb,
  Cpu,
  Mic,
  MessageSquare,
  Volume2,
} from 'lucide-react';

interface TopicLessonViewProps {
  course: Course;
  topic: Topic;
  level: SkillLevel;
  onOpenChatWithPrompt?: (prompt: string) => void;
  onOpenChatWithVoice?: () => void;
  onPracticeTopic: () => void;
  onNextTopic?: () => void;
}

export const TopicLessonView: React.FC<TopicLessonViewProps> = ({
  course,
  topic,
  level,
  onOpenChatWithPrompt,
  onOpenChatWithVoice,
  onPracticeTopic,
  onNextTopic,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasCheckedAnswer, setHasCheckedAnswer] = useState<boolean>(false);

  // Reset quiz state when topic or level changes
  useEffect(() => {
    setSelectedAnswer(null);
    setHasCheckedAnswer(false);
  }, [topic?.id, level]);

  // Generate customized explanations per level with an engaging, growth mindset
  const getLevelConceptExplanation = () => {
    switch (level) {
      case 'Beginner':
        return {
          title: `🌟 Curiosity Spark & Concept: ${topic.title}`,
          content: `${topic.description} Think of ${topic.title} like a superpower in your programming toolkit! Instead of memorizing abstract syntax, picture how everyday objects work: like labeled organizers, playlists, or game inventories. Every command you write tells the computer to store, organize, or transform information with clear intention.`,
          keyTakeaway: '🚀 Growth Tip: Coding is creative problem-solving! Focus on the intuition first—the syntax will become second nature as you build.',
        };
      case 'Intermediate':
        return {
          title: `🚀 Engineering Intuition: ${topic.title}`,
          content: `${topic.description} In real-world software engineering, mastering ${topic.title} is what separates basic scripts from robust applications. Focus on how memory is structured, how fast operations execute, and how top engineering teams use standard idioms in ${course.title} to build clean, maintainable systems.`,
          keyTakeaway: '💡 Pro Tip: Always evaluate trade-offs between readability, memory overhead, and execution speed.',
        };
      case 'Advanced':
        return {
          title: `⚡ High-Performance Architecture: ${topic.title}`,
          content: `${topic.description} In high-throughput distributed systems and mission-critical services, mastering ${topic.title} requires deep mechanical sympathy—optimizing contiguous CPU cache-locality, eliminating redundant memory allocations, and strictly mastering asymptotic runtime bounds.`,
          keyTakeaway: '🔬 Master Principle: Scrutinize amortized vs worst-case bounds, memory alignment, and concurrency guarantees.',
        };
    }
  };

  const getStepByStepWalkthrough = () => {
    if (topic.stepByStep && topic.stepByStep.length > 0) {
      return topic.stepByStep;
    }
    return [
      `1. Memory Allocation: The system reserves memory suited for ${topic.title}.`,
      `2. Data Population: Elements or variables are instantiated sequentially or linked via references.`,
      `3. Operation Execution: The algorithm or function traverses and mutates values according to program logic.`,
      `4. Return / Output: Resulting state or mutated data is returned to the caller.`,
    ];
  };

  const getEffectiveQuickCheck = (): TopicQuickCheck => {
    if (topic.quickCheck && Array.isArray(topic.quickCheck.options) && topic.quickCheck.options.length > 0) {
      return topic.quickCheck;
    }
    return {
      question: `What is the primary role of ${topic.title} in ${course.title}?`,
      options: [
        `It provides a structured way to manage and process data in ${course.shortName}.`,
        `It is deprecated in modern programming and rarely used.`,
        `It is only used for rendering graphics and visual assets.`,
        `It can only be used with third-party external hardware.`,
      ],
      correctAnswer: 0,
      explanation: `${topic.title} is a core building block in ${course.title} designed to make programs organized, readable, and efficient.`,
    };
  };

  const conceptData = getLevelConceptExplanation();
  const stepWalkthrough = getStepByStepWalkthrough();
  const quickCheckData = getEffectiveQuickCheck();

  const handleOptionSelect = (idx: number) => {
    setSelectedAnswer(idx);
    setHasCheckedAnswer(true);
  };

  const isCorrect = selectedAnswer === quickCheckData.correctAnswer;

  // Complete text for the "Explain Aloud" feature
  const fullLessonSpokenText = `${topic.title} in ${course.title}. ${conceptData.content} For the ${level} skill level, keep this key focus in mind: ${conceptData.keyTakeaway}. ${topic.realWorldExample ? `Real world scenario: ${topic.realWorldExample}` : ''}`;

  return (
    <div id="topic-lesson-view" className="space-y-6">
      {/* 1. Header & Quick Interactive Action Toolbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                Topic #{topic.number}
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                {topic.category}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {topic.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <SkillLevelBadge level={level} size="sm" />
          </div>
        </div>

        {/* PRIMARY ACTION BUTTONS: Ask AI | 🎤 Ask by Voice | 🔊 Explain Aloud */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {/* Ask AI */}
          <button
            type="button"
            id="lesson-ask-ai-btn"
            onClick={() => onOpenChatWithPrompt?.(`Explain ${topic.title} for ${level} level`)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 transition-colors shadow-xs"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Ask AI</span>
          </button>

          {/* 🎤 Ask by Voice */}
          <button
            type="button"
            id="lesson-ask-by-voice-btn"
            onClick={() => {
              if (onOpenChatWithVoice) {
                onOpenChatWithVoice();
              } else {
                onOpenChatWithPrompt?.(`Explain ${topic.title}`);
              }
            }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/80 border border-rose-200 dark:border-rose-800 transition-colors shadow-xs"
          >
            <Mic className="w-4 h-4 text-rose-600 dark:text-rose-400" />
            <span>🎤 Ask by Voice</span>
          </button>

          {/* 🔊 Explain Aloud */}
          <VoiceListenButton
            text={fullLessonSpokenText}
            title={`${topic.title} Lesson`}
            trackId={`lesson-aloud-${topic.id}`}
            level={level}
            label="🔊 Explain Aloud"
            variant="hero"
          />
        </div>

        {/* Level Calibrated Explanation Box */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
            <Lightbulb className="w-4 h-4" />
            <span>1. Adaptive Concept Overview ({level} Level)</span>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-3">
            {conceptData.content}
          </p>
          <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 flex items-start gap-2.5 text-xs text-indigo-900 dark:text-indigo-300">
            <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <span><strong>Key Focus for {level}:</strong> {conceptData.keyTakeaway}</span>
          </div>
        </div>
      </div>

      {/* 2. Interactive Visualizer Component */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                2. Interactive Visual Learning
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Step-by-step visual animation for {topic.title}
              </p>
            </div>
          </div>
        </div>

        <Visualizer
          type={topic.visualizerType}
          topicTitle={topic.title}
          level={level}
        />
      </div>

      {/* 3. Real-World Example & Practical Scenario */}
      {topic.realWorldExample && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
            <Cpu className="w-4 h-4" />
            <span>3. Real-World Practical Example</span>
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {topic.realWorldExample}
          </p>
        </div>
      )}

      {/* 4. Code Snippet */}
      {topic.codeSnippet && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              <Code2 className="w-4 h-4 text-indigo-500" />
              <span>4. Clean Code Implementation ({course.shortName})</span>
            </div>
          </div>
          <CodeBlock
            code={topic.codeSnippet}
            language={course.id === 'python' ? 'python' : 'java'}
          />
        </div>
      )}

      {/* 5. Step-by-Step Execution Walkthrough */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
          <ListOrdered className="w-4 h-4 text-indigo-500" />
          <span>5. Step-by-Step Execution Trace</span>
        </div>
        <div className="space-y-2.5">
          {stepWalkthrough.map((step, idx) => (
            <div
              key={idx}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-3 font-mono"
            >
              <span className="w-5 h-5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 flex items-center justify-center text-xs font-bold shrink-0">
                {idx + 1}
              </span>
              <span className="leading-relaxed pt-0.5">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Quick Knowledge Verification */}
      {quickCheckData && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>6. Quick Concept Check</span>
          </div>

          <h4 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white mb-4">
            {quickCheckData.question}
          </h4>

          <div className="space-y-2.5 mb-4">
            {quickCheckData.options.map((option, idx) => {
              const isSelected = selectedAnswer === idx;
              let btnClass = 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 hover:border-slate-300';

              if (hasCheckedAnswer) {
                if (idx === quickCheckData.correctAnswer) {
                  btnClass = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold ring-1 ring-emerald-500';
                } else if (isSelected) {
                  btnClass = 'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                }
              } else if (isSelected) {
                btnClass = 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 font-medium';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-start justify-between gap-3 ${btnClass}`}
                >
                  <span className="leading-relaxed">{option}</span>
                  {hasCheckedAnswer && idx === quickCheckData.correctAnswer && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {hasCheckedAnswer && isSelected && idx !== quickCheckData.correctAnswer && (
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {hasCheckedAnswer && (
            <div
              className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed flex items-start gap-2.5 ${
                isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                  : 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200'
              }`}
            >
              <Sparkles className={`w-4 h-4 shrink-0 mt-0.5 ${isCorrect ? 'text-emerald-600' : 'text-amber-600'}`} />
              <div>
                <strong className="block mb-0.5">
                  {isCorrect ? '🎉 Spot on! Fantastic intuition!' : '💡 Great effort! Every attempt builds understanding:'}
                </strong>
                <span>{quickCheckData.explanation}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Action Footer for Lesson View */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => onOpenChatWithPrompt?.(`Explain ${topic.title} in more detail with another example for ${level} level`)}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 flex items-center justify-center gap-2 transition-colors"
        >
          <Sparkles className="w-4 h-4 text-indigo-500" />
          Ask AI Tutor a Question
        </button>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={onPracticeTopic}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            <span>Practice Questions</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {onNextTopic && (
            <button
              onClick={onNextTopic}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors"
            >
              Next Topic →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
