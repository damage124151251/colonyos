'use client';

import { useState, useEffect } from 'react';
import { EnvironmentData, mockEnvironment, mockSensors } from '@/lib/mockData';

export function EnvironmentPanel() {
  const [env, setEnv] = useState<EnvironmentData>(mockEnvironment);

  // Simulate sensor readings
  useEffect(() => {
    const interval = setInterval(() => {
      setEnv(prev => ({
        temperature: Math.round((prev.temperature + (Math.random() - 0.5) * 0.5) * 10) / 10,
        humidity: Math.round(Math.max(60, Math.min(80, prev.humidity + (Math.random() - 0.5) * 2))),
        lightLevel: Math.round(Math.max(0, Math.min(100, prev.lightLevel + (Math.random() - 0.5) * 5))),
        soilMoisture: Math.round(Math.max(50, Math.min(80, prev.soilMoisture + (Math.random() - 0.5) * 2))),
        airQuality: Math.round(Math.max(90, Math.min(100, prev.airQuality + (Math.random() - 0.5)))),
        co2Level: Math.round(prev.co2Level + (Math.random() - 0.5) * 10),
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getTemperatureColor = (temp: number) => {
    if (temp < 24) return '#3B82F6';
    if (temp <= 28) return '#22C55E';
    return '#EF4444';
  };

  const getHumidityColor = (hum: number) => {
    if (hum < 65) return '#EF4444';
    if (hum <= 75) return '#22C55E';
    return '#3B82F6';
  };

  return (
    <div className="colony-card p-6">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-[#D97706]">🌡️</span> Environment
      </h3>

      {/* Main Readings */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Temperature */}
        <div className="stat-display">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">🌡️</span>
            <span className="text-xs text-gray-400">Temperature</span>
          </div>
          <div className="text-3xl font-bold" style={{ color: getTemperatureColor(env.temperature) }}>
            {env.temperature}°C
          </div>
          <div className="text-xs text-gray-500 mt-1">Optimal: 24-28°C</div>
        </div>

        {/* Humidity */}
        <div className="stat-display">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl">💧</span>
            <span className="text-xs text-gray-400">Humidity</span>
          </div>
          <div className="text-3xl font-bold" style={{ color: getHumidityColor(env.humidity) }}>
            {env.humidity}%
          </div>
          <div className="text-xs text-gray-500 mt-1">Optimal: 65-75%</div>
        </div>
      </div>

      {/* Secondary Readings */}
      <div className="space-y-3">
        {/* Light Level */}
        <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
          <div className="flex items-center gap-2">
            <span>💡</span>
            <span className="text-sm text-gray-300">Light Level</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 sensor-bar">
              <div
                className="sensor-bar-fill bg-[#FBBF24]"
                style={{ width: `${env.lightLevel}%` }}
              />
            </div>
            <span className="text-sm text-[#FBBF24] font-bold w-12 text-right">{env.lightLevel}%</span>
          </div>
        </div>

        {/* Soil Moisture */}
        <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
          <div className="flex items-center gap-2">
            <span>🌱</span>
            <span className="text-sm text-gray-300">Soil Moisture</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 sensor-bar">
              <div
                className="sensor-bar-fill bg-[#22C55E]"
                style={{ width: `${env.soilMoisture}%` }}
              />
            </div>
            <span className="text-sm text-[#22C55E] font-bold w-12 text-right">{env.soilMoisture}%</span>
          </div>
        </div>

        {/* Air Quality */}
        <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
          <div className="flex items-center gap-2">
            <span>🌬️</span>
            <span className="text-sm text-gray-300">Air Quality</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 sensor-bar">
              <div
                className="sensor-bar-fill bg-[#3B82F6]"
                style={{ width: `${env.airQuality}%` }}
              />
            </div>
            <span className="text-sm text-[#3B82F6] font-bold w-12 text-right">{env.airQuality}%</span>
          </div>
        </div>

        {/* CO2 Level */}
        <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
          <div className="flex items-center gap-2">
            <span>💨</span>
            <span className="text-sm text-gray-300">CO₂ Level</span>
          </div>
          <span className="text-sm text-gray-400 font-bold">{env.co2Level} ppm</span>
        </div>
      </div>

      {/* Sensor Status */}
      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="text-xs text-gray-400 mb-2">Sensor Status</div>
        <div className="flex flex-wrap gap-2">
          {mockSensors.slice(0, 4).map(sensor => (
            <div key={sensor.id} className="flex items-center gap-1 text-xs bg-black/20 px-2 py-1 rounded">
              <span className={`sensor-status ${sensor.status}`} />
              <span className="text-gray-400">{sensor.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
