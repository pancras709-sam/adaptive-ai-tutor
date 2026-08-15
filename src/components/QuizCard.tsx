import { useState } from 'react';
import { QuizQuestion, SkillLevel } from '../types';
import { CodeBlock } from './CodeBlock';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Code,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';

interface QuizCardProps {
  question: QuizQuestion;
  index: number;
  total: number;
  level: SkillLevel;
  onAnswerSubmitted: (questionId: string, isCorrect: boolean) => void;
  userAnswer?: string;
  isSubmitted?: boolean;
}

export function QuizCard({
  question,
  index,
  total,
  level,
  onAnswerSubmitted,
  userAnswer: initialAnswer = '',
  isSubmitted: initialSubmitted = false,
}: QuizCardProps) {
  const [selectedOption, setSelectedOption] = useState<string>(initialAnswer);
  const [shortAnswerInput, setShortAnswerInput] = useState<string>(initialAnswer);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(initialSubmitted);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  const isCoding = question.type === 'coding';
  const isShortAnswer = question.type === 'short_answer';
  const isChoiceBased = question.type === 'mcq' || question.type === 'true_false';

  const checkAnswerCorrectness = (answer: string): boolean => {
    if (isCoding) {
      // For coding questions, checking completion / understanding
      return true;
    }
    const cleanUser = (answer || '').trim().toLowerCase();
    const cleanCorrect = (question.correctAnswer || '').trim().toLowerCase();
    return cleanUser.length > 0 && cleanUser === cleanCorrect;
  };

  const currentAnswer = isShortAnswer ? shortAnswerInput : selectedOption;
  const isCorrect = isSubmitted ? checkAnswerCorrectness(currentAnswer) : false;

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentAnswer.trim() && !isCoding) return;

    setIsSubmitted(true);
    const correct = checkAnswerCorrectness(currentAnswer);
    onAnswerSubmitted(question.id, correct);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSelectedOption('');
    setShortAnswerInput('');
    setShowHint(false);
    setShowSolution(false);
  };

  const getTypeLabel = () => {
    switch (question.type) {
      case 'mcq':
        return 'Multiple Choice';
      case 'true_false':
        return 'True / False';
      case 'short_answer':
        return 'Short Answer';
      case 'coding':
        return 'Coding Challenge';
    }
  };

  return (
    <div
      id={`quiz-question-card-${question.id}`}
      className="p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 shadow-xs mb-4 transition-all"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-slate-900 text-white font-mono">
            Q{index + 1} of {total}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
            {getTypeLabel()}
          </span>
        </div>
        <span className="text-xs font-medium text-slate-500">
          Level: <strong className="text-slate-700">{level}</strong>
        </span>
      </div>

      {/* Question Prompt */}
      <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-4 leading-snug">
        {question.question}
      </h4>

      {/* Choice based (MCQ / True False) */}
      {isChoiceBased && Array.isArray(question.options) && (
        <div className="space-y-2.5 mb-4">
          {question.options.map((opt, i) => {
            const isSelected = selectedOption === opt;
            let optionStyle = 'border-slate-200 hover:border-slate-300 bg-white text-slate-800';

            if (isSubmitted) {
              const isCorrectOpt = (opt || '').trim().toLowerCase() === (question.correctAnswer || '').trim().toLowerCase();
              if (isCorrectOpt) {
                optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold ring-1 ring-emerald-500';
              } else if (isSelected && !isCorrectOpt) {
                optionStyle = 'border-rose-500 bg-rose-50 text-rose-900 ring-1 ring-rose-500';
              } else {
                optionStyle = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
              }
            } else if (isSelected) {
              optionStyle = 'border-sky-500 bg-sky-50/60 text-sky-900 font-semibold ring-1 ring-sky-500';
            }

            return (
              <label
                key={i}
                id={`q-${question.id}-opt-${i}`}
                className={`flex items-start gap-3 p-3.5 rounded-xl border text-sm cursor-pointer transition-all ${optionStyle}`}
              >
                <input
                  type="radio"
                  name={`quiz-${question.id}`}
                  value={opt}
                  checked={isSelected}
                  disabled={isSubmitted}
                  onChange={() => setSelectedOption(opt)}
                  className="mt-0.5 text-sky-600 focus:ring-sky-500"
                />
                <span className="flex-1">{opt}</span>
              </label>
            );
          })}
        </div>
      )}

      {/* Short answer input */}
      {isShortAnswer && (
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={shortAnswerInput}
              disabled={isSubmitted}
              onChange={(e) => setShortAnswerInput(e.target.value)}
              placeholder="Type your answer here..."
              className="flex-1 px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 text-slate-900 disabled:opacity-75"
            />
          </div>
        </form>
      )}

      {/* Coding problem specific inputs / display */}
      {isCoding && (
        <div className="mb-4 space-y-3">
          {(question.exampleInput || question.exampleOutput) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono">
              {question.exampleInput && (
                <div>
                  <span className="font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                    Example Input:
                  </span>
                  <div className="p-2 rounded bg-white border border-slate-200 text-slate-800">
                    {question.exampleInput}
                  </div>
                </div>
              )}
              {question.exampleOutput && (
                <div>
                  <span className="font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                    Example Output:
                  </span>
                  <div className="p-2 rounded bg-white border border-slate-200 text-emerald-700 font-semibold">
                    {question.exampleOutput}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Hint disclosure */}
          {question.hint && (
            <div className="pt-1">
              <button
                type="button"
                id={`hint-btn-${question.id}`}
                onClick={() => setShowHint(!showHint)}
                className="text-xs font-semibold text-sky-700 hover:text-sky-800 flex items-center gap-1.5 transition-colors"
              >
                <HelpCircle className="w-4 h-4" />
                <span>{showHint ? 'Hide Hint' : 'Need a hint?'}</span>
              </button>
              {showHint && (
                <div className="mt-2 p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900 leading-relaxed">
                  <strong>Hint:</strong> {question.hint}
                </div>
              )}
            </div>
          )}

          {/* Solution toggle */}
          {question.solutionCode && (
            <div className="pt-2">
              <button
                type="button"
                id={`toggle-solution-btn-${question.id}`}
                onClick={() => setShowSolution(!showSolution)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
              >
                {showSolution ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    <span>Hide Solution</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    <span>Show Solution</span>
                  </>
                )}
              </button>

              {showSolution && (
                <div className="mt-3">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1 flex items-center gap-1">
                    <Code className="w-3.5 h-3.5 text-slate-500" /> Reference Solution:
                  </span>
                  <CodeBlock
                    code={question.solutionCode}
                    language={question.solutionCode.includes('def ') ? 'python' : 'java'}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      {!isSubmitted ? (
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <span className="text-xs text-slate-400">
            {isCoding ? 'Review problem and check your solution' : 'Select an answer to proceed'}
          </span>
          <button
            type="button"
            id={`submit-answer-btn-${question.id}`}
            onClick={() => handleSubmit()}
            disabled={!currentAnswer.trim() && !isCoding}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs"
          >
            <span>{isCoding ? 'Mark Completed' : 'Submit Answer'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="pt-3 border-t border-slate-100">
          {/* Result Alert */}
          <div
            className={`p-4 rounded-xl mb-3 flex items-start gap-3 text-xs leading-relaxed ${
              isCoding
                ? 'bg-sky-50 border border-sky-200 text-sky-900'
                : isCorrect
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border border-rose-200 text-rose-900'
            }`}
          >
            {isCoding ? (
              <Sparkles className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
            ) : isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            )}

            <div className="flex-1">
              <p className="font-bold text-sm mb-1">
                {isCoding
                  ? 'Coding Challenge Completed'
                  : isCorrect
                  ? 'Correct!'
                  : 'Incorrect'}
              </p>
              {!isCorrect && !isCoding && (
                <p className="mb-1 text-slate-700">
                  <strong>Correct Answer:</strong> {question.correctAnswer}
                </p>
              )}
              <p className="text-slate-600 leading-normal">
                <strong>Explanation:</strong> {question.explanation}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end">
            <button
              type="button"
              id={`try-again-btn-${question.id}`}
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
