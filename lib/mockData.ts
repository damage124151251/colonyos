export interface ColonyStats {
  totalAnts: number;
  workers: number;
  soldiers: number;
  queens: number;
  larvae: number;
  eggs: number;
  colonyAge: number;
  healthScore: number;
}

export interface EnvironmentData {
  temperature: number;
  humidity: number;
  lightLevel: number;
  soilMoisture: number;
  airQuality: number;
  co2Level: number;
}

export interface SensorStatus {
  id: string;
  name: string;
  type: 'temperature' | 'humidity' | 'camera' | 'motion' | 'light';
  status: 'online' | 'offline';
  lastReading: string;
  value?: number;
}

export interface ColonyEvent {
  id: string;
  type: 'activity' | 'alert' | 'milestone' | 'observation';
  icon: string;
  message: string;
  timestamp: string;
  importance: 'normal' | 'important' | 'positive';
}

export interface AIObservation {
  id: string;
  category: 'behavior' | 'health' | 'population' | 'environment' | 'prediction';
  observation: string;
  confidence: number;
  timestamp: string;
}

export interface Chamber {
  id: string;
  name: string;
  type: 'queen' | 'nursery' | 'food' | 'waste' | 'tunnel' | 'entrance';
  population: number;
  activity: 'high' | 'medium' | 'low';
}

// Colony Statistics
export const mockColonyStats: ColonyStats = {
  totalAnts: 2847,
  workers: 2650,
  soldiers: 180,
  queens: 1,
  larvae: 312,
  eggs: 89,
  colonyAge: 147,
  healthScore: 94,
};

// Environment Data
export const mockEnvironment: EnvironmentData = {
  temperature: 26.5,
  humidity: 72,
  lightLevel: 15,
  soilMoisture: 65,
  airQuality: 98,
  co2Level: 420,
};

// Sensor Status
export const mockSensors: SensorStatus[] = [
  { id: 's1', name: 'Main Camera', type: 'camera', status: 'online', lastReading: '2 sec ago' },
  { id: 's2', name: 'Temp Sensor A', type: 'temperature', status: 'online', lastReading: '5 sec ago', value: 26.5 },
  { id: 's3', name: 'Temp Sensor B', type: 'temperature', status: 'online', lastReading: '5 sec ago', value: 25.8 },
  { id: 's4', name: 'Humidity Sensor', type: 'humidity', status: 'online', lastReading: '10 sec ago', value: 72 },
  { id: 's5', name: 'Motion Detector', type: 'motion', status: 'online', lastReading: '1 sec ago' },
  { id: 's6', name: 'IR Camera', type: 'camera', status: 'online', lastReading: '2 sec ago' },
  { id: 's7', name: 'Light Sensor', type: 'light', status: 'offline', lastReading: '5 min ago', value: 0 },
];

// Colony Events
export const mockEvents: ColonyEvent[] = [
  { id: 'e1', type: 'observation', icon: '🐜', message: 'High activity detected near food chamber', timestamp: new Date().toISOString(), importance: 'normal' },
  { id: 'e2', type: 'milestone', icon: '🎉', message: 'Colony reached 2800+ population!', timestamp: new Date(Date.now() - 300000).toISOString(), importance: 'positive' },
  { id: 'e3', type: 'alert', icon: '⚠️', message: 'Humidity dropped below 70% briefly', timestamp: new Date(Date.now() - 600000).toISOString(), importance: 'important' },
  { id: 'e4', type: 'activity', icon: '🏗️', message: 'New tunnel construction observed in sector B', timestamp: new Date(Date.now() - 900000).toISOString(), importance: 'normal' },
  { id: 'e5', type: 'observation', icon: '👑', message: 'Queen spotted in nursery chamber', timestamp: new Date(Date.now() - 1200000).toISOString(), importance: 'positive' },
];

// AI Observations
export const mockAIObservations: AIObservation[] = [
  { id: 'o1', category: 'behavior', observation: 'Foraging patterns indicate colony is preparing for expansion. Worker activity increased 23% in last hour.', confidence: 87, timestamp: new Date().toISOString() },
  { id: 'o2', category: 'health', observation: 'Colony health optimal. No signs of disease or parasites detected in visual analysis.', confidence: 94, timestamp: new Date(Date.now() - 300000).toISOString() },
  { id: 'o3', category: 'population', observation: 'Estimated 45 new workers emerged today. Growth rate consistent with healthy colony.', confidence: 78, timestamp: new Date(Date.now() - 600000).toISOString() },
];

// Chambers
export const mockChambers: Chamber[] = [
  { id: 'c1', name: 'Queen Chamber', type: 'queen', population: 1, activity: 'medium' },
  { id: 'c2', name: 'Nursery A', type: 'nursery', population: 89, activity: 'high' },
  { id: 'c3', name: 'Nursery B', type: 'nursery', population: 67, activity: 'high' },
  { id: 'c4', name: 'Food Storage', type: 'food', population: 234, activity: 'high' },
  { id: 'c5', name: 'Waste Chamber', type: 'waste', population: 12, activity: 'low' },
  { id: 'c6', name: 'Main Entrance', type: 'entrance', population: 156, activity: 'high' },
];

// Activity messages for simulation
export const activityMessages = [
  { icon: '🐜', message: 'Worker ant carrying food to storage', importance: 'normal' as const },
  { icon: '🔄', message: 'Shift change detected at entrance', importance: 'normal' as const },
  { icon: '🏗️', message: 'Tunnel maintenance in progress', importance: 'normal' as const },
  { icon: '🥚', message: 'New eggs detected in nursery', importance: 'positive' as const },
  { icon: '👑', message: 'Queen is laying eggs', importance: 'positive' as const },
  { icon: '⚔️', message: 'Soldier ants patrolling perimeter', importance: 'normal' as const },
  { icon: '🍃', message: 'Foragers returning with food', importance: 'normal' as const },
  { icon: '🐛', message: 'Larvae being fed by workers', importance: 'normal' as const },
  { icon: '⚠️', message: 'Unusual movement pattern detected', importance: 'important' as const },
  { icon: '📊', message: 'Activity spike in food chamber', importance: 'normal' as const },
];

// AI observation templates
export const aiObservationTemplates = [
  { category: 'behavior' as const, templates: [
    'Foraging activity has increased by {percent}% in the last hour',
    'Detected synchronized movement pattern suggesting colony-wide communication',
    'Workers are prioritizing nursery over food storage currently',
    'Unusual clustering behavior near sector {sector} - monitoring',
  ]},
  { category: 'health' as const, templates: [
    'All visible ants showing healthy movement patterns',
    'No signs of fungal infection detected in visual scan',
    'Colony stress indicators within normal parameters',
    'Queen appears healthy and active based on movement analysis',
  ]},
  { category: 'population' as const, templates: [
    'Estimated {count} new workers emerged in past 24 hours',
    'Population density optimal for current chamber configuration',
    'Larva-to-worker conversion rate: {percent}%',
    'Worker-to-soldier ratio maintaining at healthy levels',
  ]},
  { category: 'environment' as const, templates: [
    'Temperature gradient optimal for brood development',
    'Humidity levels perfect for egg viability',
    'Recommending slight humidity increase for optimal conditions',
    'Light cycle maintaining proper day/night simulation',
  ]},
  { category: 'prediction' as const, templates: [
    'Colony expansion likely within next {days} days',
    'Food stores sufficient for approximately {days} days',
    'New chamber construction predicted in sector {sector}',
    'Population projected to reach {count} within 2 weeks',
  ]},
];
