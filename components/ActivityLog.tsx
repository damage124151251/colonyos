'use client';

import { useState, useEffect } from 'react';
import { ColonyEvent, mockEvents, activityMessages } from '@/lib/mockData';

export function ActivityLog() {
  const [events, setEvents] = useState<ColonyEvent[]>(mockEvents);

  // Simulate new events
  useEffect(() => {
    const interval = setInterval(() => {
      const randomActivity = activityMessages[Math.floor(Math.random() * activityMessages.length)];
      const newEvent: ColonyEvent = {
        id: Date.now().toString(),
        type: 'activity',
        icon: randomActivity.icon,
        message: randomActivity.message,
        timestamp: new Date().toISOString(),
        importance: randomActivity.importance,
      };
      setEvents(prev => [newEvent, ...prev].slice(0, 15));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getTimeAgo = (timestamp: string) => {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="colony-card p-6">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-[#D97706]">📋</span> Activity Log
      </h3>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {events.map((event, i) => (
          <div
            key={event.id}
            className={`activity-item ${event.importance} animate-slide-up`}
            style={{ animationDelay: `${i * 30}ms` }}
          >
            <div className="flex items-start gap-3">
              <span className="text-xl">{event.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white">{event.message}</p>
                <p className="text-xs text-gray-500 mt-1">{getTimeAgo(event.timestamp)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Activity Summary */}
      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex justify-between text-xs text-gray-400">
          <span>Events in last hour: <span className="text-white font-bold">{Math.floor(Math.random() * 50) + 30}</span></span>
          <span>Activity level: <span className="text-[#22C55E] font-bold">High</span></span>
        </div>
      </div>
    </div>
  );
}
