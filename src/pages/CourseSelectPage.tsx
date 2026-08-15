import React, { useState } from 'react';
import { CourseId, SkillLevel } from '../types';
import { ALL_COURSES } from '../data/courses';
import { CourseCard } from '../components/CourseCard';
import { ArrowRight, ArrowLeft, BrainCircuit, BookOpen } from 'lucide-react';

interface CourseSelectPageProps {
  initialCourseId: CourseId | null;
  selectedLevel: SkillLevel | null;
  assessmentScore: number | null;
  onTakeAssessment: (courseId: CourseId) => void;
  onSkipToDashboard: (courseId: CourseId) => void;
  onBack: () => void;
}

export const CourseSelectPage: React.FC<CourseSelectPageProps> = ({
  initialCourseId,
  selectedLevel,
  assessmentScore,
  onTakeAssessment,
  onSkipToDashboard,
  onBack,
}) => {
  const [selected, setSelected] = useState<CourseId>(initialCourseId || 'java-dsa');

  return (
    <div id="course-select-page" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back button */}
      <button
        type="button"
        id="course-select-back-btn"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs font-semibold mb-3 border border-orange-500/30">
          <BookOpen className="w-3.5 h-3.5" /> Step 1: Select Your Course
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
          What Would You Like to Learn?
        </h2>
        <p className="text-sm sm:text-base text-zinc-400">
          Choose a curriculum below. Next, we will run a quick diagnostic assessment to detect your knowledge level.
        </p>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {ALL_COURSES.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            isSelected={selected === course.id}
            onSelect={(id) => setSelected(id)}
          />
        ))}
      </div>

      {/* Action CTA Buttons */}
      <div className="flex flex-col items-center justify-center gap-3">
        <button
          type="button"
          id="take-assessment-btn"
          onClick={() => onTakeAssessment(selected)}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-400 text-black font-bold text-base shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <BrainCircuit className="w-5 h-5 text-black" />
          <span>Take Skill Assessment</span>
          <ArrowRight className="w-4 h-4 text-black" />
        </button>

        {selectedLevel && (
          <button
            type="button"
            onClick={() => onSkipToDashboard(selected)}
            className="text-xs text-zinc-400 hover:text-orange-400 font-medium py-1 transition-colors"
          >
            Already assessed as <strong className="text-white">{selectedLevel}</strong> (Score: {assessmentScore || 0}%). Skip straight to Dashboard →
          </button>
        )}

        <span className="text-xs text-zinc-500 text-center max-w-md">
          Takes only 2–3 minutes. We test key concepts to calibrate lesson depth and difficulty to your exact level.
        </span>
      </div>
    </div>
  );
};

