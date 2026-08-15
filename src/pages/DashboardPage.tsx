import React, { useState, useMemo } from 'react';
import { Course, Topic, SkillLevel, TopicQuizResult, AssessmentResultData } from '../types';
import { getAllTopics } from '../data/courses';
import { TopicCard } from '../components/TopicCard';
import { SkillLevelBadge } from '../components/SkillLevelBadge';
import {
  BookOpen,
  ArrowRight,
  Search,
  CheckCircle2,
  BrainCircuit,
  Flame,
} from 'lucide-react';

interface DashboardPageProps {
  course: Course;
  level: SkillLevel;
  assessmentResult: AssessmentResultData | null;
  completedTopicIds: string[];
  currentTopicId: string | null;
  quizScores: Record<string, TopicQuizResult>;
  onToggleComplete: (topicId: string) => void;
  onSelectTopicForLearn: (topic) => void;
  onSelectTopicForPractice: (topic) => void;
  onRetakeAssessment: () => void;
  onChangeCourse: () => void;
  onChangeLevel: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  course,
  level,
  assessmentResult,
  completedTopicIds,
  currentTopicId,
  quizScores,
  onToggleComplete,
  onSelectTopicForLearn,
  onSelectTopicForPractice,
  onRetakeAssessment,
  onChangeCourse,
  onChangeLevel,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModuleFilter, setActiveModuleFilter] = useState<string>('all');

  const allTopics = useMemo(() => getAllTopics(course), [course]);
  const totalTopics = allTopics.length;
  const completedInCourse = allTopics.filter(t => completedTopicIds.includes(t.id));
  const completedCount = completedInCourse.length;
  const progressPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  // Active current topic
  const activeTopic = useMemo(() => {
    if (currentTopicId) {
      const found = allTopics.find(t => t.id === currentTopicId);
      if (found) return found;
    }
    const firstIncomplete = allTopics.find(t => !completedTopicIds.includes(t.id));
    return firstIncomplete || allTopics[0];
  }, [allTopics, currentTopicId, completedTopicIds]);

  // Filtered topics
  const filteredTopics = useMemo(() => {
    return allTopics.filter(topic => {
      const matchesSearch =
        topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (topic.keyTerms && topic.keyTerms.some(k => k.toLowerCase().includes(searchQuery.toLowerCase())));

      const matchesModule =
        activeModuleFilter === 'all'
          ? true
          : activeModuleFilter === 'completed'
          ? completedTopicIds.includes(topic.id)
          : activeModuleFilter === 'pending'
          ? !completedTopicIds.includes(topic.id)
          : topic.module.toLowerCase() === activeModuleFilter.toLowerCase();

      return matchesSearch && matchesModule;
    });
  }, [allTopics, searchQuery, activeModuleFilter, completedTopicIds]);

  return (
    <div id="dashboard-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-white">
      {/* Top Banner / Summary Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-zinc-800 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30">
                {course.title}
              </span>
              <SkillLevelBadge level={level} size="sm" />
              <button
                type="button"
                onClick={onChangeLevel}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors border border-zinc-700"
              >
                Change Level
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              {course.title} Learning Path
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {course.description}
            </p>

            {/* Assessment Result Badge Info */}
            <div className="pt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-300">
              {assessmentResult ? (
                <div className="flex items-center gap-2 bg-black/50 px-3.5 py-1.5 rounded-xl border border-zinc-800">
                  <BrainCircuit className="w-4 h-4 text-orange-400" />
                  <span>
                    Assessed Score: <strong className="text-white">{assessmentResult.percentage}%</strong> ({assessmentResult.correct}/{assessmentResult.total})
                  </span>
                  <button
                    onClick={onRetakeAssessment}
                    className="text-orange-400 hover:text-orange-300 underline ml-1 text-[11px]"
                  >
                    Retake
                  </button>
                </div>
              ) : (
                <button
                  onClick={onRetakeAssessment}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-bold transition-colors"
                >
                  <BrainCircuit className="w-3.5 h-3.5" />
                  <span>Take Diagnostic Assessment</span>
                </button>
              )}

              {activeTopic && (
                <div className="flex items-center gap-1.5 text-zinc-300">
                  <Flame className="w-4 h-4 text-orange-400" />
                  <span>Next: <strong className="text-white">#{activeTopic.number}. {activeTopic.title}</strong></span>
                </div>
              )}
            </div>
          </div>

          {/* Progress metric & continue learning action */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 bg-black/40 p-5 rounded-2xl border border-zinc-800 shrink-0 min-w-[260px]">
            <div className="w-full">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-1.5">
                <span>Curriculum Progress</span>
                <span className="font-bold text-orange-400 text-sm">{progressPercent}%</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-2.5 overflow-hidden mb-2">
                <div
                  className="bg-gradient-to-r from-orange-500 to-amber-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs text-zinc-500">
                {completedCount} of {totalTopics} topics completed
              </span>
            </div>

            {activeTopic && (
              <button
                type="button"
                id="continue-learning-dashboard-btn"
                onClick={() => onSelectTopicForLearn(activeTopic)}
                className="w-full py-3 px-5 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-extrabold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 cursor-pointer"
              >
                <span>Continue Learning</span>
                <ArrowRight className="w-4 h-4 text-black" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Curriculum Explorer Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-orange-400" />
            <span>Curriculum Modules & Topics</span>
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Select any topic to receive tailored AI explanations, interactive visualizers, or practice questions.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics, keywords..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-zinc-900 border border-zinc-800 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-white placeholder:text-zinc-500"
          />
        </div>
      </div>

      {/* Module Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 text-xs no-scrollbar">
        <button
          type="button"
          onClick={() => setActiveModuleFilter('all')}
          className={`px-3.5 py-1.5 rounded-xl font-semibold transition-colors whitespace-nowrap ${
            activeModuleFilter === 'all'
              ? 'bg-orange-500 text-black font-bold'
              : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800'
          }`}
        >
          All Topics ({totalTopics})
        </button>

        {course.modules.map(mod => (
          <button
            key={mod.id}
            type="button"
            onClick={() => setActiveModuleFilter(mod.name)}
            className={`px-3.5 py-1.5 rounded-xl font-semibold transition-colors whitespace-nowrap ${
              activeModuleFilter.toLowerCase() === mod.name.toLowerCase()
                ? 'bg-orange-500 text-black font-bold'
                : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800'
            }`}
          >
            {mod.name} ({mod.topics.length})
          </button>
        ))}

        <button
          type="button"
          onClick={() => setActiveModuleFilter('completed')}
          className={`px-3.5 py-1.5 rounded-xl font-semibold transition-colors whitespace-nowrap flex items-center gap-1.5 ${
            activeModuleFilter === 'completed'
              ? 'bg-emerald-600 text-white font-bold'
              : 'bg-zinc-900 border border-zinc-800 text-emerald-400 hover:bg-zinc-800'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Completed ({completedCount})</span>
        </button>
      </div>

      {/* Topics List */}
      <div className="space-y-3">
        {filteredTopics.length === 0 ? (
          <div className="p-8 text-center bg-zinc-900 rounded-2xl border border-zinc-800">
            <p className="text-sm font-semibold text-zinc-300 mb-1">No topics found</p>
            <p className="text-xs text-zinc-500 mb-4">
              Try adjusting your search query or filter selection.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveModuleFilter('all');
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            >
              Clear filters
            </button>
          </div>
        ) : (
          filteredTopics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              isCompleted={completedTopicIds.includes(topic.id)}
              isCurrent={activeTopic?.id === topic.id}
              quizResult={quizScores[topic.id]}
              onToggleComplete={onToggleComplete}
              onLearnTopic={onSelectTopicForLearn}
              onPracticeTopic={onSelectTopicForPractice}
            />
          ))
        )}
      </div>
    </div>
  );
};

