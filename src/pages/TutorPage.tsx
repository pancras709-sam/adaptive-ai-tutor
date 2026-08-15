import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Course, Topic, SkillLevel, ChatMessage } from '../types';
import { getAllTopics, getNextTopic, getPreviousTopic } from '../data/courses';
import { TutorChat } from '../components/TutorChat';
import { TopicLessonView } from '../components/TopicLessonView';
import { askAITutor } from '../services/aiService';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  ListOrdered,
  Layers,
  MessageSquare,
  GraduationCap,
} from 'lucide-react';

interface TutorPageProps {
  course: Course;
  level: SkillLevel;
  currentTopicId: string | null;
  completedTopicIds: string[];
  onSelectTopic: (topicId: string) => void;
  onPracticeTopic: (topic: Topic) => void;
  onToggleComplete: (topicId: string) => void;
}

export const TutorPage: React.FC<TutorPageProps> = ({
  course,
  level,
  currentTopicId,
  completedTopicIds,
  onSelectTopic,
  onPracticeTopic,
  onToggleComplete,
}) => {
  const allTopics = getAllTopics(course);
  const activeTopic = allTopics.find(t => t.id === currentTopicId) || allTopics[0];

  const nextTopic = getNextTopic(course, activeTopic.id);
  const prevTopic = getPreviousTopic(course, activeTopic.id);
  const isCompleted = completedTopicIds.includes(activeTopic.id);

  // Active view tab: 'lesson' (structured pedagogical breakdown + visualizer) vs 'chat' (AI tutor conversation)
  const [activeTab, setActiveTab] = useState<'lesson' | 'chat'>('lesson');
  const [showTopicDrawer, setShowTopicDrawer] = useState<boolean>(false);

  // Chat messages state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const lastPromptRef = useRef<string>('');
  const abortControllerRef = useRef<AbortController | null>(null);

  // Reset or clear messages when switching topic or level
  useEffect(() => {
    setMessages([]);
    setErrorMessage(null);
    setIsLoading(false);
  }, [activeTopic.id, level, course.id]);

  const handleSendMessage = useCallback(
    async (question: string) => {
      if (!question.trim() || isLoading) return;

      lastPromptRef.current = question;
      setErrorMessage(null);
      setIsLoading(true);

      const userMsg: ChatMessage = {
        id: `usr-${Date.now()}`,
        role: 'user',
        content: question,
        timestamp: Date.now(),
        topicTitle: activeTopic.title,
        level,
      };

      setMessages(prev => [...prev, userMsg]);

      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        const history = messages.map(m => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        }));

        const answer = await askAITutor(
          {
            course: course.title,
            level,
            topic: activeTopic.title,
            topicDescription: activeTopic.description,
            question,
            history,
          },
          abortControllerRef.current.signal
        );

        const aiMsg: ChatMessage = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: answer,
          timestamp: Date.now(),
          topicTitle: activeTopic.title,
          level,
        };

        setMessages(prev => [...prev, aiMsg]);
      } catch (error: any) {
        if (error.name === 'AbortError') return;
        console.error('Tutor chat request failed:', error);
        setErrorMessage(
          error.message || 'AI Tutor is temporarily unavailable. Please try again.'
        );
      } finally {
        setIsLoading(false);
      }
    },
    [activeTopic, course.title, level, messages, isLoading]
  );

  const handleOpenChatWithPrompt = (prompt: string) => {
    setActiveTab('chat');
    setTimeout(() => {
      handleSendMessage(prompt);
    }, 100);
  };

  const handleOpenChatWithVoice = () => {
    setActiveTab('chat');
  };

  const handleRetryLast = () => {
    if (lastPromptRef.current) {
      handleSendMessage(lastPromptRef.current);
    }
  };

  return (
    <div id="tutor-page-root" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Context Navigation Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {course.shortName}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900/50">
              Level: {level}
            </span>
          </div>

          <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 hidden sm:block" />

          {/* Topic selector trigger */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Topic:</span>
            <button
              type="button"
              id="switch-topic-dropdown-btn"
              onClick={() => setShowTopicDrawer(!showTopicDrawer)}
              className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1.5 transition-colors"
            >
              <span>#{activeTopic.number}. {activeTopic.title}</span>
              <ListOrdered className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Action Controls & Tab Switcher */}
        <div className="flex items-center gap-2 self-end sm:self-center">
          {/* Tab buttons */}
          <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700">
            <button
              onClick={() => setActiveTab('lesson')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'lesson'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Lesson</span>
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'chat'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>AI Chat</span>
            </button>
          </div>

          <button
            type="button"
            id="mark-completed-tutor-btn"
            onClick={() => onToggleComplete(activeTopic.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors border ${
              isCompleted
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 ${isCompleted ? 'text-emerald-600' : 'text-slate-400'}`} />
            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
          </button>

          <button
            type="button"
            id="practice-this-topic-btn"
            onClick={() => onPracticeTopic(activeTopic)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Practice</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Sidebar Curriculum + Active View (Lesson or Chat) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Topic Sidebar */}
        <div className={`lg:col-span-4 ${showTopicDrawer ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 sm:p-5 max-h-[750px] flex flex-col">
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Curriculum Topics</span>
              </h3>
              <span className="text-xs text-slate-400 font-mono font-medium">
                {completedTopicIds.filter(id => allTopics.some(t => t.id === id)).length}/{allTopics.length}
              </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {allTopics.map((topic) => {
                const isCurrent = topic.id === activeTopic.id;
                const isDone = completedTopicIds.includes(topic.id);
                return (
                  <button
                    key={topic.id}
                    id={`sidebar-topic-btn-${topic.id}`}
                    onClick={() => {
                      onSelectTopic(topic.id);
                      setShowTopicDrawer(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-center justify-between gap-2 ${
                      isCurrent
                        ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-950 dark:text-indigo-200 font-bold border border-indigo-200 dark:border-indigo-900 shadow-2xs'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-slate-400 text-[11px] shrink-0">
                        #{topic.number}
                      </span>
                      <span className="truncate">{topic.title}</span>
                    </div>
                    {isDone && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Main Column: Structured Lesson or Chat */}
        <div className={`lg:col-span-8 ${showTopicDrawer ? 'hidden lg:block' : 'block'}`}>
          {activeTab === 'lesson' ? (
            <TopicLessonView
              course={course}
              topic={activeTopic}
              level={level}
              onOpenChatWithPrompt={handleOpenChatWithPrompt}
              onOpenChatWithVoice={handleOpenChatWithVoice}
              onPracticeTopic={() => onPracticeTopic(activeTopic)}
              onNextTopic={nextTopic ? () => onSelectTopic(nextTopic.id) : undefined}
            />
          ) : (
            <TutorChat
              courseTitle={course.title}
              level={level}
              topicTitle={activeTopic.title}
              topicDescription={activeTopic.description}
              messages={messages}
              isLoading={isLoading}
              errorMessage={errorMessage}
              onSendMessage={handleSendMessage}
              onClearHistory={() => setMessages([])}
              onRetryLast={handleRetryLast}
            />
          )}

          {/* Topic Navigation Footer */}
          <div className="flex items-center justify-between mt-6 text-xs font-semibold">
            {prevTopic ? (
              <button
                type="button"
                id="prev-topic-nav-btn"
                onClick={() => onSelectTopic(prevTopic.id)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev: #{prevTopic.number} {prevTopic.title}</span>
              </button>
            ) : (
              <div />
            )}

            {nextTopic && (
              <button
                type="button"
                id="next-topic-nav-btn"
                onClick={() => onSelectTopic(nextTopic.id)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <span>Next: #{nextTopic.number} {nextTopic.title}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
