
import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Bot, User, Sparkles, BookOpen, ChevronDown, FileCheck, ListChecks, 
  Save, History as HistoryIcon, Trash2, Clock, CalendarRange, CloudLightning, Layers, 
  Calendar, Zap, X, Loader2, Mic, Image as ImageIcon, Video, Volume2, 
  Search, MapPin, BrainCircuit, PlayCircle, ClipboardList, Globe, ExternalLink, Plus, AlertCircle, StopCircle,
  Lightbulb, Rocket, ChevronRight, BookText, Info, Settings2, Eye, MessageSquareText, SaveAll, Layers as LayersIcon, RotateCw, ListFilter, FileText, Copy, Check, Eraser, ShieldAlert, UserCheck, GitCompare, ArrowLeftRight, CalendarDays, Target, Flag, GraduationCap, Microscope, ClipboardCheck
} from 'lucide-react';
import { 
  createProfessorSession, 
  generateConceptVisual, 
  generateVeoVideo, 
  summarizeKeyConcepts,
  getTermDefinition,
  getAIInstance
} from '../services/geminiService';
import { ChatMessage, ExamDate, SavedSession, Subject } from '../types';
import { MBA_CURRICULUM } from '../curriculum';
import { Chat, GenerateContentResponse, Type } from '@google/genai';

interface ComparisonResult {
  subjectA_focus: string;
  subjectB_focus: string;
  overlap: string[];
  strategic_link: string;
}

interface StudyPlanWeek {
  week: number;
  focus: string;
  topics: string[];
  goal: string;
}

const Tutor: React.FC = () => {
  const [semesterId, setSemesterId] = useState<number>(1);
  const [subjectId, setSubjectId] = useState<string>('ops-mgmt');
  
  const currentSemester = MBA_CURRICULUM.find(s => s.id === semesterId) || MBA_CURRICULUM[0];
  const currentSubject = currentSemester.subjects.find(s => s.id === subjectId) || currentSemester.subjects[0];

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  
  const [showComparisonTool, setShowComparisonTool] = useState(false);
  const [compareSubB, setCompareSubB] = useState<string>('');
  const [comparisonResult, setComparisonResult] = useState<ComparisonResult | null>(null);
  const [isComparing, setIsComparing] = useState(false);

  const [showPlanTool, setShowPlanTool] = useState(false);
  const [studyPlan, setStudyPlan] = useState<StudyPlanWeek[] | null>(null);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);

  const [subjectSummary, setSubjectSummary] = useState<string>('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [showArtifacts, setShowArtifacts] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = async () => {
      const session = createProfessorSession(currentSemester, currentSubject);
      setChatSession(session);
      
      setMessages([{
        role: 'model',
        text: `**Professor Vachharajani's AI Digital Assistant is Online.** \n\nI have indexed the provided **Module Contents (1-9)** for Operations Management. We can specifically focus on **Standard Time calculations**, **Six Sigma DMAIC/DMADV**, or the **Toyota Production System**. How can I help with your Term End Exam prep?`,
        timestamp: Date.now()
      }]);
      
      setIsSummaryLoading(true);
      const summary = await summarizeKeyConcepts(currentSubject);
      setSubjectSummary(summary);
      setIsSummaryLoading(false);
    };
    initChat();
  }, [subjectId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || !chatSession) return;

    const userMessage: ChatMessage = { role: 'user', text: textToSend, timestamp: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await chatSession.sendMessageStream({ message: `[GROUNDED IN MODULES] ${textToSend}` });
      let fullText = '';
      let citations: any[] = [];
      const botMessageId = Date.now();
      setMessages(prev => [...prev, { role: 'model', text: '', timestamp: botMessageId }]);

      for await (const chunk of result) {
        const responseChunk = chunk as GenerateContentResponse;
        fullText += responseChunk.text || "";
        const grounding = responseChunk.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (grounding) citations = [...new Set([...citations, ...grounding])];

        setMessages(prev => prev.map(msg => 
          msg.timestamp === botMessageId ? { ...msg, text: fullText, citations: citations.length > 0 ? citations : undefined } : msg
        ));
      }
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleComparison = async () => {
    if (!compareSubB) return;
    setIsComparing(true);
    const subB = MBA_CURRICULUM.flatMap(s => s.subjects).find(s => s.id === compareSubB);
    const ai = getAIInstance();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: { 
        tools: [{ googleSearch: {} }],
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subjectA_focus: { type: Type.STRING },
            subjectB_focus: { type: Type.STRING },
            overlap: { type: Type.ARRAY, items: { type: Type.STRING } },
            strategic_link: { type: Type.STRING }
          },
          required: ['subjectA_focus', 'subjectB_focus', 'overlap', 'strategic_link']
        }
      },
      contents: `Compare "${currentSubject.name}" and "${subB?.name}" with 2025 industry data.`
    });
    setComparisonResult(JSON.parse(response.text || '{}'));
    setIsComparing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 h-[calc(100vh-80px)] flex gap-6">
      <div className="w-80 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
        <div className="p-4 rounded-2xl bg-indigo-900 text-white shadow-xl border border-indigo-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-indigo-300">Live Course Sync</h3>
            <Globe className="w-4 h-4 animate-pulse text-indigo-400" />
          </div>
          {isSummaryLoading ? (
            <div className="flex items-center gap-2">
              <Loader2 className="animate-spin w-3 h-3"/>
              <span className="text-[10px]">Syncing with PDF Content...</span>
            </div>
          ) : (
            <p className="text-[11px] leading-relaxed italic">{subjectSummary}</p>
          )}
        </div>

        <div className="bg-white p-4 rounded-2xl border shadow-sm space-y-2">
          <h4 className="text-xs font-bold text-slate-400 uppercase mb-3 flex items-center gap-2">
            <Microscope className="w-3 h-3"/> Quick Tools
          </h4>
          <button onClick={() => setShowArtifacts(true)} className="w-full py-3 bg-amber-50 text-amber-700 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-amber-100 transition-colors">
            <ClipboardCheck className="w-4 h-4"/> Module Artifacts
          </button>
          <button onClick={() => setShowComparisonTool(true)} className="w-full py-3 bg-purple-50 text-purple-700 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-purple-100 transition-colors">
            <GitCompare className="w-4 h-4"/> Synergy Lab
          </button>
        </div>

        <div className="bg-white p-4 rounded-2xl border shadow-sm">
          <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Module Topics</h4>
          <div className="space-y-1.5">
            {currentSubject.topics.map((t, i) => (
              <button key={i} onClick={() => handleSend(`Teach me about ${t} based on the SSODL module contents.`)} className="w-full text-left p-3 text-[11px] font-medium text-slate-600 hover:bg-indigo-50 rounded-xl transition-all flex justify-between group leading-tight leading-4">
                {t} <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 shrink-0 ml-2"/>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl border shadow-xl flex flex-col overflow-hidden">
        <div className="h-12 border-b px-6 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400 tracking-[0.2em]">Classroom Feed</span>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold">PDF Grounded</span>
             <Sparkles className="w-4 h-4 text-indigo-500" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-50 border text-slate-800'}`}>
                {m.role === 'model' && (
                  <div className="flex items-center gap-2 mb-2 text-indigo-600 border-b border-indigo-100 pb-2">
                    <GraduationCap className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">SSODL Professor</span>
                  </div>
                )}
                <div className="text-sm prose max-w-none">{m.text}</div>
                {m.citations && (
                  <div className="mt-3 flex flex-wrap gap-2 pt-3 border-t border-slate-200">
                    {m.citations.map((c, idx) => c.web && <a key={idx} href={c.web.uri} target="_blank" className="text-[9px] px-2 py-1 bg-white border rounded flex items-center gap-1 text-indigo-600 hover:bg-indigo-50 transition-colors">{c.web.title} <ExternalLink className="w-2 h-2"/></a>)}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t bg-slate-50/50">
          <div className="flex items-center gap-3 p-2 bg-white border rounded-2xl shadow-inner">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder="Ask about JIT, Six Sigma, or CPM/PERT..." className="flex-1 bg-transparent px-3 py-2 text-sm outline-none"/>
            <button onClick={() => handleSend()} disabled={isLoading} className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg active:scale-95 transition-transform">
              {isLoading ? <Loader2 className="animate-spin w-5 h-5"/> : <Send className="w-5 h-5"/>}
            </button>
          </div>
        </div>
      </div>

      {/* ARTIFACTS MODAL */}
      {showArtifacts && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8 border-b flex justify-between items-center bg-amber-50">
              <h3 className="font-bold text-xl flex items-center gap-3"><ClipboardCheck className="text-amber-600"/> High-Yield Study Artifacts</h3>
              <button onClick={() => setShowArtifacts(false)} className="p-2 hover:bg-slate-200 rounded-full"><X/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-10 space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-slate-50 border rounded-3xl">
                    <h4 className="font-bold text-indigo-900 mb-2">The 7 Wastes (TIMWOOD)</h4>
                    <ul className="text-xs space-y-1 text-slate-600">
                      <li>• <strong>T</strong>ransport: Unnecessary movement of goods</li>
                      <li>• <strong>I</strong>nventory: Excess stock</li>
                      <li>• <strong>M</strong>otion: Unnecessary worker movement</li>
                      <li>• <strong>W</strong>aiting: Idle time between steps</li>
                      <li>• <strong>O</strong>verproduction: Making more than needed</li>
                      <li>• <strong>O</strong>verprocessing: Doing more than requested</li>
                      <li>• <strong>D</strong>efects: Rework or scrap</li>
                    </ul>
                  </div>
                  <div className="p-6 bg-slate-50 border rounded-3xl">
                    <h4 className="font-bold text-indigo-900 mb-2">Standard Time Calculation</h4>
                    <p className="text-xs font-mono text-slate-800 bg-white p-3 rounded-lg border">
                      ST = NT * [100 / (100 - Allowances%)]
                    </p>
                    <p className="text-[10px] mt-2 text-slate-500 italic">Reference: Module 7, Page 105</p>
                  </div>
                  <div className="p-6 bg-slate-50 border rounded-3xl">
                    <h4 className="font-bold text-indigo-900 mb-2">Six Sigma Pathways</h4>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <p className="font-black text-blue-600 text-[10px]">DMAIC</p>
                        <p className="text-[9px] text-slate-500">Existing process improvement (Define, Measure, Analyze, Improve, Control)</p>
                      </div>
                      <div className="flex-1">
                        <p className="font-black text-amber-600 text-[10px]">DMADV</p>
                        <p className="text-[9px] text-slate-500">New product/process design (Define, Measure, Analyze, Design, Verify)</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 bg-slate-50 border rounded-3xl">
                    <h4 className="font-bold text-indigo-900 mb-2">PERT Time Estimate</h4>
                    <p className="text-xs font-mono text-slate-800 bg-white p-3 rounded-lg border">
                      te = (to + 4tm + tp) / 6
                    </p>
                    <p className="text-[9px] mt-2 text-slate-400 uppercase font-bold tracking-widest">Expected Time Weighted Mean</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* SYNERGY LAB MODAL (Keep Existing Logic) */}
      {showComparisonTool && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8 border-b flex justify-between items-center bg-purple-50">
              <h3 className="font-bold text-xl flex items-center gap-3"><GitCompare className="text-purple-600"/> Subject Synergy Lab</h3>
              <button onClick={() => {setShowComparisonTool(false); setComparisonResult(null);}} className="p-2 hover:bg-slate-200 rounded-full"><X/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-10 space-y-8">
              <div className="flex gap-4 items-center bg-slate-100 p-4 rounded-2xl">
                <div className="flex-1 p-3 bg-white border rounded-xl font-bold text-sm text-slate-500">Operations Management</div>
                <ArrowLeftRight className="text-slate-400"/>
                <select value={compareSubB} onChange={e => setCompareSubB(e.target.value)} className="flex-1 p-3 bg-white border rounded-xl outline-none focus:ring-2 focus:ring-purple-500">
                  <option value="">Select Target Subject...</option>
                  {MBA_CURRICULUM.flatMap(s => s.subjects).filter(s => s.id !== 'ops-mgmt').map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <button onClick={handleComparison} disabled={isComparing || !compareSubB} className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2">
                {isComparing ? <Loader2 className="animate-spin"/> : <Sparkles/>} Run Synergy Analysis
              </button>
              {comparisonResult && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4">
                  <div className="p-6 bg-indigo-50 rounded-[2rem] border border-indigo-100">
                    <h4 className="font-bold text-indigo-900 text-sm mb-2">Operations Focus</h4>
                    <p className="text-xs text-indigo-700 leading-relaxed">{comparisonResult.subjectA_focus}</p>
                  </div>
                  <div className="p-6 bg-purple-600 text-white rounded-[2rem] shadow-xl">
                    <h4 className="font-bold text-sm mb-4 flex items-center gap-2"><LayersIcon className="w-4 h-4"/> Overlap Points</h4>
                    <ul className="space-y-2 text-xs">{comparisonResult.overlap.map((o,i)=><li key={i} className="bg-white/10 p-2 rounded-lg">• {o}</li>)}</ul>
                  </div>
                  <div className="p-6 bg-teal-50 rounded-[2rem] border border-teal-100">
                    <h4 className="font-bold text-teal-900 text-sm mb-2">Target Subject Focus</h4>
                    <p className="text-xs text-teal-700 leading-relaxed">{comparisonResult.subjectB_focus}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tutor;
