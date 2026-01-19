'use client';

import { useState, useEffect } from 'react';
import { ColonyStats as ColonyStatsType, mockColonyStats } from '@/lib/mockData';

export function ColonyStats() {
  const [stats, setStats] = useState<ColonyStatsType>(mockColonyStats);

  // Simulate population changes
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalAnts: prev.totalAnts + Math.floor(Math.random() * 3) - 1,
        workers: prev.workers + Math.floor(Math.random() * 2),
        larvae: Math.max(0, prev.larvae + Math.floor(Math.random() * 5) - 2),
        eggs: Math.max(0, prev.eggs + Math.floor(Math.random() * 3) - 1),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="colony-card p-6">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-[#D97706]">📊</span> Colony Statistics
      </h3>

      {/* Main Population */}
      <div className="stat-display mb-4">
        <div className="text-center">
          <div className="text-4xl font-bold colony-gradient-text">
            {stats.totalAnts.toLocaleString()}
          </div>
          <div className="text-sm text-gray-400">Total Population</div>
        </div>
      </div>

      {/* Population Breakdown */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="stat-display text-center">
          <div className="text-2xl font-bold text-[#D97706]">{stats.workers.toLocaleString()}</div>
          <div className="text-xs text-gray-400">Workers</div>
        </div>
        <div className="stat-display text-center">
          <div className="text-2xl font-bold text-[#EA580C]">{stats.soldiers}</div>
          <div className="text-xs text-gray-400">Soldiers</div>
        </div>
        <div className="stat-display text-center">
          <div className="text-2xl font-bold text-[#F59E0B]">{stats.larvae}</div>
          <div className="text-xs text-gray-400">Larvae</div>
        </div>
        <div className="stat-display text-center">
          <div className="text-2xl font-bold text-[#FBBF24]">{stats.eggs}</div>
          <div className="text-xs text-gray-400">Eggs</div>
        </div>
      </div>

      {/* Queen Status */}
      <div className="bg-gradient-to-r from-[#D97706]/20 to-[#F59E0B]/20 rounded-lg p-4 border border-[#D97706]/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">👑</span>
            <div>
              <div className="font-bold text-white">Queen</div>
              <div className="text-xs text-gray-400">Status: Active & Healthy</div>
            </div>
          </div>
          <div className="queen-badge">
            <span>♕</span> ROYALTY
          </div>
        </div>
      </div>

      {/* Health & Age */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="stat-display">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">Colony Health</span>
            <span className="text-[#22C55E] font-bold">{stats.healthScore}%</span>
          </div>
          <div className="sensor-bar">
            <div
              className="sensor-bar-fill bg-gradient-to-r from-[#22C55E] to-[#4ADE80]"
              style={{ width: `${stats.healthScore}%` }}
            />
          </div>
        </div>
        <div className="stat-display">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">Colony Age</span>
            <span className="text-[#D97706] font-bold">{stats.colonyAge} days</span>
          </div>
          <div className="text-xs text-gray-500">
            Est. {Math.floor(stats.colonyAge / 30)} months old
          </div>
        </div>
      </div>
    </div>
  );
}
