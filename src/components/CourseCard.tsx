import { Course } from '../types';
import { getAllTopics } from '../data/courses';
import { Coffee, Code2, BookOpen, Layers, CheckCircle2 } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  isSelected: boolean;
  onSelect: (courseId: Course['id']) => void;
  completedCount?: number;
}

export function CourseCard({
  course,
  isSelected,
  onSelect,
  completedCount = 0,
}: CourseCardProps) {
  const topics = getAllTopics(course);
  const totalTopics = topics.length;
  const progressPercent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  const getIcon = () => {
    if (course.id === 'java-dsa') {
      return <Coffee className="w-6 h-6 text-orange-400" />;
    }
    return <Code2 className="w-6 h-6 text-orange-400" />;
  };

  return (
    <div
      id={`course-card-${course.id}`}
      onClick={() => onSelect(course.id)}
      className={`relative flex flex-col p-6 rounded-2xl border transition-all duration-200 cursor-pointer shadow-md ${
        isSelected
          ? 'border-orange-500 ring-2 ring-orange-500/30 bg-zinc-900 shadow-orange-500/10'
          : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/80 hover:bg-zinc-900'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-xl bg-black border border-zinc-800">
          {getIcon()}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
            {course.difficulty}
          </span>
          {isSelected && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-orange-500 text-black flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Active
            </span>
          )}
        </div>
      </div>

      <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
      <p className="text-sm text-zinc-400 mb-6 leading-relaxed flex-1">
        {course.description}
      </p>

      {/* Modules summary */}
      <div className="grid grid-cols-2 gap-2 mb-4 p-3 rounded-xl bg-black/60 border border-zinc-800 text-xs">
        <div className="flex items-center gap-2 text-zinc-300">
          <Layers className="w-4 h-4 text-orange-400" />
          <span>{course.modules.length} Modules</span>
        </div>
        <div className="flex items-center gap-2 text-zinc-300">
          <BookOpen className="w-4 h-4 text-orange-400" />
          <span>{totalTopics} Core Topics</span>
        </div>
      </div>

      {/* Progress if started */}
      {completedCount > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
            <span>Progress ({completedCount}/{totalTopics})</span>
            <span className="font-bold text-orange-400">{progressPercent}%</span>
          </div>
          <div className="w-full bg-zinc-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-orange-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      <button
        type="button"
        id={`select-course-btn-${course.id}`}
        className={`w-full py-2.5 px-4 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 ${
          isSelected
            ? 'bg-orange-500 text-black hover:bg-orange-400'
            : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700 hover:text-white'
        }`}
      >
        {isSelected ? 'Course Selected' : 'Choose ' + course.title}
      </button>
    </div>
  );
}

