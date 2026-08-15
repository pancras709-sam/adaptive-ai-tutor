import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { ChatMessage, SkillLevel } from '../types';
import { CodeBlock } from './CodeBlock';
import { useVoice } from '../context/VoiceContext';
import { VoiceInputButton } from './voice/VoiceInputButton';
import { VoiceListenButton } from './voice/VoiceListenButton';
import { VoiceVisualizer } from './voice/VoiceVisualizer';
import {
  Send,
  Loader2,
  Bot,
  User,
  Sparkles,
  HelpCircle,
  RefreshCw,
  AlertCircle,
  Lightbulb,
  Sliders,
  Mic,
} from 'lucide-react';

interface TutorChatProps {
  courseTitle: string;
  level: SkillLevel;
  topicTitle: string;
  topicDescription: string;
  messages: ChatMessage[];
  isLoading: boolean;
  errorMessage: string | null;
  onSendMessage: (question: string) => void;
  onClearHistory?: () => void;
  onRetryLast?: () => void;
}

export function TutorChat({
  courseTitle,
  level,
  topicTitle,
  messages,
  isLoading,
  errorMessage,
  onSendMessage,
  onClearHistory,
  onRetryLast,
}: TutorChatProps) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    openVoiceSettings,
    activeTrack,
    speakingStatus,
    recognitionStatus,
  } = useVoice();

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, errorMessage]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    onSendMessage(inputValue.trim());
    setInputValue('');
  };

  const handleVoiceTranscript = (text: string) => {
    if (!text.trim()) return;
    setInputValue((prev) => {
      if (!prev.trim()) return text;
      return `${prev} ${text}`;
    });
    // Focus back on input so user can edit or hit enter immediately
    inputRef.current?.focus();
  };

  const handleQuickPrompt = (prompt: string) => {
    if (isLoading) return;
    onSendMessage(prompt);
  };

  const quickPrompts = [
    `💡 Spark my intuition: Explain ${topicTitle} with a fun real-world mental model`,
    `🚀 Real-World Mission: How do top engineering teams use ${topicTitle}?`,
    `🎮 Mini-Challenge: Give me an interactive code puzzle on ${topicTitle}`,
    `🐞 Debug Detective: Show a common bug in ${topicTitle} and let me spot the fix`,
    `🧠 Socratic Check: Ask me a thought-provoking question to test my understanding`,
  ];

  return (
    <div className="flex flex-col h-[650px] max-h-[80vh] bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
      {/* Tutor Header */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50/90 border-b border-slate-200/80">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-xs">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900">AI Voice & Text Tutor</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                Online
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                <Sparkles className="w-3 h-3 text-amber-600" />
                Engaging Mindset
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Interactive & Socratic learning for <span className="font-semibold text-slate-700">{level}</span> level
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Voice Settings Button */}
          <button
            type="button"
            id="chat-voice-settings-btn"
            onClick={openVoiceSettings}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors"
            title="Voice & Audio Settings"
          >
            <Sliders className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">Voice Settings</span>
          </button>

          {onClearHistory && messages.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              id="clear-chat-history-btn"
              className="text-xs text-slate-400 hover:text-slate-600 font-medium px-2 py-1 rounded-lg hover:bg-slate-200/60 transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/40">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 max-w-md mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 mb-3 shadow-xs">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Ready to learn {topicTitle}?
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
              Ask anything by typing or using the <strong>microphone</strong>. Explanations will be spoken and tailored for your <strong className="text-slate-700">{level}</strong> level.
            </p>

            <div className="w-full space-y-2 text-left">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                Suggested questions:
              </span>
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleQuickPrompt(prompt)}
                  className="w-full text-left p-2.5 text-xs font-medium rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/30 transition-colors flex items-center justify-between group shadow-2xs"
                >
                  <span className="truncate pr-2">{prompt}</span>
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.role === 'user';
            const isBeingSpoken = Boolean(
              !isUser &&
              activeTrack?.id === msg.id &&
              (speakingStatus === 'speaking' || speakingStatus === 'paused')
            );

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs shrink-0 ${
                    isUser
                      ? 'bg-slate-900 text-white'
                      : isBeingSpoken
                      ? 'bg-indigo-600 text-white ring-2 ring-indigo-400 shadow-md animate-pulse'
                      : 'bg-gradient-to-tr from-sky-500 to-indigo-600 text-white shadow-xs'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div
                  className={`max-w-[88%] sm:max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed transition-all duration-200 ${
                    isUser
                      ? 'bg-slate-900 text-white rounded-tr-xs shadow-xs'
                      : isBeingSpoken
                      ? 'bg-indigo-50/70 text-slate-900 border-2 border-indigo-500/80 rounded-tl-xs shadow-md ring-4 ring-indigo-500/10'
                      : 'bg-white text-slate-800 border border-slate-200/90 rounded-tl-xs shadow-xs'
                  }`}
                >
                  {isUser ? (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  ) : (
                    <div>
                      {/* Spoken highlight header indicator */}
                      {isBeingSpoken && (
                        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-indigo-200/60 text-xs font-semibold text-indigo-700">
                          <VoiceVisualizer mode="speaking" size="sm" />
                          <span>AI Tutor is speaking aloud...</span>
                        </div>
                      )}

                      <div className="prose-sm max-w-none text-slate-800">
                        <ReactMarkdown
                          components={{
                            h3: ({ children }) => (
                              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 mt-4 mb-1.5 first:mt-0">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                <span>{children}</span>
                              </div>
                            ),
                            p: ({ children }) => <p className="mb-2 text-slate-700 leading-relaxed">{children}</p>,
                            ul: ({ children }) => <ul className="list-disc pl-5 mb-2 space-y-1 text-slate-700">{children}</ul>,
                            ol: ({ children }) => <ol className="list-decimal pl-5 mb-2 space-y-1 text-slate-700">{children}</ol>,
                            li: ({ children }) => <li className="text-slate-700">{children}</li>,
                            code: ({ className, children }) => {
                              const match = /language-(\w+)/.exec(className || '');
                              const isInline = !match && !String(children).includes('\n');
                              if (isInline) {
                                return (
                                  <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-xs font-semibold">
                                    {children}
                                  </code>
                                );
                              }
                              return (
                                <CodeBlock
                                  code={String(children).replace(/\n$/, '')}
                                  language={match ? match[1] : courseTitle.toLowerCase().includes('python') ? 'python' : 'java'}
                                />
                              );
                            },
                          }}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      </div>

                      {/* Listen Aloud Button on AI response */}
                      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                        <VoiceListenButton
                          text={msg.content}
                          title={`${topicTitle} Explanation`}
                          trackId={msg.id}
                          level={level}
                          label="Listen"
                          variant="compact"
                        />
                        <span className="text-[10px] text-slate-400 font-mono">
                          {level} calibrated
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-xs">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-slate-200/90 rounded-2xl rounded-tl-xs p-3.5 shadow-xs flex items-center gap-2.5 text-xs font-medium text-slate-600">
              <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
              <span>AI Tutor is thinking...</span>
            </div>
          </div>
        )}

        {/* Error Alert with Retry */}
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            {onRetryLast && (
              <button
                type="button"
                onClick={onRetryLast}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-semibold hover:bg-rose-700 transition-colors shrink-0"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Retry</span>
              </button>
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Bar if conversation is active */}
      {messages.length > 0 && !isLoading && (
        <div className="px-4 py-2 bg-slate-50/80 border-t border-slate-200/60 overflow-x-auto flex items-center gap-2 text-xs no-scrollbar">
          <span className="text-slate-400 font-semibold flex items-center gap-1 shrink-0">
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Prompts:
          </span>
          <button
            type="button"
            onClick={() => handleQuickPrompt(`Can you explain the previous concept with an everyday analogy?`)}
            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 shrink-0 whitespace-nowrap"
          >
            Use an analogy
          </button>
          <button
            type="button"
            onClick={() => handleQuickPrompt(`Give me a small coding challenge for ${topicTitle}`)}
            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 shrink-0 whitespace-nowrap"
          >
            Coding challenge
          </button>
          <button
            type="button"
            onClick={() => handleQuickPrompt(`What is the time and space complexity of ${topicTitle}?`)}
            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 shrink-0 whitespace-nowrap"
          >
            Complexity
          </button>
        </div>
      )}

      {/* Input Bar with Voice Input (Microphone) */}
      <form
        onSubmit={handleSubmit}
        className="p-3 sm:p-4 bg-white border-t border-slate-200/80 flex items-center gap-2"
      >
        {/* Voice Input Microphone Button */}
        <VoiceInputButton
          onTranscriptChange={handleVoiceTranscript}
          disabled={isLoading}
        />

        {/* Text Input */}
        <input
          ref={inputRef}
          type="text"
          id="tutor-question-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={
            recognitionStatus === 'listening'
              ? 'Listening... Speak your question'
              : `Type or speak a question about ${topicTitle}...`
          }
          disabled={isLoading}
          className="flex-1 px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-900 placeholder:text-slate-400 disabled:opacity-60 transition-all"
        />

        {/* Send Button */}
        <button
          type="submit"
          id="tutor-send-btn"
          disabled={!inputValue.trim() || isLoading}
          className="p-2.5 sm:px-4 sm:py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 shrink-0 shadow-xs"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <span className="hidden sm:inline">Send</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

