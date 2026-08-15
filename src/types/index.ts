export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CourseId = 'java-dsa' | 'python';

export interface TopicQuickCheck {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Topic {
  id: string;
  number: number;
  title: string;
  category?: string;
  module: string;
  description: string;
  keyTerms?: string[];
  sampleQuestions?: string[];
  visualizerType?: 'array' | 'search' | 'sort' | 'stack' | 'queue' | 'linked-list' | 'tree' | 'recursion' | 'complexity';
  realWorldExample?: string;
  codeSnippet?: string;
  stepByStep?: string[];
  quickCheck?: TopicQuickCheck;
}

export interface Module {
  id: string;
  name: string;
  topics: Topic[];
}

export interface Course {
  id: CourseId;
  title: string;
  shortName: string;
  description: string;
  difficulty: string;
  iconName: string;
  modules: Module[];
}

export type QuestionType = 'mcq' | 'true_false' | 'short_answer' | 'coding';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[]; // for MCQ or true/false
  correctAnswer: string;
  explanation: string;
  // Coding question specific fields
  exampleInput?: string;
  exampleOutput?: string;
  hint?: string;
  solutionCode?: string;
}

export interface AssessmentQuestion {
  id: string;
  topicCategory: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  difficulty: 'basic' | 'intermediate' | 'advanced';
}

export interface AssessmentResultData {
  total: number;
  correct: number;
  percentage: number;
  detectedLevel: SkillLevel;
  breakdownByCategory: Record<string, { total: number; correct: number }>;
  timestamp: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  topicTitle?: string;
  level?: SkillLevel;
}

export interface TopicQuizResult {
  score: number;
  total: number;
  percentage: number;
  timestamp: number;
}

export interface UserProgress {
  selectedCourse: CourseId | null;
  selectedLevel: SkillLevel | null;
  assessmentScore: number | null;
  assessmentResult: AssessmentResultData | null;
  completedTopicIds: string[];
  currentTopicId: string | null;
  quizScores: Record<string, TopicQuizResult>; // topicId -> TopicQuizResult
  lastActiveTimestamp: number;
}

export type PageView =
  | 'landing'
  | 'course-select'
  | 'assessment'
  | 'assessment-result'
  | 'level-select'
  | 'dashboard'
  | 'tutor'
  | 'practice'
  | 'progress';
