'use client';

import { Header } from '@/components/Header';
import { LiveStream } from '@/components/LiveStream';
import { ColonyStats } from '@/components/ColonyStats';
import { EnvironmentPanel } from '@/components/EnvironmentPanel';
import { ActivityLog } from '@/components/ActivityLog';
import { AIObservations } from '@/components/AIObservations';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0705]">
      <Header />

      <main className="container mx-auto px-4 py-6">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Live Stream */}
          <div className="lg:col-span-2">
            <LiveStream />

            {/* Environment Panel below stream on larger screens */}
            <div className="mt-6">
              <EnvironmentPanel />
            </div>
          </div>

          {/* Right Column - Stats & Info */}
          <div className="space-y-6">
            <ColonyStats />
            <AIObservations />
          </div>
        </div>

        {/* Bottom Section - Activity Log */}
        <div className="mt-6">
          <ActivityLog />
        </div>

        {/* Footer */}
        <footer className="mt-8 pb-6 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
            <span className="text-2xl">🐜</span>
            <span>ColonyOS - Ant Colony Monitoring System</span>
          </div>
          <p className="text-xs text-gray-600 mt-2">
            Powered by AI-driven colony analysis
          </p>
        </footer>
      </main>
    </div>
  );
}
