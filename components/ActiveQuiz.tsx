import React, { useState } from 'react';
import { Question, QuizResult } from '../types';
import { Button } from './Button';

interface ActiveQuizProps {
  questions: Question[];
  subject: string;
  onComplete: (result: QuizResult) => void;
  onExit: () => void;
}

export const ActiveQuiz: React.FC<ActiveQuizProps> = ({ questions, subject, onComplete, onExit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  
  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleOptionSelect = (optionIndex: number) => {
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const finishQuiz = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswerIndex) {
        correctCount++;
      }
    });

    const result: QuizResult = {
      totalQuestions: questions.length,
      correctAnswers: correctCount,
      scorePercentage: Math.round((correctCount / questions.length) * 100),
      userAnswers
    };

    onComplete(result);
  };

  const isAnswered = userAnswers[currentQuestion.id] !== undefined;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 flex flex-col min-h-screen">
      
      {/* Header Bar */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{subject} Quiz</h2>
          <p className="text-slate-900 font-bold">Question {currentQuestionIndex + 1} <span className="text-slate-400 font-normal">/ {questions.length}</span></p>
        </div>
        <button onClick={onExit} className="text-sm text-red-500 hover:text-red-700 font-medium">
          Exit Quiz
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 rounded-full h-2 mb-8">
        <div 
          className="bg-indigo-600 h-2 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-10 flex-grow">
        <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-8 leading-relaxed">
          {currentQuestion.text}
        </h3>

        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = userAnswers[currentQuestion.id] === idx;
            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center group ${
                  isSelected 
                    ? 'border-indigo-600 bg-indigo-50' 
                    : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                }`}
              >
                <span className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full mr-4 text-sm font-bold border ${
                  isSelected 
                    ? 'bg-indigo-600 text-white border-indigo-600' 
                    : 'bg-white text-slate-500 border-slate-300 group-hover:border-indigo-400'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className={`text-lg ${isSelected ? 'text-indigo-900 font-medium' : 'text-slate-700'}`}>
                  {option}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Controls */}
      <div className="mt-8 flex justify-between items-center sticky bottom-4">
        <Button 
          variant="secondary" 
          onClick={handlePrevious} 
          disabled={currentQuestionIndex === 0}
          className="w-28"
        >
          Previous
        </Button>
        
        <Button 
          variant="primary"
          onClick={handleNext}
          disabled={!isAnswered}
          className="w-32 shadow-lg"
        >
          {currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next'}
        </Button>
      </div>
    </div>
  );
};