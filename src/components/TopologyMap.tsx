import React, { useState, useEffect } from 'react';
import { TopologyNode } from '../types';
import { INITIAL_NODES } from '../data';
import { Activity, Radio, Database, Shield } from 'lucide-react';

interface TopologyMapProps {
  onSelectNode: (node: TopologyNode) => void;
  frequency: number;
}

export default function TopologyMap({ onSelectNode, frequency }: TopologyMapProps) {
  const [nodes, setNodes] = useState<TopologyNode[]>(INITIAL_NODES);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [pulseOffset, setPulseOffset] = useState(0);

  // Animate connection pulse offsets based on current frequency speed
  useEffect(() => {
    const speed = Math.max(2, Math.floor(20 - (frequency / 60))); // higher frequency -> faster pulse speed
    const interval = setInterval(() => {
      setPulseOffset((prev) => (prev + 1) % 40);
    }, speed);

    return () => clearInterval(interval);
  }, [frequency]);

  // Simulate periodic node state updates
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes((prevNodes) =>
        prevNodes.map((node) => {
          if (Math.random() > 0.7) {
            const statuses: ('online' | 'syncing' | 'idle')[] = ['online', 'syncing', 'idle'];
            const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
            return { ...node, status: newStatus };
          }
          return node;
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleNodeClick = (node: TopologyNode) => {
    setSelectedNodeId(node.id);
    onSelectNode(node);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'core': return <Radio className="w-5 h-5 text-purple-400" />;
      case 'vault': return <Shield className="w-5 h-5 text-emerald-400" />;
      case 'memory': return <Database className="w-5 h-5 text-blue-400" />;
      default: return <Activity className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="w-full h-full min-h-[350px] relative rounded-2xl glass-card overflow-hidden flex flex-col p-6">
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <h4 className="font-mono text-xs text-white/90 uppercase tracking-widest">Neural Chain Topology Map</h4>
        </div>
        <span className="font-mono text-[10px] text-zinc-400 bg-white/5 px-2 py-0.5 rounded-full">
          SYNC SPEED: {(frequency / 10).toFixed(1)} FPS
        </span>
      </div>

      <div className="flex-1 relative min-h-[220px] bg-black/30 rounded-xl border border-white/5 flex items-center justify-center">
        {/* Connection Paths */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {/* Main Core to Vault Line */}
          <path
            d="M 250,150 L 120,70"
            stroke="rgba(139, 92, 246, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="6,4"
            fill="none"
          />
          {/* Main Core to Memory Line */}
          <path
            d="M 250,150 L 120,230"
            stroke="rgba(59, 130, 246, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="6,4"
            fill="none"
          />
          {/* Speed Node to Core Line */}
          <path
            d="M 380,150 L 250,150"
            stroke="rgba(16, 185, 129, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="6,4"
            fill="none"
          />

          {/* Glowing Animated Pulses */}
          <circle
            cx={250 + (120 - 250) * (pulseOffset / 40)}
            cy={150 + (70 - 150) * (pulseOffset / 40)}
            r="4"
            className="fill-purple-400 filter drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]"
          />
          <circle
            cx={250 + (120 - 250) * (pulseOffset / 40)}
            cy={150 + (230 - 150) * (pulseOffset / 40)}
            r="4"
            className="fill-blue-400 filter drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]"
          />
          <circle
            cx={380 + (250 - 380) * (pulseOffset / 40)}
            cy={150 + (150 - 150) * (pulseOffset / 40)}
            r="4"
            className="fill-emerald-400 filter drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]"
          />
        </svg>

        {/* Scalable Container for SVG-styled Absolute Nodes */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="relative w-full h-full max-w-[450px] max-h-[260px] mx-auto my-auto">
            {nodes.map((node) => {
              const isSelected = selectedNodeId === node.id || (!selectedNodeId && node.id === 'node-core');
              return (
                <button
                  key={node.id}
                  id={`node-target-${node.id}`}
                  onClick={() => handleNodeClick(node)}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-3 rounded-xl transition-all duration-300 z-10 flex flex-col items-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-purple-500/40 ${
                    isSelected
                      ? 'bg-purple-950/40 border border-purple-500/60 shadow-[0_0_20px_rgba(139,92,246,0.25)]'
                      : 'bg-zinc-900/80 hover:bg-zinc-900 border border-white/5 shadow-md'
                  }`}
                  style={{
                    left: `${(node.x / 480) * 100}%`,
                    top: `${(node.y / 280) * 100}%`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className={`flex h-1.5 w-1.5 rounded-full ${
                      node.status === 'online' ? 'bg-emerald-400' :
                      node.status === 'syncing' ? 'bg-purple-400 animate-pulse' :
                      'bg-zinc-500'
                    }`} />
                    <span className="font-mono text-[9px] uppercase tracking-wide text-zinc-400">
                      {node.status}
                    </span>
                  </div>
                  
                  <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center shadow-inner">
                    {getIcon(node.type)}
                  </div>
                  
                  <span className="font-mono text-[10px] text-white font-medium max-w-[100px] text-center truncate">
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 text-left">
        <div className="bg-white/5 border border-white/5 p-3 rounded-lg flex flex-col">
          <span className="font-mono text-[9px] text-zinc-500 tracking-wider font-semibold uppercase">Primary Gateway</span>
          <span className="font-mono text-xs text-white mt-1">ToMatrix-Ingress-14</span>
        </div>
        <div className="bg-white/5 border border-white/5 p-3 rounded-lg flex flex-col">
          <span className="font-mono text-[9px] text-zinc-500 tracking-wider font-semibold uppercase">Channel Protocol</span>
          <span className="font-mono text-xs text-emerald-400 mt-1 flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-emerald-400 inline-block animate-ping"></span>
            Post-Quantum AES-GCM
          </span>
        </div>
      </div>
    </div>
  );
}
