import React, { useState } from 'react';
import { PageView, Topic, SkillLevel, CourseId, AssessmentResultData } from './types';
import { useProgress } from './hooks/useProgress';
import { getCourseById, ALL_COURSES } from './data/courses';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { LevelSelectPage } from './pages/LevelSelectPage';
import { CourseSelectPage } from './pages/CourseSelectPage';
import { Assessment } from './components/Assessment';
import { AssessmentResult } from './components/AssessmentResult';
import { DashboardPage } from './pages/DashboardPage';
import { TutorPage } from './pages/TutorPage';
import { PracticePage } from './pages/PracticePage';
import { ProgressPage } from './pages/ProgressPage';
import { VoiceSettingsModal } from './components/voice/VoiceSettingsModal';
import { VoicePlayerBanner } from './components/voice/VoicePlayerBanner';
import { X, Sparkles, Layers, BrainCircuit } from 'lucide-react';

export default function App() {
  const {
    progress,
    activeCourse,
    completedCount,
    totalTopicsCount,
    progressPercentage,
    selectCourse,
    selectLevel,
    saveAssessmentResult,
    setCurrentTopic,
    toggleTopicCompleted,
    saveQuizScore,
    resetAllProgress,
  } = useProgress();

  const [currentPage, setCurrentPage] = useState<PageView>(() => {
    // If returning user already has a selected course and level, start on dashboard
    if (progress.selectedCourse && progress.selectedLevel) {
      return 'dashboard';
    }
    return 'landing';
  });

  const [levelModalOpen, setLevelModalOpen] = useState(false);
  const [courseModalOpen, setCourseModalOpen] = useState(false);

  // Synchronize active course fallback
  const resolvedCourse = activeCourse || getCourseById('java-dsa')!;
  const resolvedLevel: SkillLevel = progress.selectedLevel || 'Beginner';

  // Navigation handlers
  const handleStartLearning = () => {
    if (progress.selectedCourse && progress.selectedLevel) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('course-select');
    }
  };

  const handleSelectCourseQuick = (courseId: CourseId) => {
    selectCourse(courseId);
    if (!progress.selectedLevel) {
      setCurrentPage('assessment');
    } else {
      setCurrentPage('dashboard');
    }
  };

  const handleTakeAssessment = (courseId: CourseId) => {
    selectCourse(courseId);
    setCurrentPage('assessment');
  };

  const handleSkipToDashboard = (courseId: CourseId) => {
    selectCourse(courseId);
    setCurrentPage('dashboard');
  };

  const handleAssessmentComplete = (result: AssessmentResultData) => {
    saveAssessmentResult(result);
    setCurrentPage('assessment-result');
  };

  const handleStartPersonalizedLearning = () => {
    setCurrentPage('dashboard');
  };

  const handleRetakeAssessment = () => {
    setCurrentPage('assessment');
  };

  const handleSelectTopicForLearn = (topic: Topic) => {
    setCurrentTopic(topic.id);
    setCurrentPage('tutor');
  };

  const handleSelectTopicForPractice = (topic: Topic) => {
    setCurrentTopic(topic.id);
    setCurrentPage('practice');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => {
          if ((page === 'dashboard' || page === 'tutor' || page === 'practice') && (!progress.selectedCourse || !progress.selectedLevel)) {
            if (!progress.selectedCourse) {
              setCurrentPage('course-select');
              return;
            }
            if (!progress.selectedLevel) {
              setCurrentPage('assessment');
              return;
            }
          }
          setCurrentPage(page);
        }}
        selectedCourseId={progress.selectedCourse}
        selectedLevel={progress.selectedLevel}
        onOpenLevelModal={() => setLevelModalOpen(true)}
        onOpenCourseModal={() => setCourseModalOpen(true)}
      />

      {/* Main Content Pages */}
      <main className="flex-1">
        {currentPage === 'landing' && (
          <LandingPage
            onStartLearning={handleStartLearning}
            onSelectCourseQuick={handleSelectCourseQuick}
          />
        )}

        {currentPage === 'course-select' && (
          <CourseSelectPage
            initialCourseId={progress.selectedCourse}
            selectedLevel={progress.selectedLevel}
            assessmentScore={progress.assessmentScore}
            onTakeAssessment={handleTakeAssessment}
            onSkipToDashboard={handleSkipToDashboard}
            onBack={() => setCurrentPage('landing')}
          />
        )}

        {currentPage === 'assessment' && (
          <Assessment
            courseId={progress.selectedCourse || 'java-dsa'}
            courseTitle={resolvedCourse.title}
            onComplete={handleAssessmentComplete}
            onCancel={() => setCurrentPage('course-select')}
          />
        )}

        {currentPage === 'assessment-result' && progress.assessmentResult && (
          <AssessmentResult
            result={progress.assessmentResult}
            courseTitle={resolvedCourse.title}
            onStartLearning={handleStartPersonalizedLearning}
            onRetake={handleRetakeAssessment}
            onChangeLevelManually={(lvl) => selectLevel(lvl)}
          />
        )}

        {currentPage === 'level-select' && (
          <LevelSelectPage
            initialLevel={progress.selectedLevel}
            onConfirmLevel={(lvl) => {
              selectLevel(lvl);
              setCurrentPage('dashboard');
            }}
            onBack={() => setCurrentPage('dashboard')}
          />
        )}

        {currentPage === 'dashboard' && (
          <DashboardPage
            course={resolvedCourse}
            level={resolvedLevel}
            assessmentResult={progress.assessmentResult}
            completedTopicIds={progress.completedTopicIds}
            currentTopicId={progress.currentTopicId}
            quizScores={progress.quizScores}
            onToggleComplete={toggleTopicCompleted}
            onSelectTopicForLearn={handleSelectTopicForLearn}
            onSelectTopicForPractice={handleSelectTopicForPractice}
            onRetakeAssessment={handleRetakeAssessment}
            onChangeCourse={() => setCourseModalOpen(true)}
            onChangeLevel={() => setLevelModalOpen(true)}
          />
        )}

        {currentPage === 'tutor' && (
          <TutorPage
            course={resolvedCourse}
            level={resolvedLevel}
            currentTopicId={progress.currentTopicId}
            completedTopicIds={progress.completedTopicIds}
            onSelectTopic={setCurrentTopic}
            onPracticeTopic={handleSelectTopicForPractice}
            onToggleComplete={toggleTopicCompleted}
          />
        )}

        {currentPage === 'practice' && (
          <PracticePage
            course={resolvedCourse}
            level={resolvedLevel}
            currentTopicId={progress.currentTopicId}
            savedQuizResult={progress.currentTopicId ? progress.quizScores[progress.currentTopicId] : undefined}
            onSaveQuizScore={saveQuizScore}
            onSelectTopic={setCurrentTopic}
            onGoToTutor={handleSelectTopicForLearn}
          />
        )}

        {currentPage === 'progress' && (
          <ProgressPage
            course={resolvedCourse}
            level={resolvedLevel}
            completedTopicIds={progress.completedTopicIds}
            currentTopicId={progress.currentTopicId}
            quizScores={progress.quizScores}
            onToggleComplete={toggleTopicCompleted}
            onGoToTopic={handleSelectTopicForLearn}
            onPracticeTopic={handleSelectTopicForPractice}
            onChangeCourse={() => setCourseModalOpen(true)}
            onChangeLevel={() => setLevelModalOpen(true)}
            onResetProgress={resetAllProgress}
          />
        )}
      </main>

      {/* Switch Level Modal */}
      {levelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setLevelModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Adjust Skill Level
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Change Learning Level</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Your AI Tutor will instantly adapt its vocabulary, analogies, depth, and quiz questions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              {(['Beginner', 'Intermediate', 'Advanced'] as SkillLevel[]).map((lvl) => (
                <div
                  key={lvl}
                  onClick={() => {
                    selectLevel(lvl);
                    setLevelModalOpen(false);
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    progress.selectedLevel === lvl
                      ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                  }`}
                >
                  <span className="text-sm font-bold text-slate-900 dark:text-white block mb-1">{lvl}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block">
                    {lvl === 'Beginner'
                      ? 'Simple language & analogies'
                      : lvl === 'Intermediate'
                      ? 'Practical code & patterns'
                      : 'Deep internals & complexity'}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setLevelModalOpen(false);
                  setCurrentPage('assessment');
                }}
                className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
              >
                <BrainCircuit className="w-3.5 h-3.5" /> Take diagnostic test instead
              </button>

              <button
                type="button"
                onClick={() => setLevelModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Switch Course Modal */}
      {courseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setCourseModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-2">
                <Layers className="w-3.5 h-3.5" /> Switch Curriculum
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Select Active Course</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Switch between Java + DSA and Python without losing your progress in either curriculum.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {ALL_COURSES.map((c) => (
                <div
                  key={c.id}
                  onClick={() => {
                    selectCourse(c.id);
                    setCourseModalOpen(false);
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    progress.selectedCourse === c.id
                      ? 'border-indigo-600 bg-indigo-50/70 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                  }`}
                >
                  <span className="text-sm font-bold text-slate-900 dark:text-white block mb-1">{c.title}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mb-2">{c.description}</span>
                  <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 block">
                    {c.modules.reduce((acc, m) => acc + m.topics.length, 0)} Topics
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setCourseModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Voice Tutor Global Components */}
      <VoiceSettingsModal currentLevel={resolvedLevel} />
      <VoicePlayerBanner />
    </div>
  );
}
