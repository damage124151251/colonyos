'use client';

import { useState } from 'react';

export function LiveStream() {
  const [viewers] = useState(Math.floor(Math.random() * 500) + 100);

  return (
    <div className="colony-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="text-[#D97706]">📹</span> Live Feed
        </h3>
        <div className="flex items-center gap-3">
          <div className="live-badge">LIVE</div>
          <div className="text-sm text-gray-400">
            <span className="text-white font-bold">{viewers}</span> watching
          </div>
        </div>
      </div>

      {/* Stream Container */}
      <div className="stream-container">
        {/* Placeholder for actual stream - would be iframe/video element */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2A1F1A] via-[#1C1410] to-[#0F0A07] flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4 ant-icon">🐜</div>
            <p className="text-gray-400 text-sm">Live stream will appear here</p>
            <p className="text-[#D97706] text-xs mt-2">Connect your camera to start streaming</p>
          </div>
        </div>

        {/* Stream Overlay */}
        <div className="stream-overlay">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm text-white">Camera 1 - Main View</span>
            </div>
            <div className="text-sm text-gray-400">
              1080p • 30fps
            </div>
          </div>
        </div>
      </div>

      {/* Camera Selection */}
      <div className="flex gap-2 mt-4">
        <button className="flex-1 py-2 bg-[#D97706]/20 text-[#D97706] rounded-lg text-sm font-bold border border-[#D97706]/30">
          📹 Main Camera
        </button>
        <button className="flex-1 py-2 bg-black/30 text-gray-400 rounded-lg text-sm border border-gray-700 hover:border-[#D97706]/30 transition-colors">
          🔴 IR Camera
        </button>
        <button className="flex-1 py-2 bg-black/30 text-gray-400 rounded-lg text-sm border border-gray-700 hover:border-[#D97706]/30 transition-colors">
          🔬 Macro Lens
        </button>
      </div>
    </div>
  );
}
