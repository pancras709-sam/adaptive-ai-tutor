import { Course, CourseId, Topic } from '../types';
import { javaCourse } from './java';
import { pythonCourse } from './python';

export const ALL_COURSES: Course[] = [javaCourse, pythonCourse];

export function getCourseById(courseId: CourseId | string | null): Course | undefined {
  if (!courseId) return undefined;
  return ALL_COURSES.find(c => c.id === courseId);
}

export function getAllTopics(course: Course): Topic[] {
  return course.modules.flatMap(m => m.topics);
}

export function getTopicById(course: Course, topicId: string): Topic | undefined {
  return getAllTopics(course).find(t => t.id === topicId);
}

export function getNextTopic(course: Course, currentTopicId: string): Topic | undefined {
  const topics = getAllTopics(course);
  const currentIndex = topics.findIndex(t => t.id === currentTopicId);
  if (currentIndex >= 0 && currentIndex < topics.length - 1) {
    return topics[currentIndex + 1];
  }
  return undefined;
}

export function getPreviousTopic(course: Course, currentTopicId: string): Topic | undefined {
  const topics = getAllTopics(course);
  const currentIndex = topics.findIndex(t => t.id === currentTopicId);
  if (currentIndex > 0) {
    return topics[currentIndex - 1];
  }
  return undefined;
}
