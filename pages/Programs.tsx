import React from 'react';
import { Book, ChevronRight, GraduationCap, Sparkles } from 'lucide-react';
import { MBA_CURRICULUM } from '../curriculum';

interface ProgramsProps {
  onNavigate: (view: string) => void;
}

const Programs: React.FC<ProgramsProps> = ({ onNavigate }) => {
  const handleTopicClick = (semesterId: number, subjectId: string, topic: string) => {
    // Store the study intent
    localStorage.setItem('mba_tutor_context', JSON.stringify({
      semesterId,
      subjectId,
      topic
    }));
    // Navigate to tutor
    onNavigate('tutor');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-slate-900">MBA Marketing Curriculum</h2>
        <p className="mt-2 text-slate-500">
          A structured 2-year journey. Click on any <strong>Topic</strong> to start a lesson with your AI Professor.
        </p>
      </div>

      <div className="space-y-8">
        {MBA_CURRICULUM.map((sem) => (
          <div key={sem.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                 <h3 className="text-lg font-bold text-slate-900">{sem.label}</h3>
                 <p className="text-sm text-slate-500">{sem.description}</p>
              </div>
              <div className="bg-white p-2 rounded-lg border border-slate-200 text-slate-400">
                <GraduationCap className="w-5 h-5" />
              </div>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {sem.subjects.map((subject) => (
                    <div key={subject.id} className="flex flex-col group p-4 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all">
                        <div className="flex items-center mb-2">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg mr-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <Book className="w-4 h-4" />
                            </div>
                            <h4 className="font-semibold text-slate-900">{subject.name}</h4>
                        </div>
                        <p className="text-sm text-slate-500 mb-3 line-clamp-2">
                            {subject.description}
                        </p>
                        <div className="mt-auto">
                            <div className="flex flex-wrap gap-2">
                                {subject.topics.slice(0, 4).map((topic, i) => (
                                    <button 
                                        key={i} 
                                        onClick={() => handleTopicClick(sem.id, subject.id, topic)}
                                        className="text-xs px-2.5 py-1.5 bg-slate-100 text-slate-600 rounded-md hover:bg-indigo-100 hover:text-indigo-700 hover:shadow-sm transition-all cursor-pointer flex items-center"
                                        title="Click to learn this topic"
                                    >
                                        {topic}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Programs;
