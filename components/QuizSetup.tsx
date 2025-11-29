import React, { useState } from 'react';
import { BRANCHES, SEMESTERS, DIFFICULTIES, COMMON_SUBJECTS, LANGUAGES } from '../constants';
import { QuizConfig } from '../types';
import { Button } from './Button';

interface QuizSetupProps {
  onStartQuiz: (config: QuizConfig) => void;
}

export const QuizSetup: React.FC<QuizSetupProps> = ({ onStartQuiz }) => {
  const [branch, setBranch] = useState<string>(BRANCHES[0]);
  const [semester, setSemester] = useState<number>(SEMESTERS[2]); // Default to Sem 3
  const [subject, setSubject] = useState<string>('');
  const [difficulty, setDifficulty] = useState<string>('Medium');
  const [language, setLanguage] = useState<string>('English');

  const suggestedSubjects = COMMON_SUBJECTS[branch] || COMMON_SUBJECTS['Other'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) {
      alert("Please enter a subject");
      return;
    }
    onStartQuiz({
      branch,
      semester,
      subject: subject.trim(),
      difficulty: difficulty as any,
      language: language as any
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">
          B.Tech <span className="text-indigo-600">Master Quiz</span>
        </h1>
        <p className="text-slate-500 text-lg">
          AI-generated practice for every semester and branch.
        </p>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-slate-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Branch Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Branch</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {BRANCHES.map((b) => (
                <button
                  type="button"
                  key={b}
                  onClick={() => { setBranch(b); setSubject(''); }}
                  className={`p-3 rounded-lg border text-left text-sm transition-colors ${
                    branch === b 
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-medium' 
                      : 'border-slate-200 hover:border-indigo-300 text-slate-600'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Semester Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Semester</label>
              <select 
                value={semester} 
                onChange={(e) => setSemester(Number(e.target.value))}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              >
                {SEMESTERS.map((s) => (
                  <option key={s} value={s}>Semester {s}</option>
                ))}
              </select>
            </div>

            {/* Difficulty Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Difficulty</label>
              <select 
                value={difficulty} 
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Language Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Language</label>
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Subject Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Data Structures, Thermodynamics..."
              className="w-full p-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none shadow-sm"
              required
            />
            
            {/* Suggestions */}
            <div className="mt-3">
              <p className="text-xs text-slate-400 mb-2 uppercase font-semibold tracking-wider">Suggested for {branch}</p>
              <div className="flex flex-wrap gap-2">
                {suggestedSubjects.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSubject(s)}
                    className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button type="submit" fullWidth className="text-lg py-4">
              Generate Quiz
            </Button>
          </div>

        </form>
      </div>
    </div>
  );
};