import { useState } from 'react';
import { 
  Layout, Rocket, Target, CheckCircle2, 
  AlertCircle, ChevronRight, Github, 
  Linkedin, FileText, UploadCloud, X, ArrowLeft 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { runMockAnalysis } from "./lib/mockAI";

export default function App() {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [data, setData] = useState<any>(null);
  const [targetJob, setTargetJob] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleStartAnalysis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Por favor, selecione seu currículo em PDF.");
    
    setStep('loading');
    
    setTimeout(() => {
      setData(runMockAnalysis(targetJob));
      setStep('result');
    }, 3500);
  };

  const resetApp = () => {
    setStep('form');
    setFile(null);
    setData(null);
    setTargetJob('');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20">
      {/* Header - Agora clicável para voltar ao início */}
      <nav className="bg-white border-b border-slate-200 py-4 px-6 mb-8 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button onClick={resetApp} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-indigo-200 shadow-lg">
              <Rocket className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800 italic">Career.AI</span>
          </button>
          <div className="hidden md:block text-xs font-semibold uppercase tracking-widest text-slate-400">
            AI-Powered Career Mentor
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: FORMULÁRIO */}
          {step === 'form' && (
            <motion.div 
              key="form"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                  Seu currículo não é o <span className="text-indigo-600 font-extrabold italic underline">limite.</span>
                </h1>
                <p className="text-lg text-slate-600">Nossa IA cruza seus dados do GitHub e LinkedIn para traçar seu plano de ação real.</p>
              </div>

              <form onSubmit={handleStartAnalysis} className="bg-white p-6 md:p-10 rounded-3xl shadow-2xl border border-slate-100 space-y-6">
                <div className="space-y-5">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                      <Target size={18} className="text-indigo-500" /> Cargo Desejado
                    </label>
                    <input 
                      required
                      type="text"
                      value={targetJob}
                      onChange={(e) => setTargetJob(e.target.value)}
                      placeholder="Ex: Senior Front-end Developer"
                      className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-slate-50/50 text-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                        <Linkedin size={18} className="text-blue-600" /> LinkedIn
                      </label>
                      <input type="url" placeholder="URL do Perfil" className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50/50" />
                    </div>
                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                        <Github size={18} className="text-slate-800" /> GitHub
                      </label>
                      <input type="url" placeholder="URL do Perfil" className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50/50" />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                      <FileText size={18} className="text-red-500" /> Currículo em PDF
                    </label>
                    <label className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center relative ${
                      file ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 bg-slate-50/50 hover:border-indigo-400'
                    }`}>
                      <input type="file" accept=".pdf" className="hidden" onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)} />
                      {file ? (
                        <div className="flex flex-col items-center">
                          <CheckCircle2 size={24} className="text-indigo-600 mb-2" />
                          <p className="text-sm font-bold text-indigo-700">{file.name}</p>
                        </div>
                      ) : (
                        <>
                          <UploadCloud className="mb-2 text-slate-400" size={32} />
                          <p className="text-sm font-semibold text-slate-600">Clique para enviar seu PDF</p>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-2xl shadow-xl transition-all transform hover:-translate-y-1 active:scale-95 text-lg">
                  GERAR MINHA ANÁLISE COM IA
                </button>
              </form>
            </motion.div>
          )}

          {/* STEP 2: LOADING */}
          {step === 'loading' && (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <div className="relative w-24 h-24 mb-10">
                <motion.div 
                  animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  className="w-full h-full border-b-4 border-indigo-600 rounded-full"
                />
                <Rocket className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600 w-8 h-8" />
              </div>
              <h2 className="text-3xl font-black mb-2 tracking-tight">Escaneando sua Carreira...</h2>
              <p className="text-slate-400 animate-pulse text-sm">Aguarde, estamos processando seus dados...</p>
            </motion.div>
          )}

          {/* STEP 3: RESULTADO */}
          {step === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 pb-10"
            >
              {/* Toolbar Superior */}
              <div className="flex justify-start">
                <button 
                  onClick={resetApp}
                  className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors group"
                >
                  <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                  Voltar para o Início
                </button>
              </div>

              {/* Score Header */}
              <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-10">
                <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-50" />
                    <motion.circle 
                      initial={{ strokeDashoffset: 364 }} animate={{ strokeDashoffset: 364 - (364 * data.score) / 100 }}
                      transition={{ duration: 1.5 }}
                      cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" 
                      strokeDasharray={364} className="text-indigo-600" 
                    />
                  </svg>
                  <span className="absolute text-3xl font-black text-slate-800">{data.score}%</span>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-4xl font-black text-slate-900 leading-tight mb-2">
                    Pronto para ser <span className="text-indigo-600 italic">{targetJob}</span>.
                  </h2>
                  <p className="text-slate-500 font-medium">Sua análise está concluída. Siga os passos abaixo para evoluir.</p>
                </div>
                <button onClick={resetApp} className="px-6 py-4 border-2 border-slate-100 rounded-2xl text-sm font-bold hover:bg-slate-50 transition-all">
                  Refazer Teste
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-lg">
                  <div className="flex items-center gap-3 mb-6 text-emerald-700">
                    <CheckCircle2 size={24}/>
                    <h3 className="font-black text-xl">Pontos Fortes</h3>
                  </div>
                  <ul className="space-y-4">
                    {data.strengths.map((s: string, i: number) => (
                      <li key={i} className="flex gap-4 text-slate-600 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" /> {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-amber-100 shadow-lg">
                  <div className="flex items-center gap-3 mb-6 text-amber-700">
                    <AlertCircle size={24}/>
                    <h3 className="font-black text-xl">Lacunas</h3>
                  </div>
                  <ul className="space-y-4">
                    {data.gaps.map((g: string, i: number) => (
                      <li key={i} className="flex gap-4 text-slate-600 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" /> {g}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Plan */}
              <div className="bg-slate-900 p-8 md:p-12 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
                <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                   <Layout className="text-indigo-400" /> Plano de Carreira 2026
                </h3>
                <div className="grid grid-cols-1 gap-4 relative z-10">
                  {data.roadmap.map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/10">
                      <div className="text-xs font-black text-indigo-400 uppercase w-16">{item.step}</div>
                      <p className="flex-1 text-slate-200 font-bold">{item.task}</p>
                      <ChevronRight size={18} className="text-slate-600" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}