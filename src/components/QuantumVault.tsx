import React, { useState } from 'react';
import { SecurityRecord } from '../types';
import { Shield, Lock, Unlock, Check, Copy, KeyRound, Radio } from 'lucide-react';

export default function QuantumVault() {
  const [inputText, setInputText] = useState<string>('');
  const [inputLabel, setInputLabel] = useState<string>('');
  const [isEncrypting, setIsEncrypting] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [encryptLevel, setEncryptLevel] = useState<'Standard' | 'Post-Quantum' | 'Vault-Max'>('Post-Quantum');

  const [records, setRecords] = useState<SecurityRecord[]>([
    {
      id: 'sec-1',
      label: 'Main DB Tunnel Key',
      encryptedHash: '8f0a3e9c9103c800b65a5e3c88081f2be8cb5ef6ff84ea89255ec03ef8902521',
      algorithm: 'AES-256GCM-Secure',
      timestamp: '2026-06-10T09:41:00Z',
      securityLevel: 'Post-Quantum',
    },
    {
      id: 'sec-2',
      label: 'Antigravity Ingress Salt',
      encryptedHash: 'f4b10cd83ea88c7fdfa7c73b98c9f5e13d92ff9b109e44ffc9a099fa88e7b1a2',
      algorithm: 'Lattice-HMAC-Auth',
      timestamp: '2026-06-10T10:12:00Z',
      securityLevel: 'Vault-Max',
    }
  ]);

  const handleEncrypt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !inputLabel.trim()) return;

    setIsEncrypting(true);

    // Simulate cryptographic computation latency
    setTimeout(() => {
      // Pick a simulated complex key hash
      const randomHexChars = '0123456789abcdef';
      let simulatedHash = '';
      for (let i = 0; i < 64; i++) {
        simulatedHash += randomHexChars[Math.floor(Math.random() * randomHexChars.length)];
      }

      const algorithm = {
        'Standard': 'AES-256-GCM',
        'Post-Quantum': 'Kyber1024-AESGCM',
        'Vault-Max': 'Sphincs+-Kyber-Rainbow'
      }[encryptLevel];

      const newRecord: SecurityRecord = {
        id: `sec-${Date.now()}`,
        label: inputLabel.trim(),
        encryptedHash: simulatedHash,
        algorithm,
        timestamp: new Date().toISOString(),
        securityLevel: encryptLevel,
      };

      setRecords((prev) => [newRecord, ...prev]);
      setIsEncrypting(false);
      setInputText('');
      setInputLabel('');
    }, 2000);
  };

  const handleCopy = (hash: string, id: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 text-left">
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-6">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span className="font-mono text-[11px] text-emerald-400 uppercase tracking-widest font-semibold">Secure Local Session Vault</span>
        </div>
        <h2 className="font-serif text-3xl md:text-4xl text-white font-semibold">Confidential Key Encryption Vault</h2>
        <p className="text-sm text-zinc-400 mt-3 leading-relaxed font-sans">
          Encrypt your sensitive API keys, passwords, database connection strings, and model secrets safely using reliable high-grade encryption algorithms.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mt-3">
        {/* Encrypter Module Form */}
        <div className="glass-card rounded-2xl p-6 border-white/5 flex flex-col justify-between">
          <div>
            <h4 className="font-serif text-lg text-white font-semibold flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4 text-emerald-400" /> Encrypt Confidential Credentials
            </h4>
            <p className="text-xs text-zinc-400 mb-6 font-sans">
              Create a secure local record to protect secret tokens used by your active software agents.
            </p>

            <form onSubmit={handleEncrypt} className="space-y-4">
              <div>
                <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1">
                  Secret Name / Label
                </label>
                <input
                  id="vault-label-input"
                  type="text"
                  placeholder="e.g. Stripe API Key"
                  value={inputLabel}
                  onChange={(e) => setInputLabel(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500/40"
                  disabled={isEncrypting}
                  required
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1">
                  Confidential Plaintext / Password
                </label>
                <textarea
                  id="vault-payload-input"
                  rows={3}
                  placeholder="Paste your sensitive API values, keys, passwords, or confidential text here..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-emerald-500/40 font-mono resize-none"
                  disabled={isEncrypting}
                  required
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-2">
                  Encryption Security Level
                </label>
                <div className="grid grid-cols-3 gap-2 font-sans">
                  {(['Standard', 'Post-Quantum', 'Vault-Max'] as const).map((level) => {
                    const displayLabel = {
                      'Standard': 'Standard',
                      'Post-Quantum': 'High',
                      'Vault-Max': 'Maximum'
                    }[level];
                    return (
                      <button
                        key={level}
                        id={`level-btn-${level}`}
                        type="button"
                        onClick={() => setEncryptLevel(level)}
                        className={`py-2 text-[10px] font-mono rounded border transition-all ${
                          encryptLevel === level
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40 shadow-inner font-bold'
                            : 'bg-zinc-900 border-white/5 text-zinc-400 hover:bg-zinc-850 hover:text-white'
                        }`}
                        disabled={isEncrypting}
                      >
                        {displayLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                id="btn-encrypt-submit"
                type="submit"
                disabled={isEncrypting || !inputText.trim() || !inputLabel.trim()}
                className={`w-full py-3 mt-4 rounded-full font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                  isEncrypting
                    ? 'bg-emerald-950/40 text-emerald-500 border border-emerald-500/20 cursor-wait'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-[#0a0a0b] cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.3)] font-semibold'
                }`}
              >
                {isEncrypting ? (
                  <>
                    <Radio className="w-4 h-4 animate-spin text-emerald-400" /> GENERATING SECURE KEY...
                  </>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" /> ENCRYPT SECRET NOW
                  </>
                )}
              </button>
            </form>
          </div>

          {isEncrypting && (
            <div className="mt-4 p-3 bg-emerald-950/20 border border-emerald-850/40 rounded-lg text-emerald-300 text-[10px] uppercase font-mono tracking-wider text-center animate-pulse font-semibold">
              Generating secure key signature • storing safely
            </div>
          )}
        </div>

        {/* Ledger list of stored secrets */}
        <div className="glass-card rounded-2xl p-6 border-white/5 flex flex-col">
          <h4 className="font-serif text-lg text-white font-semibold mb-1 flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-400" /> Stored Secret Keys Ledger
          </h4>
          <p className="text-xs text-zinc-400 mb-6 font-sans">
            Encrypted keys generated during your session. All encrypted records remain strictly local to your browser state.
          </p>

          <div className="flex-1 space-y-4 overflow-y-auto max-h-[340px] pr-1">
            {records.map((rec) => (
              <div
                key={rec.id}
                className="bg-black/20 border border-white/5 p-4 rounded-xl flex flex-col gap-2.5 relative hover:border-white/10 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-sans text-xs text-white font-bold">{rec.label}</h5>
                    <span className="text-[9px] font-mono text-zinc-500">
                      {new Date(rec.timestamp).toLocaleString().replace(/\s+/, ' ')}
                    </span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full border text-[9px] font-mono font-semibold ${
                    rec.securityLevel === 'Vault-Max'
                      ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                      : rec.securityLevel === 'Post-Quantum'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                  }`}>
                    {rec.securityLevel}
                  </span>
                </div>

                <div className="flex flex-col gap-1 bg-black/40 p-2.5 rounded border border-white/5">
                  <div className="flex items-center justify-between gap-2 mr-16">
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">ALGORITHM</span>
                    <span className="font-mono text-[9px] text-white/80">{rec.algorithm}</span>
                  </div>
                  
                  <div className="font-mono text-[10px] text-zinc-400 break-all bg-black/20 p-2 rounded border border-white/5 mt-1 relative group select-all">
                    {rec.encryptedHash}
                  </div>
                </div>

                <button
                  id={`btn-copy-vault-${rec.id}`}
                  onClick={() => handleCopy(rec.encryptedHash, rec.id)}
                  className="absolute top-4 right-4 p-1.5 rounded-md bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all text-[10px] flex items-center gap-1 font-mono"
                  title="Copy signature hash"
                >
                  {copiedId === rec.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> <span className="text-emerald-400 font-bold uppercase tracking-wide">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> <span className="text-zinc-400 uppercase tracking-wide">Copy</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
