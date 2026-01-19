'use client';

import { useState, useEffect } from 'react';
import { AIObservation, aiObservationTemplates } from '@/lib/mockData';

export function AIObservations() {
  const [observations, setObservations] = useState<AIObservation[]>([]);

  // Generate AI observations
  useEffect(() => {
    const generateObservation = () => {
      const category = aiObservationTemplates[Math.floor(Math.random() * aiObservationTemplates.length)];
      let template = category.templates[Math.floor(Math.random() * category.templates.length)];

      // Replace placeholders
      template = template
        .replace('{percent}', String(Math.floor(Math.random() * 30) + 10))
        .replace('{count}', String(Math.floor(Math.random() * 100) + 20))
        .replace('{sector}', ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)])
        .replace('{days}', String(Math.floor(Math.random() * 14) + 3));

      return {
        id: Date.now().toString(),
        category: category.category,
        observation: template,
        confidence: Math.floor(Math.random() * 25) + 75,
        timestamp: new Date().toISOString(),
      };
    };

    // Initial observations
    setObservations([generateObservation(), generateObservation(), generateObservation()]);

    const interval = setInterval(() => {
      setObservations(prev => [generateObservation(), ...prev].slice(0, 6));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'behavior': return '🔍';
      case 'health': return '💚';
      case 'population': return '📈';
      case 'environment': return '🌡️';
      case 'prediction': return '🔮';
      default: return '🤖';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'behavior': return 'border-[#3B82F6]/50 bg-[#3B82F6]/10';
      case 'health': return 'border-[#22C55E]/50 bg-[#22C55E]/10';
      case 'population': return 'border-[#D97706]/50 bg-[#D97706]/10';
      case 'environment': return 'border-[#8B5CF6]/50 bg-[#8B5CF6]/10';
      case 'prediction': return 'border-[#EC4899]/50 bg-[#EC4899]/10';
      default: return 'border-gray-500/50 bg-gray-500/10';
    }
  };

  return (
    <div className="colony-card p-6">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-[#D97706]">🤖</span> AI Observations
      </h3>

      <div className="space-y-3">
        {observations.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-3xl mb-2">🔍</div>
            <p className="text-sm">AI is analyzing the colony...</p>
          </div>
        ) : (
          observations.map((obs, i) => (
            <div
              key={obs.id}
              className={`p-4 rounded-lg border ${getCategoryColor(obs.category)} animate-slide-up`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{getCategoryIcon(obs.category)}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase text-gray-400">{obs.category}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">{obs.confidence}% confidence</span>
                  </div>
                  <p className="text-sm text-white">{obs.observation}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(obs.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* AI Status */}
      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">AI Analysis Engine</span>
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-[#D97706] rounded-full animate-pulse" />
              <div className="w-2 h-2 bg-[#EA580C] rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
              <div className="w-2 h-2 bg-[#F59E0B] rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
            </div>
            <span className="text-[#D97706]">Processing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
