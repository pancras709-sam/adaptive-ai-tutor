import { QuizQuestion, SkillLevel } from '../types';

export interface AskTutorParams {
  course: string;
  level: SkillLevel;
  topic: string;
  topicDescription?: string;
  question: string;
  history?: { role: 'user' | 'assistant'; content: string }[];
}

export interface GeneratePracticeParams {
  course: string;
  level: SkillLevel;
  topic: string;
  topicDescription?: string;
}

export class AIServiceError extends Error {
  constructor(message: string, public readonly isNetworkError: boolean = false) {
    super(message);
    this.name = 'AIServiceError';
  }
}

/**
 * Ask the AI Tutor a question regarding the current topic and skill level.
 */
export async function askAITutor(
  params: AskTutorParams,
  signal?: AbortSignal
): Promise<string> {
  const { course, level, topic, topicDescription, question, history } = params;

  if (!question || !question.trim()) {
    throw new AIServiceError('Question cannot be empty.');
  }

  try {
    const response = await fetch('/api/tutor/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        course,
        level,
        topic,
        topicDescription: topicDescription || '',
        question: question.trim(),
        history: history ? history.slice(-4) : [],
      }),
      signal,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new AIServiceError(
        errorData.error || 'AI Tutor is temporarily unavailable. Please try again.'
      );
    }

    const data = await response.json();
    if (!data.answer) {
      throw new AIServiceError('Received an empty response from AI Tutor.');
    }

    return data.answer;
  } catch (error: any) {
    if (error.name === 'AbortError') {
      throw error;
    }
    if (error instanceof AIServiceError) {
      throw error;
    }
    console.error('AIService askAITutor failed:', error);
    throw new AIServiceError('AI Tutor is temporarily unavailable. Please try again.', true);
  }
}

/**
 * Generate 3–5 tailored practice questions for the active topic and level.
 */
export async function generateTopicPractice(
  params: GeneratePracticeParams,
  signal?: AbortSignal
): Promise<QuizQuestion[]> {
  const { course, level, topic, topicDescription } = params;

  try {
    const response = await fetch('/api/practice/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        course,
        level,
        topic,
        topicDescription: topicDescription || '',
      }),
      signal,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new AIServiceError(
        errorData.error || 'Unable to generate practice questions right now.'
      );
    }

    const data = await response.json();
    if (!data.questions || !Array.isArray(data.questions) || data.questions.length === 0) {
      throw new AIServiceError('Could not load practice questions for this topic.');
    }

    return data.questions;
  } catch (error: any) {
    if (error.name === 'AbortError') {
      throw error;
    }
    if (error instanceof AIServiceError) {
      throw error;
    }
    console.error('AIService generateTopicPractice failed:', error);
    throw new AIServiceError('Unable to load practice questions. Please try again.', true);
  }
}
