import { useState, useEffect, useCallback, useRef } from 'react';
import { Course, Topic, SkillLevel, QuizQuestion, TopicQuizResult } from '../types';
import { getAllTopics } from '../data/courses';
import { QuizCard } from '../components/QuizCard';
import { generateTopicPractice } from '../services/aiService';
import {
  Sparkles,
  Loader2,
  Award,
  RefreshCw,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ListOrdered,
} from 'lucide-react';

interface PracticePageProps {
  course: Course;
  level: SkillLevel;
  currentTopicId: string | null;
  savedQuizResult?: TopicQuizResult;
  onSaveQuizScore: (topicId: string, score: number, total: number) => void;
  onSelectTopic: (topicId: string) => void;
  onGoToTutor: (topic: Topic) => void;
}

export function PracticePage({
  course,
  level,
  currentTopicId,
  savedQuizResult,
  onSaveQuizScore,
  onSelectTopic,
  onGoToTutor,
}: PracticePageProps) {
  const allTopics = getAllTopics(course);
  const activeTopic = allTopics.find(t => t.id === currentTopicId) || allTopics[0];

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // User responses state: questionId -> boolean (correct)
  const [answersState, setAnswersState] = useState<Record<string, boolean>>({});
  const [isQuizCompleted, setIsQuizCompleted] = useState<boolean>(false);

  const abortControllerRef = useRef<AbortController | null>(null);

  const loadQuestions = useCallback(
    async (forceRegenerate: boolean = false) => {
      if (isLoading) return;
      setIsLoading(true);
      setErrorMessage(null);
      setAnswersState({});
      setIsQuizCompleted(false);

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        const generated = await generateTopicPractice(
          {
            course: course.title,
            level,
            topic: activeTopic.title,
            topicDescription: activeTopic.description,
          },
          abortControllerRef.current.signal
        );

        setQuestions(generated);
      } catch (error: any) {
        if (error.name === 'AbortError') return;
        console.error('Failed to generate practice quiz:', error);
        setErrorMessage(
          error.message || 'Unable to generate practice questions right now.'
        );
      } finally {
        setIsLoading(false);
      }
    },
    [activeTopic, course.title, level, isLoading]
  );

  // Load questions when active topic or level changes
  useEffect(() => {
    loadQuestions();
  }, [activeTopic.id, level, course.id]);

  const handleAnswerSubmitted = (questionId: string, isCorrect: boolean) => {
    setAnswersState(prev => {
      const updated = { ...prev, [questionId]: isCorrect };
      // If all questions answered, calculate and save score
      if (questions.length > 0 && Object.keys(updated).length >= questions.length) {
        const correctCount = Object.values(updated).filter(Boolean).length;
        setIsQuizCompleted(true);
        onSaveQuizScore(activeTopic.id, correctCount, questions.length);
      }
      return updated;
    });
  };

  const answeredCount = Object.keys(answersState).length;
  const correctCount = Object.values(answersState).filter(Boolean).length;
  const totalCount = questions.length;
  const currentScorePercentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Context Banner */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
              {course.shortName}
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
              Level: {level}
            </span>
          </div>

          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Practice: #{activeTopic.number}. {activeTopic.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Interactive AI-generated questions adapted for your learning level.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            id="regenerate-quiz-btn"
            onClick={() => loadQuestions(true)}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50 transition-colors"
            title="Generate new questions"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>New Questions</span>
          </button>

          <button
            type="button"
            id="ask-tutor-from-practice-btn"
            onClick={() => onGoToTutor(activeTopic)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-sky-600 text-white hover:bg-sky-700 transition-colors shadow-2xs"
          >
            <span>Learn Topic</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Score Summary Card (when answered or saved) */}
      {(isQuizCompleted || savedQuizResult) && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-sky-500/10 to-indigo-500/10 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-emerald-600 text-white shadow-xs">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {isQuizCompleted ? 'Quiz Completed!' : 'Previous Score Recorded'}
              </h3>
              <p className="text-xs text-slate-600">
                {isQuizCompleted
                  ? `You answered ${correctCount} out of ${totalCount} questions correctly (${currentScorePercentage}%).`
                  : `Last recorded result: ${savedQuizResult?.score} / ${savedQuizResult?.total} (${savedQuizResult?.percentage}%).`}
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-2xl font-black text-emerald-600 font-mono">
              {isQuizCompleted ? `${currentScorePercentage}%` : `${savedQuizResult?.percentage}%`}
            </span>
          </div>
        </div>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 shadow-xs flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 text-sky-600 animate-spin" />
          <p className="text-sm font-bold text-slate-800">
            AI Tutor is crafting {level}-level practice questions...
          </p>
          <p className="text-xs text-slate-400">
            Preparing MCQs, True/False, Short answers, and coding problems for {activeTopic.title}.
          </p>
        </div>
      )}

      {/* Error state */}
      {errorMessage && !isLoading && (
        <div className="p-6 text-center bg-rose-50 rounded-3xl border border-rose-200 text-rose-900 flex flex-col items-center justify-center gap-3">
          <AlertCircle className="w-8 h-8 text-rose-600" />
          <p className="text-sm font-bold">{errorMessage}</p>
          <button
            type="button"
            onClick={() => loadQuestions(true)}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Questions list */}
      {!isLoading && !errorMessage && questions.length > 0 && (
        <div className="space-y-4">
          {questions.map((q, idx) => (
            <QuizCard
              key={q.id || `q-${idx}`}
              question={q}
              index={idx}
              total={questions.length}
              level={level}
              onAnswerSubmitted={handleAnswerSubmitted}
            />
          ))}
        </div>
      )}
    </div>
  );
}
