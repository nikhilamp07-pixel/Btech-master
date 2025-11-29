import React, { useState } from 'react';
import { Question, QuizResult as QuizResultType } from '../types';
import { Button } from './Button';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface QuizResultProps {
  questions: Question[];
  result: QuizResultType;
  onRetry: () => void;
  onNewQuiz: () => void;
}

export const QuizResult: React.FC<QuizResultProps> = ({ questions, result, onRetry, onNewQuiz }) => {
  const [showReview, setShowReview] = useState(false);

  const data = [
    { name: 'Correct', value: result.correctAnswers },
    { name: 'Incorrect', value: result.totalQuestions - result.correctAnswers },
  ];
  
  const COLORS = ['#4F46E5', '#E2E8F0']; // Indigo-600, Slate-200

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      
      {/* Score Header */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-8">
        <div className="bg-indigo-600 p-8 text-center text-white">
          <p className="text-indigo-200 font-medium tracking-wide uppercase mb-2">Quiz Complete</p>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">{result.scorePercentage}%</h2>
          <p className="text-lg text-indigo-100">
            You scored {result.correctAnswers} out of {result.totalQuestions}
          </p>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex flex-col space-y-4">
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
               <h4 className="font-semibold text-slate-900 mb-1">Great Job practicing!</h4>
               <p className="text-sm text-slate-600">Review your answers below to understand where you can improve.</p>
             </div>
             <div className="flex space-x-3">
               <Button onClick={onRetry} variant="secondary" fullWidth>Retry Same</Button>
               <Button onClick={onNewQuiz} fullWidth>New Quiz</Button>
             </div>
          </div>
        </div>
      </div>

      {/* Toggle Review */}
      <div className="text-center mb-6">
        <button 
          onClick={() => setShowReview(!showReview)}
          className="text-indigo-600 font-semibold hover:text-indigo-800 flex items-center justify-center mx-auto"
        >
          {showReview ? 'Hide Detailed Review' : 'Show Detailed Review'}
          <svg className={`w-5 h-5 ml-2 transform transition-transform ${showReview ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </button>
      </div>

      {/* Review Section */}
      {showReview && (
        <div className="space-y-6 animate-fade-in-up">
          {questions.map((q, index) => {
            const userAnswer = result.userAnswers[q.id];
            const isCorrect = userAnswer === q.correctAnswerIndex;
            
            return (
              <div key={q.id} className={`bg-white rounded-xl shadow-sm border p-6 ${isCorrect ? 'border-green-200' : 'border-red-200'}`}>
                <div className="flex items-start mb-4">
                  <span className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full mr-3 text-sm font-bold text-white ${isCorrect ? 'bg-green-500' : 'bg-red-500'}`}>
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{q.text}</h3>
                  </div>
                </div>

                <div className="space-y-2 ml-11">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userAnswer === optIdx;
                    const isActualCorrect = q.correctAnswerIndex === optIdx;
                    
                    let itemClass = "p-3 rounded-lg border text-sm flex justify-between items-center ";
                    
                    if (isActualCorrect) {
                      itemClass += "bg-green-50 border-green-200 text-green-800 font-medium";
                    } else if (isSelected && !isCorrect) {
                      itemClass += "bg-red-50 border-red-200 text-red-800";
                    } else {
                      itemClass += "bg-white border-slate-100 text-slate-500";
                    }

                    return (
                      <div key={optIdx} className={itemClass}>
                        <span>{opt}</span>
                        {isActualCorrect && <span className="text-xs font-bold uppercase tracking-wider text-green-600">Correct Answer</span>}
                        {isSelected && !isActualCorrect && <span className="text-xs font-bold uppercase tracking-wider text-red-600">Your Answer</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 ml-11 p-4 bg-slate-50 rounded-lg text-sm text-slate-700 border border-slate-100">
                  <span className="font-semibold block mb-1">Explanation:</span>
                  {q.explanation}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};