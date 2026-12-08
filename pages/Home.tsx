import React from 'react';
import { ArrowRight, BookOpen, Clock, Award, FileText, CheckCircle } from 'lucide-react';
import { MBA_CURRICULUM, EXAM_PATTERN } from '../curriculum';

interface HomeProps {
  onNavigate: (view: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <div className="relative bg-indigo-900 text-white overflow-hidden rounded-3xl mx-4 mt-6 shadow-2xl">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2940&auto=format&fit=crop" 
            alt="Study" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
        </div>
        <div className="relative max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-start">
          <div className="inline-block px-4 py-1 rounded-full bg-indigo-800/50 border border-indigo-400/30 text-indigo-100 text-sm font-medium mb-6 backdrop-blur-sm">
            Symbiosis School of Online & Digital Learning (SSODL)
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            MBA Marketing<br/>
            <span className="text-indigo-300">Batch July 2025</span>
          </h1>
          <p className="max-w-xl text-lg text-indigo-100 mb-8">
            Master the complete 4-semester curriculum. Prepare for Term End Exams with your personal AI Professor.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => onNavigate('tutor')}
              className="px-8 py-4 rounded-xl bg-white text-indigo-900 font-bold transition-all shadow-lg hover:bg-slate-50 flex items-center justify-center"
            >
              Start Learning <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button 
               onClick={() => onNavigate('programs')}
               className="px-8 py-4 rounded-xl bg-indigo-800/50 hover:bg-indigo-800 text-white font-semibold backdrop-blur-sm transition-all border border-indigo-400/30"
            >
              View Syllabus
            </button>
          </div>
        </div>
      </div>

      {/* Exam Pattern Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1">
             <h2 className="text-2xl font-bold text-amber-900 mb-2">SSODL Exam Pattern & Grading</h2>
             <p className="text-amber-800 mb-6">
               To become an expert, you need to master both the internal assignments and the rigorous Term End Exam.
             </p>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                 <div className="text-sm text-slate-500 uppercase font-bold tracking-wider mb-1">Internal (30%)</div>
                 <div className="font-semibold text-slate-900">Assignments & Quizzes</div>
               </div>
               <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                 <div className="text-sm text-slate-500 uppercase font-bold tracking-wider mb-1">External (70%)</div>
                 <div className="font-semibold text-slate-900">Proctored Online Exam</div>
               </div>
             </div>
          </div>
          <div className="flex-1 w-full bg-white rounded-xl p-6 shadow-sm border border-amber-100">
             <h3 className="font-bold text-slate-900 mb-4 flex items-center">
               <FileText className="w-5 h-5 mr-2 text-amber-600" />
               Term End Exam Structure
             </h3>
             <ul className="space-y-3">
               <li className="flex items-start">
                 <CheckCircle className="w-5 h-5 mr-3 text-green-500 flex-shrink-0 mt-0.5" />
                 <span className="text-slate-700"><strong className="text-slate-900">Section A:</strong> 40 Marks (Multiple Choice Questions)</span>
               </li>
               <li className="flex items-start">
                 <CheckCircle className="w-5 h-5 mr-3 text-green-500 flex-shrink-0 mt-0.5" />
                 <span className="text-slate-700"><strong className="text-slate-900">Section B:</strong> 30 Marks (Descriptive & Case Study)</span>
               </li>
               <li className="flex items-start">
                 <CheckCircle className="w-5 h-5 mr-3 text-green-500 flex-shrink-0 mt-0.5" />
                 <span className="text-slate-700">Passing Criteria: 40% aggregate in each component strictly.</span>
               </li>
             </ul>
          </div>
        </div>
      </div>

      {/* Semester Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Course Roadmap (2025-2027)</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MBA_CURRICULUM.map((sem) => (
            <div key={sem.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 font-bold text-lg">
                {sem.id}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{sem.label}</h3>
              <p className="text-sm text-slate-500 mb-4">{sem.description}</p>
              <div className="space-y-2">
                {sem.subjects.slice(0, 3).map(sub => (
                  <div key={sub.id} className="text-xs flex items-center text-slate-600">
                    <BookOpen className="w-3 h-3 mr-2 text-slate-400" />
                    {sub.name}
                  </div>
                ))}
                {sem.subjects.length > 3 && (
                   <div className="text-xs text-indigo-500 font-medium">+ {sem.subjects.length - 3} more subjects</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
