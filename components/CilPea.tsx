import React, { useState, useEffect } from 'react';
import { Cpu, Lock, Unlock, Zap, Activity, ShieldAlert, Key, RefreshCw, Eye } from 'lucide-react';

// Types for BB84 Simulation
interface Qubit {
  id: number;
  aliceBit: 0 | 1;
  aliceBasis: '+' | 'x';
  eveBasis?: '+' | 'x';
  eveMeasuredBit?: 0 | 1;
  bobBasis: '+' | 'x';
  bobMeasuredBit: 0 | 1;
  basisMatch: boolean;
  bitMatch: boolean; // For error checking in sifted key
}

export const CilPea: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bb84' | 'molecular'>('bb84');
  
  // BB84 State
  const [qubitCount, setQubitCount] = useState(16);
  const [evePresent, setEvePresent] = useState(false);
  const [simulationData, setSimulationData] = useState<Qubit[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [siftedKey, setSiftedKey] = useState<string>('');
  const [qber, setQber] = useState<number>(0);
  const [finalKey, setFinalKey] = useState<string>('');

  const runSimulation = () => {
    setIsSimulating(true);
    setSiftedKey('');
    setFinalKey('');
    setQber(0);

    setTimeout(() => {
      const newBits: Qubit[] = [];
      let matchCount = 0;
      let errorCount = 0;
      let rawSiftedKey = '';

      for (let i = 0; i < qubitCount; i++) {
        // Alice Preparation
        const aliceBit = (Math.random() < 0.5 ? 0 : 1) as 0 | 1;
        const aliceBasis = Math.random() < 0.5 ? '+' : 'x';

        // Transmission & Eve
        let currentBit = aliceBit;
        let currentBasis = aliceBasis;
        let eveBasis: '+' | 'x' | undefined;
        let eveMeasuredBit: 0 | 1 | undefined;

        if (evePresent) {
          eveBasis = Math.random() < 0.5 ? '+' : 'x';
          // Eve measures
          if (eveBasis === currentBasis) {
            eveMeasuredBit = currentBit;
          } else {
            // Random result if bases don't match
            eveMeasuredBit = (Math.random() < 0.5 ? 0 : 1) as 0 | 1;
          }
          // Eve resends
          if (eveMeasuredBit !== undefined) {
             currentBit = eveMeasuredBit;
          }
          currentBasis = eveBasis;
        }

        // Bob Measurement
        const bobBasis = Math.random() < 0.5 ? '+' : 'x';
        let bobMeasuredBit: 0 | 1;

        if (bobBasis === currentBasis) {
          bobMeasuredBit = currentBit;
        } else {
          bobMeasuredBit = (Math.random() < 0.5 ? 0 : 1) as 0 | 1;
        }

        const basisMatch = aliceBasis === bobBasis;
        const bitMatch = aliceBit === bobMeasuredBit;

        if (basisMatch) {
          matchCount++;
          if (!bitMatch) errorCount++;
          rawSiftedKey += bobMeasuredBit;
        }

        newBits.push({
          id: i,
          aliceBit,
          aliceBasis,
          eveBasis,
          eveMeasuredBit,
          bobBasis,
          bobMeasuredBit,
          basisMatch,
          bitMatch
        });
      }

      setSimulationData(newBits);
      setSiftedKey(rawSiftedKey);
      setQber(matchCount > 0 ? (errorCount / matchCount) * 100 : 0);
      
      // Privacy Amplification (Simplified: just hashing if QBER is low enough)
      // In real BB84, we discard if QBER > ~11%
      const qberVal = matchCount > 0 ? (errorCount / matchCount) * 100 : 0;
      if (qberVal < 20 && rawSiftedKey.length > 0) {
        // Simple hash simulation for "Privacy Amplification"
        let hash = 0;
        for (let j = 0; j < rawSiftedKey.length; j++) {
          const char = rawSiftedKey.charCodeAt(j);
          hash = ((hash << 5) - hash) + char;
          hash |= 0;
        }
        setFinalKey(Math.abs(hash).toString(16).toUpperCase());
      } else {
        setFinalKey('FAILED: QBER TOO HIGH');
      }

      setIsSimulating(false);
    }, 800);
  };

  // Helper to render basis icons
  const renderBasis = (basis: '+' | 'x' | undefined) => {
    if (!basis) return <span className="text-gray-300">-</span>;
    return basis === '+' ? 
      <span className="text-blue-500 font-bold" title="Rectilinear (+)">+</span> : 
      <span className="text-purple-500 font-bold" title="Diagonal (x)">×</span>;
  };

  // Helper to render bits
  const renderBit = (bit: 0 | 1 | undefined) => {
    if (bit === undefined) return <span className="text-gray-300">-</span>;
    return <span className={`font-mono ${bit === 1 ? 'text-green-600 dark:text-cyber-green' : 'text-gray-500 dark:text-gray-400'}`}>{bit}</span>;
  };

  return (
    <section id="cilpea" className="py-20 bg-white dark:bg-cyber-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 mb-4 rounded-full bg-green-100 dark:bg-cyber-green/10 text-green-600 dark:text-cyber-green">
            <Cpu className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            CilPea Amazing Calculator
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Advanced Quantum Simulation & Molecular Analysis Tools
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8 border-b border-gray-200 dark:border-cyber-gray">
          <button
            onClick={() => setActiveTab('bb84')}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'bb84'
                ? 'border-green-600 dark:border-cyber-green text-green-600 dark:text-cyber-green'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            BB84 Quantum Key Distribution
          </button>
          <button
            onClick={() => setActiveTab('molecular')}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'molecular'
                ? 'border-green-600 dark:border-cyber-green text-green-600 dark:text-cyber-green'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            Molecular Simulation
          </button>
        </div>

        {activeTab === 'bb84' ? (
          <div className="space-y-8 animate-fade-in">
            {/* Controls */}
            <div className="bg-gray-50 dark:bg-cyber-dark p-6 rounded-xl border border-gray-200 dark:border-cyber-gray shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Qubits</label>
                    <select 
                      value={qubitCount} 
                      onChange={(e) => setQubitCount(Number(e.target.value))}
                      className="bg-white dark:bg-black border border-gray-300 dark:border-cyber-gray rounded-md px-3 py-2 text-sm focus:ring-green-500 focus:border-green-500 dark:text-white"
                    >
                      <option value="8">8 Qubits</option>
                      <option value="16">16 Qubits</option>
                      <option value="32">32 Qubits</option>
                      <option value="64">64 Qubits</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-5">
                    <button 
                      onClick={() => setEvePresent(!evePresent)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors border ${
                        evePresent 
                          ? 'bg-red-100 border-red-500 text-red-700 dark:bg-red-900/30 dark:text-red-400' 
                          : 'bg-gray-100 border-gray-300 text-gray-600 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300'
                      }`}
                    >
                      {evePresent ? <Eye className="w-4 h-4" /> : <ShieldAlert className="w-4 h-4" />}
                      Eve (Interceptor): {evePresent ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>

                <button
                  onClick={runSimulation}
                  disabled={isSimulating}
                  className="flex items-center gap-2 bg-green-600 dark:bg-cyber-green text-white dark:text-black font-bold py-2 px-6 rounded-md hover:bg-green-700 dark:hover:bg-white transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(0,255,65,0.3)]"
                >
                  {isSimulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Activity className="w-4 h-4" />}
                  Run BB84 Protocol
                </button>
              </div>
            </div>

            {/* Stats */}
            {simulationData.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-cyber-dark p-4 rounded-lg border border-gray-200 dark:border-cyber-gray">
                  <div className="text-sm text-gray-500 dark:text-gray-400">Sifted Key Length</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white font-mono">{siftedKey.length} bits</div>
                </div>
                <div className="bg-white dark:bg-cyber-dark p-4 rounded-lg border border-gray-200 dark:border-cyber-gray">
                  <div className="text-sm text-gray-500 dark:text-gray-400">QBER (Error Rate)</div>
                  <div className={`text-2xl font-bold font-mono ${qber > 0 ? 'text-red-500' : 'text-green-500'}`}>
                    {qber.toFixed(2)}%
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {evePresent ? "High error rate due to Eve's interference" : "Low error rate expected"}
                  </div>
                </div>
                <div className="bg-white dark:bg-cyber-dark p-4 rounded-lg border border-gray-200 dark:border-cyber-gray">
                  <div className="text-sm text-gray-500 dark:text-gray-400">Final Secure Key (Simulated)</div>
                  <div className="text-xl font-bold text-green-600 dark:text-cyber-green font-mono break-all">
                    {finalKey || '-'}
                  </div>
                </div>
              </div>
            )}

            {/* Visualization Grid */}
            {simulationData.length > 0 && (
              <div className="overflow-x-auto bg-white dark:bg-cyber-dark rounded-xl border border-gray-200 dark:border-cyber-gray shadow-inner">
                <div className="min-w-[800px] p-6">
                  <div className="grid gap-2" style={{ gridTemplateColumns: `150px repeat(${simulationData.length}, 1fr)` }}>
                    
                    {/* Alice */}
                    <div className="font-bold text-gray-700 dark:text-gray-300 flex items-center">Alice Bit</div>
                    {simulationData.map(q => <div key={q.id} className="text-center">{renderBit(q.aliceBit)}</div>)}

                    <div className="font-bold text-gray-700 dark:text-gray-300 flex items-center">Alice Basis</div>
                    {simulationData.map(q => <div key={q.id} className="text-center bg-blue-50 dark:bg-blue-900/20 rounded">{renderBasis(q.aliceBasis)}</div>)}

                    {/* Channel / Eve */}
                    <div className="h-4 col-span-full"></div>
                    
                    {evePresent && (
                      <>
                         <div className="font-bold text-red-600 dark:text-red-400 flex items-center"><Eye size={14} className="mr-1"/> Eve Basis</div>
                         {simulationData.map(q => <div key={q.id} className="text-center bg-red-50 dark:bg-red-900/10 rounded">{renderBasis(q.eveBasis)}</div>)}
                         
                         <div className="font-bold text-red-600 dark:text-red-400 flex items-center"><Eye size={14} className="mr-1"/> Eve Measure</div>
                         {simulationData.map(q => <div key={q.id} className="text-center">{renderBit(q.eveMeasuredBit)}</div>)}
                         <div className="h-4 col-span-full"></div>
                      </>
                    )}

                    {/* Bob */}
                    <div className="font-bold text-gray-700 dark:text-gray-300 flex items-center">Bob Basis</div>
                    {simulationData.map(q => <div key={q.id} className="text-center bg-purple-50 dark:bg-purple-900/20 rounded">{renderBasis(q.bobBasis)}</div>)}

                    <div className="font-bold text-gray-700 dark:text-gray-300 flex items-center">Bob Measure</div>
                    {simulationData.map(q => <div key={q.id} className="text-center">{renderBit(q.bobMeasuredBit)}</div>)}

                    {/* Results */}
                    <div className="h-4 col-span-full border-b border-gray-200 dark:border-cyber-gray mb-2"></div>

                    <div className="font-bold text-gray-900 dark:text-white flex items-center">Sifting</div>
                    {simulationData.map(q => (
                      <div key={q.id} className="text-center flex justify-center">
                        {q.basisMatch ? <Key size={14} className="text-yellow-500" /> : <span className="text-gray-200 dark:text-gray-700">·</span>}
                      </div>
                    ))}

                    <div className="font-bold text-gray-900 dark:text-white flex items-center">Key Bit</div>
                    {simulationData.map(q => (
                      <div key={q.id} className={`text-center font-bold font-mono ${q.basisMatch ? (q.bitMatch ? 'text-green-600 dark:text-cyber-green' : 'text-red-500') : 'text-transparent'}`}>
                        {q.basisMatch ? q.bobMeasuredBit : '.'}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-lg text-sm text-blue-800 dark:text-blue-200">
              <h4 className="font-bold mb-2 flex items-center gap-2"><Lock className="w-4 h-4"/> How BB84 Works:</h4>
              <ul className="list-disc ml-5 space-y-1">
                <li>Alice sends bits encoded in random bases (+ or x).</li>
                <li>Bob measures in random bases.</li>
                <li>If Eve intercepts, she must guess the basis, introducing a statistical error rate (~25%) if she guesses wrong.</li>
                <li>Alice and Bob publicly compare bases (Sifting) and keep bits where bases matched.</li>
                <li>High Error Rate (QBER) in sifted keys reveals Eve's presence.</li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-gray-50 dark:bg-cyber-dark rounded-xl border-dashed border-2 border-gray-300 dark:border-cyber-gray">
            <Activity className="w-16 h-16 text-gray-400 mb-4 animate-pulse" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Molecular Simulation</h3>
            <p className="text-gray-600 dark:text-gray-400 text-center max-w-md mb-6">
              Quantum Molecular Dynamics requires a connection to a high-performance Quantum Processing Unit (QPU).
            </p>
            <div className="flex gap-4">
              <button disabled className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-md cursor-not-allowed">
                Connect QPU (Offline)
              </button>
              <button disabled className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-400 rounded-md cursor-not-allowed">
                Load Molecule Data
              </button>
            </div>
            <p className="mt-4 text-xs text-green-600 dark:text-cyber-green">
              * System standing by for Quantum Hardware interface.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};