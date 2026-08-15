import { Topic, TopicQuizResult } from '../types';
import { CheckCircle2, Circle, MessageSquare, Award, ArrowRight } from 'lucide-react';

interface TopicCardProps {
  topic: Topic;
  isCompleted: boolean;
  isCurrent: boolean;
  quizResult?: TopicQuizResult;
  onToggleComplete: (topicId: string) => void;
  onLearnTopic: (topic: Topic) => void;
  onPracticeTopic: (topic: Topic) => void;
}

export function TopicCard({
  topic,
  isCompleted,
  isCurrent,
  quizResult,
  onToggleComplete,
  onLearnTopic,
  onPracticeTopic,
}: TopicCardProps) {
  return (
    <div
      id={`topic-item-${topic.id}`}
      className={`group p-4 sm:p-5 rounded-2xl border transition-all duration-200 bg-zinc-900 ${
        isCurrent
          ? 'border-orange-500 ring-2 ring-orange-500/20 shadow-lg shadow-orange-500/10'
          : isCompleted
          ? 'border-emerald-900/60 bg-zinc-900/90'
          : 'border-zinc-800 hover:border-zinc-700'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <button
            type="button"
            id={`toggle-complete-${topic.id}`}
            onClick={() => onToggleComplete(topic.id)}
            className="mt-0.5 text-zinc-500 hover:text-emerald-400 transition-colors focus:outline-hidden"
            title={isCompleted ? 'Mark as incomplete' : 'Mark as completed'}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-950" />
            ) : (
              <Circle className="w-5 h-5 text-zinc-600 group-hover:text-zinc-400" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center flex-wrap gap-2 mb-1">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-black text-orange-400 border border-zinc-800 font-mono">
                #{topic.number}
              </span>
              <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300">
                {topic.module}
              </span>
              {isCurrent && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-orange-500/20 text-orange-300 border border-orange-500/40">
                  Current Topic
                </span>
              )}
              {isCompleted && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
                  Completed
                </span>
              )}
              {quizResult && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-amber-950/70 text-amber-300 border border-amber-800 flex items-center gap-1">
                  <Award className="w-3 h-3 text-amber-400" /> Quiz: {quizResult.percentage}%
                </span>
              )}
            </div>

            <h4 className="text-base font-bold text-white mb-1 leading-snug group-hover:text-orange-300 transition-colors">
              {topic.title}
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-3">
              {topic.description}
            </p>

            {topic.keyTerms && topic.keyTerms.length > 0 && (
              <div className="flex items-center flex-wrap gap-1.5 mb-3">
                {topic.keyTerms.map((term, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-black text-zinc-400 border border-zinc-800"
                  >
                    {term}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 self-end sm:self-center mt-2 sm:mt-0">
          <button
            type="button"
            id={`learn-btn-${topic.id}`}
            onClick={() => onLearnTopic(topic)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 transition-colors border border-orange-500/30"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Learn</span>
          </button>

          <button
            type="button"
            id={`practice-btn-${topic.id}`}
            onClick={() => onPracticeTopic(topic)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl bg-orange-500 text-black hover:bg-orange-400 transition-colors shadow-sm"
          >
            <span>Practice</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

