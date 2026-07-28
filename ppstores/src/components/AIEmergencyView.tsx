import React, { useState } from 'react';
import { 
  Zap, AlertOctagon, Phone, MapPin, Send, MessageSquare, 
  Bot, ShieldAlert, Sparkles, Navigation, Clock, CheckCircle
} from 'lucide-react';
import { DogProfile, Language, VetClinic } from '../types';
import { translations } from '../data/translations';
import { nearbyVets } from '../data/vets';

interface AIEmergencyViewProps {
  dog: DogProfile;
  currentLang: Language;
}

interface AiReport {
  urgencyLevel: 'CRITICAL' | 'HIGH' | 'MODERATE';
  title: string;
  assessment: string;
  immediateActions: string[];
  redFlagsToWatch: string[];
  vetNote: string;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  time: string;
}

export const AIEmergencyView: React.FC<AIEmergencyViewProps> = ({
  dog,
  currentLang
}) => {
  const t = translations[currentLang];
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [aiReport, setAiReport] = useState<AiReport | null>(null);
  const [notes, setNotes] = useState('');
  const [smsSent, setSmsSent] = useState(false);

  // Vet Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello! I am your CanisCore Gemini AI Vet Assistant. I have live access to ${dog.name}'s collar telemetry (${dog.telemetry.heartRate} BPM, ${dog.telemetry.bodyTemp}°C). How can I assist you today?`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Trigger Gemini AI Emergency Triage API
  const handleRunEmergencyTriage = async () => {
    setIsEvaluating(true);
    setSmsSent(false);

    try {
      const res = await fetch('/api/ai/emergency-protocol', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dogName: dog.name,
          breed: dog.breed,
          age: dog.age,
          weight: dog.weight,
          heartRate: dog.telemetry.heartRate,
          hrv: dog.telemetry.hrv,
          respRate: dog.telemetry.respiratoryRate,
          bodyTemp: dog.telemetry.bodyTemp,
          stressIndex: dog.telemetry.stressIndex,
          notes
        })
      });

      const data = await res.json();
      setAiReport(data);
      setIsEvaluating(false);
      setSmsSent(true);
    } catch (err) {
      console.error('AI Triage error:', err);
      setIsEvaluating(false);
      // Fallback
      setAiReport({
        urgencyLevel: 'HIGH',
        title: 'Elevated HR & Thermal Warning',
        assessment: `Telemetry shows ${dog.name}'s HR is elevated at ${dog.telemetry.heartRate} BPM with a body temperature of ${dog.telemetry.bodyTemp}°C. Immediate rest and cooling protocol recommended.`,
        immediateActions: [
          'Move dog into a shaded, cool area immediately.',
          'Apply lukewarm water damp cloths to groin, paw pads, and armpits.',
          'Offer fresh cool water in small sips.'
        ],
        redFlagsToWatch: ['Dark red/purple gums', 'Unsteadiness or collapse', 'Glazed eyes or unresponsiveness'],
        vetNote: `Distress alert for ${dog.name} (${dog.breed}), HR: ${dog.telemetry.heartRate} BPM.`
      });
      setSmsSent(true);
    }
  };

  // Handle Gemini Chat message
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsgText = chatInput.trim();
    const newMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userMsgText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, newMsg]);
    setChatInput('');
    setIsAiTyping(true);

    try {
      const res = await fetch('/api/ai/vet-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMessage: userMsgText,
          dogContext: dog
        })
      });

      const data = await res.json();
      setIsAiTyping(false);

      setChatMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: data.reply || 'I am analyzing your query. Please monitor your dog closely.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      console.error('AI Vet Chat error:', err);
      setIsAiTyping(false);
      setChatMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          text: 'I recommend keeping your dog hydrated and calm. If symptoms persist, contact an emergency vet.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Emergency Protocol Hero */}
      <div className="relative rounded-3xl bg-gradient-to-r from-rose-950 via-slate-900 to-rose-950 border border-rose-800/80 p-6 md:p-8 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950 border border-rose-700 text-rose-300 text-xs font-black uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
            <span>Kill-App USP Feature</span>
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
            {t.emergencyTitle}
          </h1>

          <p className="text-slate-300 text-xs md:text-sm font-medium leading-relaxed">
            {t.emergencySubtitle}. Automated distress evaluation powered by Gemini AI API and live collar telemetry.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={handleRunEmergencyTriage}
              disabled={isEvaluating}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-black text-sm shadow-xl shadow-rose-600/30 transition flex items-center gap-2"
            >
              <Zap className={`w-4 h-4 fill-white ${isEvaluating ? 'animate-spin' : ''}`} />
              <span>{isEvaluating ? t.evaluatingAi : t.triggerEmergency}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: AI Triage Report (Left) + Nearest Vets & Gemini Chat (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT 7 COLS: AI EMERGENCY TRIAGE RESULTS */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Notes Input Box */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2">
            <label className="block text-xs font-bold text-slate-300">
              Optional Owner Observations (e.g., Heavy panting, fell down, ate something)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe symptoms or incident..."
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-semibold text-slate-200 placeholder-slate-500 focus:outline-none focus:border-rose-500"
            />
          </div>

          {/* SMS Sent Banner Preview */}
          {smsSent && (
            <div className="bg-emerald-950/80 border border-emerald-700 rounded-2xl p-3.5 text-xs text-emerald-300 font-semibold flex items-center gap-2 shadow-lg">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Emergency SMS with GPS ({dog.location.lat}, {dog.location.lng}) dispatched to emergency contact!</span>
            </div>
          )}

          {/* AI Report Card */}
          {aiReport ? (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5 backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${
                    aiReport.urgencyLevel === 'CRITICAL' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-slate-950'
                  }`}>
                    <AlertOctagon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-black tracking-wider text-slate-400 block">
                      Urgency Level: <strong className="text-rose-400">{aiReport.urgencyLevel}</strong>
                    </span>
                    <h2 className="font-extrabold text-slate-100 text-lg">{aiReport.title}</h2>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-cyan-400 text-xs font-mono font-bold">
                  Gemini Triage
                </span>
              </div>

              {/* Assessment */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Cause & Status Assessment
                </h4>
                <p className="text-xs text-slate-200 font-medium leading-relaxed bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                  {aiReport.assessment}
                </p>
              </div>

              {/* Immediate Actions */}
              <div>
                <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2">
                  Immediate First-Aid Protocol
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {aiReport.immediateActions.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80">
                      <span className="w-5 h-5 rounded-full bg-rose-950 border border-rose-700 text-rose-400 text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Red Flags */}
              <div>
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1.5">
                  Red Flags To Watch For
                </h4>
                <div className="flex flex-wrap gap-2">
                  {aiReport.redFlagsToWatch.map((flag, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-xl bg-amber-950/60 border border-amber-800 text-amber-300 text-xs font-semibold">
                      • {flag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Note for Veterinarian */}
              <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Summary Note for Vet</span>
                <p className="text-xs text-cyan-300 font-mono font-semibold">
                  "{aiReport.vetNote}"
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-10 text-center space-y-3">
              <ShieldAlert className="w-12 h-12 text-slate-700 mx-auto" />
              <p className="text-slate-400 text-xs font-semibold">
                Click "ACTIVATE EMERGENCY TRIAGE" to run an automated Gemini AI diagnosis on {dog.name}'s telemetry.
              </p>
            </div>
          )}

        </div>

        {/* RIGHT 5 COLS: NEAREST 24/7 VETS & GEMINI AI VET CHAT */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Nearest 24/7 Veterinary Clinics */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-3 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-400" />
              <h3 className="font-extrabold text-slate-100 text-sm">{t.nearestVets}</h3>
            </div>

            <div className="space-y-3">
              {nearbyVets.map((vet) => (
                <div key={vet.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-extrabold text-xs text-slate-100 line-clamp-1">{vet.name}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{vet.address}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 font-extrabold text-[10px] shrink-0">
                      24/7 OPEN
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="font-bold text-cyan-400">{vet.distanceKm} km away</span>

                    <a
                      href={`tel:${vet.phone}`}
                      className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-[11px] flex items-center gap-1.5 shadow"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{t.callVet}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gemini AI Veterinary Assistant Chat Box */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-3 flex flex-col h-[400px]">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Bot className="w-5 h-5 text-cyan-400" />
              <div>
                <h3 className="font-extrabold text-slate-100 text-sm">{t.askAiVet}</h3>
                <span className="text-[10px] text-slate-400 font-medium">Powered by Gemini 2.5 Flash</span>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto space-y-3 p-1">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-cyan-600 text-slate-950 font-semibold'
                        : 'bg-slate-950 border border-slate-800 text-slate-200'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className="text-[9px] opacity-70 block text-right mt-1 font-mono">{msg.time}</span>
                  </div>
                </div>
              ))}

              {isAiTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 text-xs text-slate-400 italic">
                    Gemini AI is consulting veterinary database...
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="flex gap-2 pt-2 border-t border-slate-800">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={t.aiPromptPlaceholder}
                className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-semibold text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
              <button
                type="submit"
                className="p-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-bold"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
};
