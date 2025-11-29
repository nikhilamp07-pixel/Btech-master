import React, { useState } from 'react';
import { QuizSetup } from './components/QuizSetup';
import { ActiveQuiz } from './components/ActiveQuiz';
import { QuizResult } from './components/QuizResult';
import { LoadingScreen } from './components/LoadingScreen';
import { AppState, QuizConfig, Question, QuizResult as QuizResultType } from './types';
import { generateQuizQuestions } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.SETUP);
  const [config, setConfig] = useState<QuizConfig | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [result, setResult] = useState<QuizResultType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startQuiz = async (newConfig: QuizConfig) => {
    setConfig(newConfig);
    setAppState(AppState.LOADING);
    setError(null);
    try {
      const generatedQuestions = await generateQuizQuestions(newConfig);
      setQuestions(generatedQuestions);
      setAppState(AppState.QUIZ);
    } catch (err) {
      setError("Failed to generate quiz. Please check your API key or try again later.");
      setAppState(AppState.ERROR);
    }
  };

  const handleQuizComplete = (quizResult: QuizResultType) => {
    setResult(quizResult);
    setAppState(AppState.RESULTS);
  };

  const handleRetry = () => {
    // Reset user answers but keep the same questions
    setAppState(AppState.QUIZ);
  };

  const handleNewQuiz = () => {
    setAppState(AppState.SETUP);
    setConfig(null);
    setQuestions([]);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* Simple Header */}
      {appState !== AppState.QUIZ && (
        <header className="bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-10">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={handleNewQuiz}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">Q</div>
              <span className="font-bold text-xl tracking-tight">B.Tech Quiz</span>
            </div>
            {appState === AppState.RESULTS && (
               <button onClick={handleNewQuiz} className="text-sm font-medium text-slate-500 hover:text-indigo-600">Back to Home</button>
            )}
          </div>
        </header>
      )}

      <main className="container mx-auto">
        {appState === AppState.SETUP && (
          <QuizSetup onStartQuiz={startQuiz} />
        )}

        {appState === AppState.LOADING && (
          <LoadingScreen />
        )}

        {appState === AppState.QUIZ && config && (
          <ActiveQuiz 
            questions={questions} 
            subject={config.subject}
            onComplete={handleQuizComplete}
            onExit={handleNewQuiz}
          />
        )}

        {appState === AppState.RESULTS && result && (
          <QuizResult 
            questions={questions} 
            result={result} 
            onRetry={handleRetry} 
            onNewQuiz={handleNewQuiz}
          />
        )}

        {appState === AppState.ERROR && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] px-4 text-center">
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100 max-w-md w-full">
              <div className="text-red-500 mb-4 text-4xl">⚠️</div>
              <h3 className="text-xl font-bold text-red-700 mb-2">Oops! Something went wrong</h3>
              <p className="text-red-600 mb-6">{error || "Unknown error occurred"}</p>
              <button 
                onClick={handleNewQuiz}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;