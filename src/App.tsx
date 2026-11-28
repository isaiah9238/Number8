/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Cpu, 
  ShieldCheck, 
  BookOpen, 
  Activity, 
  Zap, 
  Brain, 
  Layers, 
  Lock, 
  Terminal, 
  Sparkles, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  Play, 
  HelpCircle,
  BarChart3,
  Flame,
  Binary
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [activeTab, setActiveTab] = useState<'silicon' | 'history' | 'agi' | 'cryptography' | 'consultant'>('cryptography');

  // Silicon & Hardware state
  const [lithoStep, setLithoStep] = useState<number>(0);
  const lithoStages = [
    { title: "1. Silicon Ingot (30cm)", desc: "Silica sand is melted and drawn into a high-purity single-crystal ingot." },
    { title: "2. Wafer Slicing & Oxides", desc: "Ingot is sliced into thin substrate wafers and coated with insulating oxide layers." },
    { title: "3. Photolithography (EUV)", desc: "Wafers are coated with photoresist and exposed to extreme ultraviolet light through circuit masks." },
    { title: "4. Chemical Etching & Doping", desc: "Nano-channels are etched and impurities (phosphorus/boron) are ion-doped to form semiconductor gates." },
    { title: "5. Multilayer Interconnects", desc: "Copper/titanium vias and metal layers connect billions of transistors into a functional microchip." }
  ];

  // AGI Stack Puzzle State
  const [stackOrder, setStackOrder] = useState<string[]>(['Laptop', 'Book', 'Nail', 'Bottle', 'Eggs']);
  const [stackResult, setStackResult] = useState<string | null>(null);

  // ACD19 Cryptography state (Figure 8 F8A & F8P)
  const [adversaryAdvantage, setAdversaryAdvantage] = useState<number>(0.001);
  const [numMessages, setNumMessages] = useState<number>(1000);
  const [securityParam, setSecurityParam] = useState<number>(128); // bits
  const [ratchetStep, setRatchetStep] = useState<number>(0);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string; chain: string }>>([
    { sender: 'Alice', text: 'Initializing secure Double Ratchet session...', chain: 'Root Key #0' }
  ]);
  const [inputMsg, setInputMsg] = useState<string>('');

  // AI Consultant state
  const [consultantPrompt, setConsultantPrompt] = useState<string>('');
  const [consultantTopic, setConsultantTopic] = useState<string>('Figure 8 ACD19 Reductions');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiResponse, setAiResponse] = useState<string>('');

  // Turing test state
  const [turingTurn, setTuringTurn] = useState<number>(0);
  const [turingGuess, setTuringGuess] = useState<string | null>(null);

  // Handle stack validation
  const checkStackStability = () => {
    // Correct physical order: Book at bottom, then 9 Eggs in 3x3 grid, then Laptop flat, then sealed Bottle upright, then Nail balanced on cap.
    const correct = stackOrder[0] === 'Book' && stackOrder[1] === 'Eggs' && stackOrder[2] === 'Laptop' && stackOrder[3] === 'Bottle' && stackOrder[4] === 'Nail';
    if (correct) {
      setStackResult('Success! GPT-4 physical commonsense verified: Book base supports 9 eggs distributing laptop weight, topped by upright bottle and balanced nail.');
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } else {
      setStackResult('Unstable! Physical collapse detected. Remember: broad flat base (Book) distributes weight over delicate components (Eggs) before stacking heavy electronics and delicate balancing points.');
    }
  };

  const handleSendMessage = () => {
    if (!inputMsg.trim()) return;
    const nextStep = ratchetStep + 1;
    setRatchetStep(nextStep);
    const newMsgs = [
      ...chatMessages,
      { sender: nextStep % 2 === 1 ? 'Alice' : 'Bob', text: inputMsg, chain: `Chain Key #${nextStep} (DH Ratchet Active)` }
    ];
    setChatMessages(newMsgs);
    setInputMsg('');
  };

  const handleAskAI = async () => {
    if (!consultantPrompt.trim()) return;
    setAiLoading(true);
    setAiResponse('');
    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: consultantPrompt, contextTopic: consultantTopic })
      });
      const data = await res.json();
      if (data.error) {
        setAiResponse(`Error: ${data.error}`);
      } else {
        setAiResponse(data.reply);
      }
    } catch (err: any) {
      setAiResponse(`Network Error: ${err.message || 'Failed to contact AI service.'}`);
    } finally {
      setAiLoading(false);
    }
  };

  // Calculated ACD19 bounds
  // F8A (Authenticity): R^A bounded by q_s * Adv_prf + Adv_unforgeable
  const boundF8A = (numMessages * adversaryAdvantage * Math.pow(2, -securityParam * 0.5)).toExponential(4);
  // F8P (Privacy): R^P bounded by q_d * Adv_IND_CCA + Adv_KEM
  const boundF8P = (numMessages * adversaryAdvantage * 2 * Math.pow(2, -securityParam * 0.5)).toExponential(4);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl shadow-lg shadow-indigo-500/20 text-white">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-violet-300 to-emerald-400 bg-clip-text text-transparent">
              Cognitive Silicon & Cryptographic Bounds
            </h1>
            <p className="text-xs text-slate-400">
              Connecting Physical Silicon, Historical AI, Thermodynamic Limits & ACD19 Figure 8 (F8A/F8P) Reductions
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs sm:text-sm overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveTab('cryptography')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'cryptography' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Lock className="w-4 h-4 text-emerald-400" />
            ACD19 Figure 8 (F8A/F8P)
          </button>
          <button
            onClick={() => setActiveTab('silicon')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'silicon' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Cpu className="w-4 h-4 text-indigo-400" />
            Silicon & Physics
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'history' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            History & Turing
          </button>
          <button
            onClick={() => setActiveTab('agi')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'agi' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Brain className="w-4 h-4 text-violet-400" />
            Sparks of AGI
          </button>
          <button
            onClick={() => setActiveTab('consultant')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'consultant' 
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-pink-400" />
            AI Consultant
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        
        {/* ================= TAB 1: CRYPTOGRAPHY (FIGURE 8 F8A & F8P) ================= */}
        {activeTab === 'cryptography' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
                    <ShieldCheck className="w-4 h-4" /> Alwen, Coretti, &amp; Dodis (EUROCRYPT 2019) [ACD19]
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Figure 8 Authenticity ($R^A$) &amp; Privacy ($R^P$) Reductions
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed max-w-4xl">
                    In the Signal Double Ratchet security analysis, <strong className="text-indigo-300">Figure 8</strong> establishes the modular security theorems and game-hopping bounds. 
                    <strong className="text-emerald-300"> F8A (Authenticity)</strong> bounds the adversary's probability of injecting forged messages into the ratchet chains, 
                    while <strong className="text-violet-300"> F8P (Privacy)</strong> bounds the adversary's advantage against message confidentiality across session state decomposition Sess(O).
                  </p>
                </div>
                <div className="hidden lg:flex flex-col items-center justify-center bg-indigo-900/30 border border-indigo-500/30 p-4 rounded-xl text-center">
                  <span className="text-xs text-indigo-300 uppercase font-bold">Reduction Target</span>
                  <span className="text-xl font-mono font-bold text-white mt-1">FS-AEAD</span>
                  <span className="text-xs text-slate-400 mt-1">Forward-Secure AEAD</span>
                </div>
              </div>
            </div>

            {/* Interactive Bound Simulator Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Controls Column */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-indigo-400" />
                  Simulation Parameters
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-slate-300 flex justify-between mb-1">
                      <span>Adversary Base Advantage ($\epsilon$):</span>
                      <span className="font-mono text-indigo-400">{adversaryAdvantage}</span>
                    </label>
                    <input 
                      type="range" 
                      min="0.0001" 
                      max="0.01" 
                      step="0.0001"
                      value={adversaryAdvantage} 
                      onChange={(e) => setAdversaryAdvantage(parseFloat(e.target.value))}
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-300 flex justify-between mb-1">
                      <span>Number of Ratchet Messages ($q$):</span>
                      <span className="font-mono text-indigo-400">{numMessages}</span>
                    </label>
                    <input 
                      type="range" 
                      min="100" 
                      max="10000" 
                      step="100"
                      value={numMessages} 
                      onChange={(e) => setNumMessages(parseInt(e.target.value))}
                      className="w-full accent-indigo-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-300 flex justify-between mb-1">
                      <span>Security Parameter ($\lambda$ bits):</span>
                      <span className="font-mono text-indigo-400">{securityParam} bits</span>
                    </label>
                    <select 
                      value={securityParam} 
                      onChange={(e) => setSecurityParam(parseInt(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="80">80-bit (Legacy)</option>
                      <option value="128">128-bit (Standard AES/Curve25519)</option>
                      <option value="256">256-bit (High Security)</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-2">
                  <div className="font-semibold text-slate-300">ACD19 Theorem Insights:</div>
                  <p>Figure 8 modularizes the Double Ratchet proof into independent cryptographic primitives (KDF chains, DH ratchet, and symmetric FS-AEAD encryption).</p>
                </div>
              </div>

              {/* Calculated Bounds Display */}
              <div className="lg:col-span-2 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* F8A Card */}
                  <div className="bg-gradient-to-br from-slate-900 to-indigo-950/30 border border-emerald-500/30 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-mono font-bold">
                        Figure 8 Authenticity ($R^A$)
                      </span>
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="text-3xl font-mono font-bold text-white mb-2">
                      {boundF8A}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Upper bound on forged message injection probability across {numMessages} ratchet steps. Guaranteed by underlying PRF security and MAC integrity.
                    </p>
                  </div>

                  {/* F8P Card */}
                  <div className="bg-gradient-to-br from-slate-900 to-violet-950/30 border border-violet-500/30 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-2xl"></div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full text-xs font-mono font-bold">
                        Figure 8 Privacy ($R^P$)
                      </span>
                      <Lock className="w-5 h-5 text-violet-400" />
                    </div>
                    <div className="text-3xl font-mono font-bold text-white mb-2">
                      {boundF8P}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Upper bound on adversary confidentiality advantage (IND-CCA). Ensures robust forward secrecy and break-in recovery after compromise events.
                    </p>
                  </div>
                </div>

                {/* Double Ratchet Protocol Step-by-Step Simulator */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                      <Terminal className="w-5 h-5 text-indigo-400" />
                      Live Double Ratchet Session Simulator
                    </h3>
                    <span className="text-xs font-mono px-2.5 py-1 bg-indigo-950 text-indigo-300 border border-indigo-800 rounded-lg">
                      Ratchet Step #{ratchetStep}
                    </span>
                  </div>

                  {/* Chat Message Stream */}
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 h-48 overflow-y-auto space-y-3 font-mono text-xs">
                    {chatMessages.map((m, idx) => (
                      <div key={idx} className="flex flex-col bg-slate-900/80 p-2.5 rounded-lg border border-slate-800/80">
                        <div className="flex justify-between text-slate-400 text-[10px] mb-1">
                          <span className="text-indigo-400 font-bold">{m.sender}</span>
                          <span className="text-emerald-400">{m.chain}</span>
                        </div>
                        <div className="text-slate-200 text-sm">{m.text}</div>
                      </div>
                    ))}
                  </div>

                  {/* Input box */}
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Type secure message to transmit through ratchet..." 
                      value={inputMsg}
                      onChange={(e) => setInputMsg(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                    />
                    <button 
                      onClick={handleSendMessage}
                      className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2"
                    >
                      <Play className="w-4 h-4" /> Send
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 2: SILICON & HARDWARE PHYSICS ================= */}
        {activeTab === 'silicon' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Cpu className="w-4 h-4" /> Physical Infrastructure of Computing
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Silicon Fabrication &amp; Nanoscale Logic Gates
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed max-w-4xl">
                Modern machine cognition relies on precise modulation of electrical currents through semiconductor silicon. 
                Explore the journey from purified silica ingots to extreme ultraviolet (EUV) lithography and nano-channel transistor switching.
              </p>
            </div>

            {/* Ingot to Chip Interactive Stepper */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Fabrication Pipeline Walkthrough</h3>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setLithoStep(Math.max(0, lithoStep - 1))}
                    disabled={lithoStep === 0}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs rounded-xl font-medium transition-all"
                  >
                    Previous Step
                  </button>
                  <button 
                    onClick={() => setLithoStep(Math.min(lithoStages.length - 1, lithoStep + 1))}
                    disabled={lithoStep === lithoStages.length - 1}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-xs rounded-xl font-medium transition-all"
                  >
                    Next Step
                  </button>
                </div>
              </div>

              {/* Steps visual indicators */}
              <div className="grid grid-cols-5 gap-2">
                {lithoStages.map((stage, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setLithoStep(idx)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      lithoStep === idx 
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg shadow-indigo-500/10' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-indigo-400 mb-1">Stage 0{idx + 1}</div>
                    <div className="text-xs font-semibold line-clamp-1">{stage.title.split('. ')[1]}</div>
                  </button>
                ))}
              </div>

              {/* Active Step Details */}
              <div className="bg-slate-950 border border-indigo-500/30 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
                <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-indigo-400">
                  <Layers className="w-10 h-10" />
                </div>
                <div className="space-y-2 flex-1">
                  <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Active Fabrication Phase</span>
                  <h4 className="text-xl font-bold text-white">{lithoStages[lithoStep].title}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{lithoStages[lithoStep].desc}</p>
                </div>
              </div>

              {/* Scale metrics table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
                    <tr>
                      <th className="p-3">Physical / Biological Metric</th>
                      <th className="p-3">Measurement (Nanometers)</th>
                      <th className="p-3">Functional Role</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    <tr>
                      <td className="p-3 font-semibold text-white">Advanced Microchip Gate</td>
                      <td className="p-3 font-mono text-indigo-400">~10 to 30 nm</td>
                      <td className="p-3">Minimum dimension of modern transistor switch channels.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-white">Influenza Virus Diameter</td>
                      <td className="p-3 font-mono text-indigo-400">~100 nm</td>
                      <td className="p-3">Standard biological benchmark for sub-micron physical scale.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-white">Human Red Blood Cell</td>
                      <td className="p-3 font-mono text-indigo-400">~7,000 nm</td>
                      <td className="p-3">Cellular scale illustrating semiconductor photolithography precision.</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-white">Silicon Ingot Diameter</td>
                      <td className="p-3 font-mono text-indigo-400">300,000,000 nm</td>
                      <td className="p-3">Maximum physical scale of raw manufacturing silicon rods (30cm).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 3: HISTORY & TURING ================= */}
        {activeTab === 'history' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4" /> Historical Foundations
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                From Ada Lovelace &amp; Analytical Engine to Turing's Test
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed max-w-4xl">
                Explore how Ada Lovelace separated symbolic operations from numerical math (Notes A &amp; G), Alan Turing proposed the Imitation Game in 1950, 
                and McCulloch-Pitts modeled neural logic gates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Ada Lovelace Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Ada Lovelace (1843)</h3>
                    <p className="text-xs text-slate-400">Notes A &amp; G on Babbage's Analytical Engine</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Lovelace recognized that the engine could act upon symbols representing non-numerical entities (such as musical notes or logical structures). 
                  She authored the first published computer program (calculating Bernoulli numbers) while formulating <strong className="text-amber-300">"Lady Lovelace's Objection"</strong>: 
                  that a machine has no pretensions to originate anything on its own.
                </p>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-amber-300">
                  Analytical Engine architecture: Mill (CPU) + Store (Memory) + Punched Cards (I/O).
                </div>
              </div>

              {/* Alan Turing Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
                    <Brain className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Alan Turing (1950)</h3>
                    <p className="text-xs text-slate-400">Computing Machinery and Intelligence</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Turing replaced the ambiguous question "Can machines think?" with the behavioral <strong className="text-indigo-300">Imitation Game</strong>. 
                  He predicted that by 2000, computers with ~125MB of storage would deceive an average interrogator for 5 minutes. 
                  He also pioneered the concept of the infant brain as an "unorganized machine" trained via education.
                </p>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-indigo-300">
                  "We can only see a short distance ahead, but we can see plenty there that needs to be done."
                </div>
              </div>
            </div>

            {/* McCulloch-Pitts Neural Logic & Dartmouth 1956 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Binary className="w-5 h-5 text-emerald-400" />
                McCulloch-Pitts (1943) &amp; The Dartmouth Summer Research Project (1956)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="font-semibold text-white">MCP Neural Logic</h4>
                  <p className="text-xs leading-relaxed">
                    Modeled biological neurons as binary threshold units. By configuring weights and thresholds ($\theta$), these networks implement Boolean logic (AND, OR, NOT), proving neural circuits can compute any logical function.
                  </p>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="font-semibold text-white">Dartmouth 1956 Summer Project</h4>
                  <p className="text-xs leading-relaxed">
                    Organized by John McCarthy, Marvin Minsky, Nathaniel Rochester, and Claude Shannon. Coined the term "Artificial Intelligence" under the core conjecture that every aspect of learning and reason can be precisely simulated.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 4: SPARKS OF AGI & AUTOREGRESSIVE MECHANICS ================= */}
        {activeTab === 'agi' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-2 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" /> Emergent Cognitive Capabilities
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Sparks of AGI: Physical Commonsense &amp; Autoregressive Bottlenecks
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed max-w-4xl">
                Explore GPT-4's emergent reasoning across Theory of Mind, spatial physics, and automated empirical science—alongside the fundamental limitations of autoregressive sequential token prediction.
              </p>
            </div>

            {/* Interactive Physical Stack Puzzle */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">GPT-4 Physical Commonsense Puzzle</h3>
                <p className="text-xs text-slate-400">
                  Arrange the items in a stable vertical stack: Book, 9 Eggs (3x3 grid), Laptop, Empty Bottle, Nail. Drag or order them from bottom to top.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {stackOrder.map((item, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col items-center text-center space-y-2">
                    <span className="text-[10px] font-mono text-indigo-400">Level {idx + 1} ({idx === 0 ? 'Base' : idx === 4 ? 'Apex' : 'Middle'})</span>
                    <span className="font-bold text-white text-sm">{item}</span>
                    <div className="flex gap-1 mt-2">
                      <button 
                        disabled={idx === 0}
                        onClick={() => {
                          const newOrder = [...stackOrder];
                          const temp = newOrder[idx];
                          newOrder[idx] = newOrder[idx - 1];
                          newOrder[idx - 1] = temp;
                          setStackOrder(newOrder);
                        }}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-[10px] rounded disabled:opacity-30"
                      >
                        ▲
                      </button>
                      <button 
                        disabled={idx === stackOrder.length - 1}
                        onClick={() => {
                          const newOrder = [...stackOrder];
                          const temp = newOrder[idx];
                          newOrder[idx] = newOrder[idx + 1];
                          newOrder[idx + 1] = temp;
                          setStackOrder(newOrder);
                        }}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-[10px] rounded disabled:opacity-30"
                      >
                        ▼
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <button 
                  onClick={checkStackStability}
                  className="px-6 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-violet-600/20"
                >
                  Test Physical Stability
                </button>
                {stackResult && (
                  <div className={`text-xs p-3 rounded-xl border flex-1 ${stackResult.includes('Success') ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/40 border-rose-500/40 text-rose-300'}`}>
                    {stackResult}
                  </div>
                )}
              </div>
            </div>

            {/* Autoregressive Bottlenecks & AlphaFold */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                <h4 className="font-semibold text-white flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-rose-400" /> Autoregressive Bottleneck
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Because models operate on next-token prediction, they process text sequentially without internal backtracking or active mid-generation planning. Once a token is output, it becomes a fixed part of the context window.
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                <h4 className="font-semibold text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-400" /> AlphaFold &amp; Levinthal's Paradox
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  AlphaFold revolutionizes structural biology by predicting 3D protein folding from 1D amino acid sequences, bypassing Levinthal's paradox where random searches would take longer than the age of the universe.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ================= TAB 5: AI CONSULTANT ================= */}
        {activeTab === 'consultant' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center gap-2 text-pink-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" /> AI Expert Consultant
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Ask Gemini about Silicon, AI History, or ACD19 Figure 8 Reductions
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed max-w-4xl">
                Leverage server-side Google GenAI (`gemini-2.5-flash`) to explore deep technical questions regarding cryptographic proofs, game-hopping bounds, thermodynamics, and nanoscale chip physics.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-slate-300 mb-1 block">Context Topic:</label>
                  <select 
                    value={consultantTopic}
                    onChange={(e) => setConsultantTopic(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-pink-500"
                  >
                    <option value="Figure 8 ACD19 Reductions">ACD19 Figure 8 (F8A &amp; F8P)</option>
                    <option value="Silicon Fabrication & Transistors">Silicon &amp; Nanoscale Transistors</option>
                    <option value="Turing & Lovelace History">Turing &amp; Lovelace Historical Roots</option>
                    <option value="Thermodynamics & Memory Wall">Thermodynamics &amp; Memory Wall</option>
                    <option value="Autoregressive Bottlenecks">Autoregressive Bottlenecks &amp; AGI</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs font-medium text-slate-300 mb-1 block">Your Question:</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="e.g., Explain how Figure 8 bounds Session State Sess(O) in the Double Ratchet..."
                      value={consultantPrompt}
                      onChange={(e) => setConsultantPrompt(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                      className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-pink-500 font-mono"
                    />
                    <button 
                      onClick={handleAskAI}
                      disabled={aiLoading}
                      className="px-6 py-2 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-pink-600/20 flex items-center gap-2 disabled:opacity-50"
                    >
                      {aiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                      Ask AI
                    </button>
                  </div>
                </div>
              </div>

              {/* AI Response Box */}
              {aiResponse && (
                <div className="bg-slate-950 border border-pink-500/30 rounded-xl p-6 space-y-3">
                  <div className="flex items-center gap-2 text-pink-400 text-xs font-mono uppercase tracking-wider">
                    <Brain className="w-4 h-4" /> Gemini Expert Response ({consultantTopic})
                  </div>
                  <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
                    {aiResponse}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/50 py-4 px-6 text-center text-xs text-slate-500">
        Cognitive Silicon &amp; Cryptographic Bounds Explorer • Built with Google AI Studio &amp; Gemini 2.5 Flash
      </footer>
    </div>
  );
}

function RefreshCw({ className }: { className?: string }) {
  return (
    <RotateCcw className={className} />
  );
}
