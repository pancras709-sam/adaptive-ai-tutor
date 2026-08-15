import React, { useState } from 'react';
import { CourseId, AssessmentResultData, SkillLevel } from '../types';
import { getAssessmentQuestions, evaluateAssessment } from '../data/assessmentQuestions';
import { CodeBlock } from './CodeBlock';
import { CheckCircle2, ArrowRight, ArrowLeft, BrainCircuit, ShieldCheck, Clock } from 'lucide-react';

interface AssessmentProps {
  courseId: CourseId;
  courseTitle: string;
  onComplete: (result: AssessmentResultData) => void;
  onCancel: () => void;
}

export const Assessment: React.FC<AssessmentProps> = ({
  courseId,
  courseTitle,
  onComplete,
  onCancel,
}) => {
  const questions = getAssessmentQuestions(courseId);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const currentQ = questions[currentIndex];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const handleSelectOption = (optionIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQ.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    const result = evaluateAssessment(courseId, selectedAnswers);
    setTimeout(() => {
      onComplete(result);
    }, 600);
  };

  const isCurrentAnswered = selectedAnswers[currentQ.id] !== undefined;

  return (
    <div id="assessment-container" className="max-w-3xl mx-auto py-6 px-4 sm:px-6">
      {/* Header Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Initial Diagnostic Test
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {courseTitle} Skill Assessment
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg font-mono">
              Question {currentIndex + 1} of {totalQuestions}
            </span>
            <button
              onClick={onCancel}
              className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="pt-4 flex items-center gap-3">
          <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold">
            {progressPercent}% Complete
          </span>
        </div>
      </div>

      {/* Active Question Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        {/* Category Pill */}
        <div className="mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900">
            <ShieldCheck className="w-3.5 h-3.5" />
            {currentQ.topicCategory}
          </span>
        </div>

        {/* Question Text */}
        <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 leading-relaxed">
          {currentQ.question}
        </h3>

        {/* Optional Code Snippet */}
        {currentQ.codeSnippet && (
          <div className="mb-6">
            <CodeBlock
              code={currentQ.codeSnippet}
              language={courseId === 'python' ? 'python' : 'java'}
            />
          </div>
        )}

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {currentQ.options.map((option, idx) => {
            const isSelected = selectedAnswers[currentQ.id] === idx;
            const letter = String.fromCharCode(65 + idx);

            return (
              <button
                key={idx}
                id={`option-${currentQ.id}-${idx}`}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-start gap-3.5 ${
                  isSelected
                    ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-950 dark:text-indigo-100 ring-2 ring-indigo-500/20 font-medium'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold font-mono shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {letter}
                </span>
                <span className="text-sm sm:text-base pt-0.5 leading-relaxed font-mono">
                  {option}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation Footer */}
        <div className="flex items-center justify-between gap-4 pt-8 mt-6 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-colors flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> Previous
          </button>

          {currentIndex === totalQuestions - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || answeredCount === 0}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white shadow-sm flex items-center gap-2 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              {isSubmitting ? 'Evaluating...' : 'Complete & View Level'}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!isCurrentAnswered}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white shadow-sm flex items-center gap-2 transition-colors"
            >
              Next Question <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
