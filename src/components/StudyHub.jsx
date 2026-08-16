import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Sparkles, 
  Award, 
  RefreshCw,
  Layers,
  ShieldCheck,
  Building
} from 'lucide-react';
import { QUIZ_QUESTIONS, FUSION_KNOWLEDGE_BASE } from '../data/mockData';

export default function StudyHub() {
  const [activeTab, setActiveTab] = useState('quiz'); // 'quiz' | 'guides'
  
  // Quiz Engine State
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const currentQ = QUIZ_QUESTIONS[currentQIndex];

  const handleSelectOption = (optionIndex) => {
    if (isSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQIndex]: optionIndex
    });
  };

  const handleSubmitQuiz = () => {
    let calcScore = 0;
    QUIZ_QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        calcScore += 1;
      }
    });
    setScore(calcScore);
    setIsSubmitted(true);
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setCurrentQIndex(0);
    setScore(0);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between bg-white p-5 rounded-xl border border-stone-200 shadow-sm gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-orange-600 text-white flex items-center justify-center shadow-inner">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              Oracle Fusion Certification Study & Practice Studio
              <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 font-mono font-normal">
                ERP / HCM Prep
              </span>
            </h1>
            <p className="text-xs text-stone-500">
              Master Oracle Fusion Enterprise Architecture, SLA rules, Security roles, and test your knowledge with interactive practice questions.
            </p>
          </div>
        </div>

        {/* Subtabs */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'quiz' ? 'bg-orange-600 text-white shadow' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Certification Quiz
          </button>
          <button
            onClick={() => setActiveTab('guides')}
            className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'guides' ? 'bg-orange-600 text-white shadow' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Architecture Guides
          </button>
        </div>
      </div>

      {activeTab === 'quiz' && (
        <div className="max-w-3xl mx-auto redwood-card p-6 space-y-6">
          
          {/* Progress Header */}
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div>
              <span className="text-xs font-bold text-stone-500 font-mono">
                QUESTION {currentQIndex + 1} OF {QUIZ_QUESTIONS.length}
              </span>
              <h2 className="text-base font-bold text-stone-900 mt-1">
                {currentQ.question}
              </h2>
            </div>
            {isSubmitted && (
              <span className="text-base font-extrabold text-amber-800 font-mono bg-amber-100 px-3 py-1 rounded">
                Score: {score} / {QUIZ_QUESTIONS.length}
              </span>
            )}
          </div>

          {/* Options List */}
          <div className="space-y-3">
            {currentQ.options.map((opt, optionIdx) => {
              const isSelected = selectedAnswers[currentQIndex] === optionIdx;
              const isCorrect = currentQ.correctAnswer === optionIdx;

              let optionStyle = 'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800';

              if (isSelected) {
                optionStyle = 'border-orange-500 bg-orange-50/80 text-orange-950 font-semibold ring-1 ring-orange-500';
              }

              if (isSubmitted) {
                if (isCorrect) {
                  optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                } else if (isSelected && !isCorrect) {
                  optionStyle = 'border-red-500 bg-red-50 text-red-950 font-bold';
                }
              }

              return (
                <div
                  key={optionIdx}
                  onClick={() => handleSelectOption(optionIdx)}
                  className={`p-4 rounded-lg border cursor-pointer text-xs transition-all flex items-center justify-between ${optionStyle}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 rounded-full bg-white border text-center leading-6 font-mono text-[11px] font-bold shadow-xs">
                      {String.fromCharCode(65 + optionIdx)}
                    </span>
                    <span>{opt}</span>
                  </div>

                  {isSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  {isSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-600" />}
                </div>
              );
            })}
          </div>

          {/* Answer Explanation */}
          {isSubmitted && (
            <div className="p-4 bg-amber-50 rounded-lg border border-amber-200 space-y-1 text-xs text-amber-900">
              <span className="font-bold flex items-center gap-1 text-amber-800">
                <HelpCircle className="w-4 h-4" /> Explanation:
              </span>
              <p className="leading-relaxed text-stone-700">{currentQ.explanation}</p>
            </div>
          )}

          {/* Navigation & Submit Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-stone-200">
            <button
              onClick={() => setCurrentQIndex(Math.max(0, currentQIndex - 1))}
              disabled={currentQIndex === 0}
              className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded disabled:opacity-50"
            >
              Previous
            </button>

            {!isSubmitted ? (
              currentQIndex === QUIZ_QUESTIONS.length - 1 ? (
                <button
                  onClick={handleSubmitQuiz}
                  className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded shadow"
                >
                  Submit Quiz Answers
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQIndex(Math.min(QUIZ_QUESTIONS.length - 1, currentQIndex + 1))}
                  className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded"
                >
                  Next Question
                </button>
              )
            ) : (
              <button
                onClick={handleResetQuiz}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Retake Practice Quiz
              </button>
            )}
          </div>

        </div>
      )}

      {activeTab === 'guides' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FUSION_KNOWLEDGE_BASE.map((kb, i) => (
            <div key={i} className="redwood-card p-5 space-y-3">
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-orange-100 text-orange-800 border border-orange-200">
                {kb.category}
              </span>
              <h3 className="text-base font-bold text-stone-900">{kb.title}</h3>
              <p className="text-xs text-stone-600 leading-relaxed">{kb.description}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
