'use client';

import Image from 'next/image';
import { mockColonyStats, mockSensors } from '@/lib/mockData';

export function Header() {
  const onlineSensors = mockSensors.filter(s => s.status === 'online').length;

  return (
    <header className="border-b border-[#D97706]/30 bg-gradient-to-r from-[#0F0A07] via-[#1C1410] to-[#0F0A07]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Logo & Title */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-lg overflow-hidden border-2 border-[#D97706] shadow-lg shadow-[#D97706]/20">
                <Image
                  src="/logo.png"
                  alt="ColonyOS"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold colony-gradient-text">
                ColonyOS
              </h1>
              <p className="text-xs text-gray-400">
                Ant Colony Monitoring System
              </p>
            </div>
          </div>

          {/* Status Bar */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            {/* Live Status */}
            <div className="live-badge">
              LIVE
            </div>

            {/* Population */}
            <div className="bg-black/30 px-4 py-2 rounded-lg border border-[#D97706]/30">
              <span className="text-[#D97706] font-bold">{mockColonyStats.totalAnts.toLocaleString()}</span>
              <span className="text-gray-400 text-sm ml-1">ants</span>
            </div>

            {/* Health Score */}
            <div className="bg-black/30 px-4 py-2 rounded-lg border border-[#22C55E]/30">
              <span className="text-[#22C55E] font-bold">{mockColonyStats.healthScore}%</span>
              <span className="text-gray-400 text-sm ml-1">health</span>
            </div>

            {/* Sensors */}
            <div className="bg-black/30 px-4 py-2 rounded-lg border border-[#D97706]/30 hidden md:flex items-center gap-2">
              <span className="sensor-status online" />
              <span className="text-white font-bold">{onlineSensors}/{mockSensors.length}</span>
              <span className="text-gray-400 text-sm">sensors</span>
            </div>

            {/* Colony Age */}
            <div className="bg-black/30 px-4 py-2 rounded-lg border border-[#D97706]/30 hidden lg:block">
              <span className="text-gray-400 text-sm">Day </span>
              <span className="text-[#D97706] font-bold">{mockColonyStats.colonyAge}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
