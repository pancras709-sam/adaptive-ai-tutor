import { useState } from 'react';
import { Course, Topic, SkillLevel, TopicQuizResult } from '../types';
import { getAllTopics } from '../data/courses';
import { ProgressBar } from '../components/ProgressBar';
import {
  BarChart3,
  Award,
  CheckCircle2,
  Circle,
  BookOpen,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Layers,
  Flame,
  Calendar,
} from 'lucide-react';

interface ProgressPageProps {
  course: Course;
  level: SkillLevel;
  completedTopicIds: string[];
  currentTopicId: string | null;
  quizScores: Record<string, TopicQuizResult>;
  onToggleComplete: (topicId: string) => void;
  onGoToTopic: (topic: Topic) => void;
  onPracticeTopic: (topic: Topic) => void;
  onChangeCourse: () => void;
  onChangeLevel: () => void;
  onResetProgress: () => void;
}

export function ProgressPage({
  course,
  level,
  completedTopicIds,
  currentTopicId,
  quizScores,
  onToggleComplete,
  onGoToTopic,
  onPracticeTopic,
  onChangeCourse,
  onChangeLevel,
  onResetProgress,
}: ProgressPageProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const allTopics = getAllTopics(course);
  const totalTopics = allTopics.length;
  const completedCount = allTopics.filter(t => completedTopicIds.includes(t.id)).length;
  const progressPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  const currentTopic = allTopics.find(t => t.id === currentTopicId) || allTopics[0];

  // Calculate Quiz stats
  const takenQuizzes = allTopics
    .map(t => ({ topic: t, quiz: quizScores[t.id] }))
    .filter(item => Boolean(item.quiz));

  const averageScore =
    takenQuizzes.length > 0
      ? Math.round(
          takenQuizzes.reduce((sum, item) => sum + item.quiz.percentage, 0) / takenQuizzes.length
        )
      : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-slate-900 text-white">
              {course.title}
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
              Level: {level}
            </span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Learning Progress & Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time mastery tracking persisted locally in your browser.
          </p>
        </div>

        {/* Quick config options */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onChangeCourse}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            Switch Course
          </button>
          <button
            type="button"
            onClick={onChangeLevel}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-sky-50 border border-sky-200 text-sky-700 hover:bg-sky-100 transition-colors"
          >
            Change Level
          </button>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Completion
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-black text-slate-900">{progressPercent}%</p>
          <p className="text-xs text-slate-500 mt-1">
            {completedCount} / {totalTopics} topics completed
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Quiz Average
            </span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-3xl font-black text-slate-900">
            {takenQuizzes.length > 0 ? `${averageScore}%` : '—'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {takenQuizzes.length} {takenQuizzes.length === 1 ? 'quiz' : 'quizzes'} taken
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Current Topic
            </span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-lg font-bold text-slate-900 truncate">
            {currentTopic?.title || 'None'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            #{currentTopic?.number} in {currentTopic?.module}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Skill Profile
            </span>
            <Sparkles className="w-4 h-4 text-sky-600" />
          </div>
          <p className="text-lg font-bold text-slate-900">{level}</p>
          <p className="text-xs text-slate-500 mt-1">{course.shortName}</p>
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
        <h3 className="text-base font-bold text-slate-900 mb-2">
          {course.title} Milestone Tracker
        </h3>
        <ProgressBar progress={progressPercent} size="lg" className="mb-4" />
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>0% Started</span>
          <span>50% Intermediate Milestone</span>
          <span>100% Mastery</span>
        </div>
      </div>

      {/* Topics Breakdown List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Curriculum Checklist
            </h3>
            <p className="text-xs text-slate-500">
              Check off topics as you understand them or take quizzes to verify comprehension.
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {allTopics.map((topic) => {
            const isDone = completedTopicIds.includes(topic.id);
            const isCurr = currentTopic?.id === topic.id;
            const quizRes = quizScores[topic.id];

            return (
              <div
                key={topic.id}
                className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isDone
                    ? 'bg-emerald-50/20 border-emerald-200'
                    : isCurr
                    ? 'bg-sky-50/20 border-sky-200'
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(topic.id)}
                    className="text-slate-400 hover:text-emerald-600 transition-colors focus:outline-hidden"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300" />
                    )}
                  </button>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-400">
                        #{topic.number}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {topic.title}
                      </h4>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 hidden sm:inline-block">
                        {topic.module}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  {quizRes && (
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-amber-600" />
                      <span>{quizRes.percentage}%</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onGoToTopic(topic)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
                  >
                    Learn
                  </button>

                  <button
                    type="button"
                    onClick={() => onPracticeTopic(topic)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                  >
                    Practice
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reset Progress Section */}
      <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Reset Progress
          </h4>
          <p className="text-xs text-slate-500">
            Clear all completed topic checkboxes and stored quiz scores.
          </p>
        </div>

        {confirmReset ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-3 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 transition-colors"
            >
              Confirm Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            id="reset-progress-btn"
            onClick={() => setConfirmReset(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All Progress</span>
          </button>
        )}
      </div>
    </div>
  );
}
