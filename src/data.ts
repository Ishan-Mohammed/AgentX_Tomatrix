import { Agent, TopologyNode } from './types';

export const INITIAL_AGENTS: Agent[] = [
  {
    id: 'agent-1',
    name: 'Core Agent A',
    specialty: 'synthesis',
    frequency: 450,
    status: 'synced',
    latency: 0.002,
    throughput: 124,
    deployedAt: '2026-06-10T10:00:00Z',
  },
  {
    id: 'agent-2',
    name: 'Secure Vault Guardian',
    specialty: 'security',
    frequency: 800,
    status: 'synced',
    latency: 0.005,
    throughput: 95,
    deployedAt: '2026-06-10T10:15:00Z',
  },
  {
    id: 'agent-3',
    name: 'Persistent Memory Block',
    specialty: 'memory',
    frequency: 120,
    status: 'active',
    latency: 0.012,
    throughput: 54,
    deployedAt: '2026-06-10T10:20:00Z',
  },
];

export const INITIAL_NODES: TopologyNode[] = [
  { id: 'node-core', label: 'Primary Core Grid', x: 250, y: 150, type: 'core', status: 'online' },
  { id: 'node-vault', label: 'Secure Key Vault', x: 120, y: 70, type: 'vault', status: 'syncing' },
  { id: 'node-memory', label: 'Memory Database', x: 120, y: 230, type: 'memory', status: 'online' },
  { id: 'node-speed', label: 'Speed Governor', x: 380, y: 150, type: 'speed', status: 'idle' },
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    initials: 'JD',
    name: 'Julian Draxler',
    role: 'CTO, Nexus Corp',
    quote: '"AgentX did not just automate our workflow; it completely transformed how our team collaborates and solves real engineering problems."',
  },
  {
    id: 't-2',
    initials: 'SL',
    name: 'Sarah Linn',
    role: 'Principal Architect, Synthia',
    quote: '"The speed is incredible. Our automated tasks sync in milliseconds with zero delay. It is the future of productivity."',
  },
  {
    id: 't-3',
    initials: 'MK',
    name: 'Marcus Kane',
    role: 'Lead Developer, Orbit OS',
    quote: '"Managing multiple tasks used to be a nightmare of bugs. AgentX automated everything and kept our operations running smoothly."',
  },
];

export const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$0',
    frequencyLabel: 'Standard Sync Speed',
    features: ['1 Active Smart Agent', '2GB Secure Database', 'General Community Support'],
    buttonText: 'Get Started Free',
    limits: { maxAgents: 1, maxFrequency: 100, latency: 0.012 },
  },
  {
    id: 'pro',
    name: 'Professional',
    price: '$99',
    frequencyLabel: 'High Speed Channel',
    features: ['Up to 10 Active Agents', 'Automated Workflows', 'Priority Supports', 'Full Dashboard API Access'],
    buttonText: 'Upgrade to Professional',
    popular: true,
    limits: { maxAgents: 10, maxFrequency: 1000, latency: 0.002 }, // Note: kept original logic limits but we'll use actual state
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    frequencyLabel: 'Maximum Custom Sync',
    features: ['Unlimited Active Agents', 'Dedicated Cloud Cluster', '24/7 Dedicated Support', 'Custom Cryptography Options'],
    buttonText: 'Contact Our Experts',
    limits: { maxAgents: 999, maxFrequency: 5000, latency: 0.0005 },
  },
];

export const SIMULATED_LOG_PHRASES = [
  'INITIALIZING AGENT WORKSPACE PROTOCOLS',
  'ESTABLISHING SECURE CONNECTION TO ACTIVE SYSTEM ENGINE',
  'DATABASE VAULT ENCRYPTION KEY RESOLVED SUCCESSFULLY',
  'AUTOMATED WORKFLOW INTEGRATED AND RUNNING SAFELY',
  'CLEANING TRANSACTION STORAGE MEMORY BANK',
  'SYNCHRONIZING SYSTEM PERFORMANCE RUNS',
  'EXECUTION SPEED EXCEEDS BASICAL GATEWAYS BY 12X',
  'UPDATING HISTORY EVENT LOGS RECORD SECURABLE',
  'CLIENT CONNECTIVITY SYNCED SUCCESSFULLY',
  'MODEL PIPELINE COMPILING SECURED DATA RECORDS',
  'VIRTUAL AI AGENTS PERFORMING SCHEDULED TASKS',
];
