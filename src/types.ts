export interface Agent {
  id: string;
  name: string;
  specialty: 'synthesis' | 'security' | 'memory' | 'speed';
  frequency: number; // in Hz
  status: 'active' | 'synced' | 'initializing' | 'offline';
  latency: number; // in ms
  throughput: number; // logs per sec
  deployedAt: string;
}

export interface SecurityRecord {
  id: string;
  label: string;
  encryptedHash: string;
  algorithm: string;
  timestamp: string;
  securityLevel: 'Standard' | 'Post-Quantum' | 'Vault-Max';
}

export interface TopologyNode {
  id: string;
  label: string;
  x: number;
  y: number;
  type: 'core' | 'vault' | 'memory' | 'speed';
  status: 'online' | 'syncing' | 'idle';
}

export interface SystemStats {
  activeFrequency: number; // in Hz
  syncRate: number; // percentage
  connectedNodes: number;
  quantumEntropy: number;
}
