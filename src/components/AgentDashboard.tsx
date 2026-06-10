import React, { useState, useEffect, useRef } from 'react';
import { Agent, TopologyNode } from '../types';
import { INITIAL_AGENTS, SIMULATED_LOG_PHRASES } from '../data';
import { Play, Pause, Plus, RefreshCw, Cpu, Wifi, HardDrive, AlertCircle, Trash2 } from 'lucide-react';
import TopologyMap from './TopologyMap';

interface AgentDashboardProps {
  currentPlan: 'starter' | 'pro' | 'enterprise';
  onUpgradeRequest: () => void;
}

export default function AgentDashboard({ currentPlan, onUpgradeRequest }: AgentDashboardProps) {
  // Plan boundaries
  const planLimits = {
    starter: { maxAgents: 1, maxFrequency: 100, latency: 0.012 },
    pro: { maxAgents: 10, maxFrequency: 1000, latency: 0.002 },
    enterprise: { maxAgents: 999, maxFrequency: 5000, latency: 0.0002 },
  }[currentPlan];

  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [globalFrequency, setGlobalFrequency] = useState<number>(350);
  const [isConsoleStreaming, setIsConsoleStreaming] = useState<boolean>(true);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [selectedNode, setSelectedNode] = useState<TopologyNode | null>(null);
  
  // New Agent Form States
  const [newAgentName, setNewAgentName] = useState<string>('');
  const [newAgentSpecialty, setNewAgentSpecialty] = useState<'synthesis' | 'security' | 'memory' | 'speed'>('synthesis');
  const [newAgentFreq, setNewAgentFreq] = useState<number>(200);
  const [formError, setFormError] = useState<string | null>(null);
  
  const consoleContainerRef = useRef<HTMLDivElement>(null);

  // Initialize frequency based on plan limits
  useEffect(() => {
    if (globalFrequency > planLimits.maxFrequency) {
      setGlobalFrequency(planLimits.maxFrequency);
    }
  }, [currentPlan, planLimits, globalFrequency]);

  // Adjust agents list if it exceeds plan limits
  useEffect(() => {
    if (agents.length > planLimits.maxAgents) {
      setAgents(agents.slice(0, planLimits.maxAgents));
    }
  }, [currentPlan, planLimits, agents]);

  // Generate dynamic log entries in real-time
  useEffect(() => {
    if (!isConsoleStreaming) return;

    const interval = setInterval(() => {
      const timestamp = new Date().toISOString().slice(11, 19);
      const randomPhrase = SIMULATED_LOG_PHRASES[Math.floor(Math.random() * SIMULATED_LOG_PHRASES.length)];
      const randomHz = (globalFrequency * (0.9 + Math.random() * 0.2)).toFixed(1);
      const activeAgent = agents[Math.floor(Math.random() * agents.length)];
      
      const newLog = `[${timestamp}] [NODE-${activeAgent ? activeAgent.name.toUpperCase().replace(/\s+/g, '-') : 'CORE'}] SYNC_HZ: ${randomHz} | ${randomPhrase}`;
      
      setConsoleLogs((prev) => [...prev.slice(-49), newLog]); // Keep last 50 logs
    }, Math.max(100, 2000 - globalFrequency * 3.5)); // faster logging with higher frequency

    return () => clearInterval(interval);
  }, [isConsoleStreaming, globalFrequency, agents]);

  // Scroll terminal logs container to the bottom inside its own scrollable element
  useEffect(() => {
    if (consoleContainerRef.current) {
      consoleContainerRef.current.scrollTop = consoleContainerRef.current.scrollHeight;
    }
  }, [consoleLogs]);

  // Create customized logs on startup
  useEffect(() => {
    const startPhrases = [
      'SYSTEM DETECTED TOMATRIX CLOUD HOSTING INTERACTION LAYER',
      'PROTOCOL REGISTERED // ACTIVE CLIENT ACCESS CONFIGURED',
      'SUCCESSFULLY RESOLVED INGRESS AGENT PIPES ... STANDING BY',
    ];
    setConsoleLogs(startPhrases.map(p => `[${new Date().toISOString().slice(11, 19)}] [SYSTEM] ${p}`));
  }, []);

  const handleCreateAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgentName.trim()) {
      setFormError('Agent descriptor / name field cannot be empty.');
      return;
    }

    if (agents.length >= planLimits.maxAgents) {
      setFormError(`Subscription limit reached. Your current ${currentPlan.toUpperCase()} plan allows up to ${planLimits.maxAgents} active agents. Upgrade your plan below to unlock additional agency slots!`);
      return;
    }

    const newAgent: Agent = {
      id: `agent-${Date.now()}`,
      name: newAgentName.trim(),
      specialty: newAgentSpecialty,
      frequency: newAgentFreq,
      status: 'initializing',
      latency: parseFloat((planLimits.latency * (0.8 + Math.random() * 0.4)).toFixed(5)),
      throughput: Math.floor(newAgentFreq * 0.15),
      deployedAt: new Date().toISOString(),
    };

    setAgents((prev) => [...prev, newAgent]);
    
    // Add custom log lines for deployment steps
    const ts = new Date().toISOString().slice(11, 19);
    setConsoleLogs((prev) => [
      ...prev,
      `[${ts}] [SYSTEM] SPAWNING NEURAL PROCESS FOR AGENT [${newAgent.name.toUpperCase()}]`,
      `[${ts}] [SYSTEM] VECTORING HARMONICS @ ${newAgent.frequency} HZ USING SPECIALITY: ${newAgent.specialty.toUpperCase()}`,
    ]);

    // Transition state from initializing to synced after 2s
    setTimeout(() => {
      setAgents((currentAgents) =>
        currentAgents.map((a) =>
          a.id === newAgent.id ? { ...a, status: 'synced' } : a
        )
      );
      const syncTs = new Date().toISOString().slice(11, 19);
      setConsoleLogs((prev) => [
        ...prev,
        `[${syncTs}] [${newAgent.name.toUpperCase().replace(/\s+/g, '-')}] SYNCHRONIZED SUCCESSFULLY WITH AGENTX CONFIGURATION GRIDS`,
      ]);
    }, 2000);

    // Reset Form
    setNewAgentName('');
    setNewAgentFreq(200);
    setFormError(null);
  };

  const handleDeleteAgent = (id: string, name: string) => {
    setAgents((prev) => prev.filter((a) => a.id !== id));
    const ts = new Date().toISOString().slice(11, 19);
    setConsoleLogs((prev) => [
      ...prev,
      `[${ts}] [SYSTEM] TERMINATED PROCESS CONNECTION FOR AGENT OVERSEER [${name.toUpperCase()}]`,
    ]);
  };

  const getSpecialtyBadgeColor = (specialty: string) => {
    switch (specialty) {
      case 'synthesis': return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      case 'security': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'memory': return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      default: return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    }
  };

  // Math calculated stats
  const averageLatency = agents.length > 0
    ? (agents.reduce((sum, a) => sum + a.latency, 0) / agents.length).toFixed(4)
    : planLimits.latency.toFixed(4);

  const totalThroughput = agents.reduce((sum, a) => sum + a.throughput, 0) * (globalFrequency / 100);

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-8 text-left">
      {/* Top Simulated Stat Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Cpu className="w-16 h-16 text-white" />
          </div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Workspace Processing Speed</span>
          <div className="flex items-baseline gap-2 mt-4">
            <span className="text-3xl md:text-4xl font-serif text-white font-bold">{globalFrequency}</span>
            <span className="text-xs font-mono text-zinc-500 font-semibold">Hz</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 mt-2 flex items-center gap-1 font-semibold">
            Plan Speed Limit: {planLimits.maxFrequency} Hz
          </span>
        </div>

        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Wifi className="w-16 h-16 text-white" />
          </div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Average Task Delay</span>
          <div className="flex items-baseline gap-2 mt-4">
            <span className="text-3xl md:text-4xl font-serif text-white font-bold">{averageLatency}</span>
            <span className="text-xs font-mono text-zinc-500 font-semibold">ms</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-400 mt-2">
            Delay optimized for {currentPlan.toUpperCase()} plan
          </span>
        </div>

        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <HardDrive className="w-16 h-16 text-white" />
          </div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Active System Throughput</span>
          <div className="flex items-baseline gap-2 mt-4">
            <span className="text-3xl md:text-4xl font-serif text-white font-bold">{totalThroughput.toFixed(0)}</span>
            <span className="text-xs font-mono text-zinc-500 font-semibold">syncs/s</span>
          </div>
          <span className="text-[10px] font-mono text-purple-400 mt-2">
            Processing active agent requests
          </span>
        </div>

        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="text-5xl font-extrabold text-white">400+</span>
          </div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Active Deployed Agents</span>
          <div className="flex items-baseline gap-2 mt-4">
            <span className="text-3xl md:text-4xl font-serif text-white font-bold">{agents.length}</span>
            <span className="text-xs font-mono text-zinc-500 font-semibold">/ {planLimits.maxAgents === 999 ? 'Unlimited' : planLimits.maxAgents} active</span>
          </div>
          <span className="text-[10px] font-mono text-blue-400 mt-2">
            Enabled on {currentPlan.toUpperCase()} plan
          </span>
        </div>
      </div>

      {/* Main Grid: Control & Topology Map on left, agents list on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Hand Area: Interactive Map and Tuning Controls */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <TopologyMap
            frequency={globalFrequency}
            onSelectNode={(node) => setSelectedNode(node)}
          />

          {/* Speed tuning slider card */}
          <div className="glass-card rounded-2xl p-6 flex flex-col border-white/5">
            <h4 className="font-serif text-lg text-white mb-2 font-semibold">Tweak Workspace Speed Limit</h4>
            <p className="text-xs text-zinc-400 mb-4 font-sans leading-relaxed">
              Drag the speed dial slider to accelerate agent execution, increase processing throughput, and speed up console operations in real-time.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs font-mono text-zinc-500">10 Hz</span>
              <input
                id="frequency-tuning-slider"
                type="range"
                min="10"
                max={planLimits.maxFrequency}
                value={globalFrequency}
                onChange={(e) => setGlobalFrequency(Number(e.target.value))}
                className="flex-1 accent-purple-500 bg-zinc-800 rounded-lg appearance-none h-2 cursor-pointer"
              />
              <span className="text-xs font-mono text-purple-400 font-bold">{globalFrequency} Hz</span>
            </div>
            {currentPlan === 'starter' && (
              <div className="mt-4 p-3 bg-purple-950/20 rounded-lg border border-purple-800/30 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-[11px] font-sans text-purple-300 font-semibold">Tuning Cap Triggered!</span>
                  <span className="text-[10px] text-zinc-400 leading-normal mt-0.5 font-sans">
                    Starter tier speed is limited to 100 Hz. Upgrade below to unlock up to 1000 Hz processing speeds on the Pro plan!
                  </span>
                  <button
                    onClick={onUpgradeRequest}
                    className="text-left text-[10px] text-[#8b5cf6] hover:underline font-bold mt-1 uppercase tracking-wider focus:outline-none"
                  >
                    Go Pro Neural now &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Hand Area: Custom Agent Deploys form & Active Node registries */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Agent Deployment Creator */}
          <div className="glass-card rounded-2xl p-6 border-white/5 flex flex-col">
            <h4 className="font-serif text-lg text-white font-semibold mb-1">Deploy New AI Agent Node</h4>
            <p className="text-xs text-zinc-400 mb-4 font-sans">Launch a new custom virtual assistant to monitor and process your workloads.</p>
            
            <form onSubmit={handleCreateAgent} className="space-y-4">
              <div>
                <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                  Agent Name / Label
                </label>
                <input
                  id="agent-name-input"
                  type="text"
                  placeholder="e.g. Support-Agent-Pro"
                  value={newAgentName}
                  onChange={(e) => setNewAgentName(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-purple-500/50 hover:border-white/20 transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                    Agent Main Specialty
                  </label>
                  <select
                    id="agent-specialty-select"
                    value={newAgentSpecialty}
                    onChange={(e) => setNewAgentSpecialty(e.target.value as any)}
                    className="w-full bg-[#141313] border border-white/15 rounded-lg px-3 py-2.5 text-xs text-zinc-300 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                  >
                    <option value="synthesis">Core Orchestrator</option>
                    <option value="security">Security Key Guardian</option>
                    <option value="memory">Database Memory</option>
                    <option value="speed">Low Latency Speed</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                    Agency Sync Speed (Hz)
                  </label>
                  <input
                    id="agent-hz-input"
                    type="number"
                    min="50"
                    max={planLimits.maxFrequency}
                    value={newAgentFreq}
                    onChange={(e) => setNewAgentFreq(Number(e.target.value))}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                    required
                  />
                </div>
              </div>

              {formError && (
                <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-lg flex items-start gap-2 text-red-400">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-red-200 leading-normal font-sans">{formError}</p>
                </div>
              )}

              <button
                id="btn-deploy-agent-submit"
                type="submit"
                className="w-full py-3 rounded-full bg-white text-[#0a0a0b] font-mono text-[11px] font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 shadow-[0_0_20px_rgba(255,255,255,0.1)] cursor-pointer font-semibold"
              >
                <Plus className="w-3.5 h-3.5" /> Launch Agent Process
              </button>
            </form>
          </div>

          {/* Active Agents list */}
          <div className="glass-card rounded-2xl p-6 border-white/5 flex flex-col flex-1 min-h-[300px]">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-serif text-lg text-white font-semibold">Active Deployed Agents</h4>
              <span className="font-mono text-[10px] text-zinc-505 uppercase">
                {agents.length} Deployed
              </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[320px]">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="bg-black/20 border border-white/5 p-3 rounded-lg flex items-center justify-between hover:border-white/10 transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        agent.status === 'synced' ? 'bg-emerald-400' :
                        agent.status === 'initializing' ? 'bg-amber-400 animate-pulse' :
                        'bg-zinc-500'
                      }`} />
                      <span className="font-mono text-xs text-white font-medium">{agent.name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className={`px-1.5 py-0.5 rounded-full border text-[9px] font-mono capitalize ${getSpecialtyBadgeColor(agent.specialty)}`}>
                        {agent.specialty}
                      </span>
                      <span className="font-mono text-zinc-500">{agent.frequency} Hz</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right font-mono text-[10px] text-zinc-400 flex flex-col">
                      <span>{agent.latency} ms</span>
                      <span className="text-zinc-500">{agent.throughput} syncs</span>
                    </div>

                    <button
                      id={`btn-delete-agent-${agent.id}`}
                      onClick={() => handleDeleteAgent(agent.id, agent.name)}
                      className="text-zinc-500 hover:text-red-400 p-1 rounded hover:bg-white/5 transition-colors focus:outline-none"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {agents.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <span className="text-xs text-zinc-500 font-mono">No active AI agents deployed. Start by deploying one using the form above!</span>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Embedded Terminal Live Logs Viewer */}
      <div className="glass-card rounded-2xl border-white/5 overflow-hidden flex flex-col">
        <div className="bg-black/40 px-5 py-3 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 block"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 block"></span>
            </div>
            <span className="font-mono text-xs text-zinc-400 ml-2">Console // AgentX Neural Synchronization Streams</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-toggle-stream"
              onClick={() => setIsConsoleStreaming(!isConsoleStreaming)}
              className="p-1 px-3 bg-zinc-800 text-[10px] font-mono text-zinc-300 rounded hover:bg-zinc-700 transition flex items-center gap-1.5 cursor-pointer focus:outline-none"
            >
              {isConsoleStreaming ? (
                <>
                  <Pause className="w-3 h-3 text-amber-400" /> PAUSE TELEMETRY
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-emerald-400" /> STREAM LIVE
                </>
              )}
            </button>
            <button
              id="btn-clear-logs"
              onClick={() => setConsoleLogs([])}
              className="p-1 px-3 bg-zinc-850 text-[10px] font-mono text-zinc-400 rounded hover:bg-zinc-800 hover:text-white transition cursor-pointer focus:outline-none"
            >
              CLEAR
            </button>
          </div>
        </div>

        <div 
          ref={consoleContainerRef}
          className="p-4 bg-black/90 font-mono text-[10.5px] text-[#c8c6c7] leading-relaxed overflow-y-auto max-h-[220px] min-h-[140px] whitespace-pre-wrap text-left antialiased"
        >
          {consoleLogs.map((log, index) => (
            <div
              key={index}
              className={`hover:bg-white/5 px-2 py-0.5 rounded transition ${
                log.includes('[SYSTEM]') ? 'text-[#8b5cf6]' :
                log.includes('SUCCESS') ? 'text-emerald-400' :
                'text-[#e5e2e1]'
              }`}
            >
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
