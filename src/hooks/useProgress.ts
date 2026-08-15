import { useState, useEffect, useCallback } from 'react';
import { CourseId, SkillLevel, UserProgress, TopicQuizResult } from '../types';
import { ALL_COURSES, getCourseById, getAllTopics } from '../data/courses';

const STORAGE_KEY = 'ai_tutor_user_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  selectedCourse: null,
  selectedLevel: null,
  assessmentScore: null,
  assessmentResult: null,
  completedTopicIds: [],
  currentTopicId: null,
  quizScores: {},
  lastActiveTimestamp: Date.now(),
};

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          ...DEFAULT_PROGRESS,
          ...parsed,
        };
      }
    } catch (e) {
      console.warn('Failed to load progress from localStorage:', e);
    }
    return DEFAULT_PROGRESS;
  });

  // Save to localStorage whenever progress state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to persist progress to localStorage:', e);
    }
  }, [progress]);

  const selectCourse = useCallback((courseId: CourseId) => {
    const course = getCourseById(courseId);
    const firstTopicId = course ? getAllTopics(course)[0]?.id || null : null;

    setProgress(prev => ({
      ...prev,
      selectedCourse: courseId,
      currentTopicId: prev.selectedCourse === courseId && prev.currentTopicId ? prev.currentTopicId : firstTopicId,
      lastActiveTimestamp: Date.now(),
    }));
  }, []);

  const selectLevel = useCallback((level: SkillLevel) => {
    setProgress(prev => ({
      ...prev,
      selectedLevel: level,
      lastActiveTimestamp: Date.now(),
    }));
  }, []);

  const saveAssessmentResult = useCallback((resultData: any) => {
    setProgress(prev => ({
      ...prev,
      assessmentScore: resultData.percentage,
      assessmentResult: resultData,
      selectedLevel: resultData.detectedLevel,
      lastActiveTimestamp: Date.now(),
    }));
  }, []);

  const setCurrentTopic = useCallback((topicId: string) => {
    setProgress(prev => ({
      ...prev,
      currentTopicId: topicId,
      lastActiveTimestamp: Date.now(),
    }));
  }, []);

  const toggleTopicCompleted = useCallback((topicId: string) => {
    setProgress(prev => {
      const isCompleted = prev.completedTopicIds.includes(topicId);
      const newCompleted = isCompleted
        ? prev.completedTopicIds.filter(id => id !== topicId)
        : [...prev.completedTopicIds, topicId];

      return {
        ...prev,
        completedTopicIds: newCompleted,
        lastActiveTimestamp: Date.now(),
      };
    });
  }, []);

  const markTopicCompleted = useCallback((topicId: string, completed: boolean = true) => {
    setProgress(prev => {
      const exists = prev.completedTopicIds.includes(topicId);
      if (completed && !exists) {
        return {
          ...prev,
          completedTopicIds: [...prev.completedTopicIds, topicId],
          lastActiveTimestamp: Date.now(),
        };
      } else if (!completed && exists) {
        return {
          ...prev,
          completedTopicIds: prev.completedTopicIds.filter(id => id !== topicId),
          lastActiveTimestamp: Date.now(),
        };
      }
      return prev;
    });
  }, []);

  const saveQuizScore = useCallback((topicId: string, score: number, total: number) => {
    setProgress(prev => {
      const percentage = Math.round((score / total) * 100);
      const quizResult: TopicQuizResult = {
        score,
        total,
        percentage,
        timestamp: Date.now(),
      };

      const updatedScores = {
        ...prev.quizScores,
        [topicId]: quizResult,
      };

      // Automatically mark completed if score is >= 75%
      const shouldAutoPass = percentage >= 75 && !prev.completedTopicIds.includes(topicId);
      const newCompleted = shouldAutoPass
        ? [...prev.completedTopicIds, topicId]
        : prev.completedTopicIds;

      return {
        ...prev,
        completedTopicIds: newCompleted,
        quizScores: updatedScores,
        lastActiveTimestamp: Date.now(),
      };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress({
      ...DEFAULT_PROGRESS,
      lastActiveTimestamp: Date.now(),
    });
  }, []);

  // Compute stats for current active course
  const activeCourse = progress.selectedCourse ? getCourseById(progress.selectedCourse) : null;
  const courseTopics = activeCourse ? getAllTopics(activeCourse) : [];
  const totalTopicsCount = courseTopics.length;
  
  const completedInCourse = courseTopics.filter(t => progress.completedTopicIds.includes(t.id));
  const completedCount = completedInCourse.length;
  const progressPercentage = totalTopicsCount > 0 ? Math.round((completedCount / totalTopicsCount) * 100) : 0;

  // Average Quiz Score calculation
  const quizResultsForCourse = courseTopics
    .map(t => progress.quizScores[t.id])
    .filter((r): r is TopicQuizResult => Boolean(r));
  
  const averageQuizScore = quizResultsForCourse.length > 0
    ? Math.round(quizResultsForCourse.reduce((acc, curr) => acc + curr.percentage, 0) / quizResultsForCourse.length)
    : 0;

  return {
    progress,
    activeCourse,
    courseTopics,
    completedCount,
    totalTopicsCount,
    progressPercentage,
    averageQuizScore,
    quizResultsForCourse,
    selectCourse,
    selectLevel,
    saveAssessmentResult,
    setCurrentTopic,
    toggleTopicCompleted,
    markTopicCompleted,
    saveQuizScore,
    resetAllProgress,
  };
}
