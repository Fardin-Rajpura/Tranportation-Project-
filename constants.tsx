
import { Truck, StorageTank, Trip, Notification } from './types';

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Low Fuel Alert',
    message: 'Truck T-102 (TX-8812) has critical fuel level (12%).',
    type: 'warning',
    timestamp: '10 mins ago',
    read: false
  },
  {
    id: '2',
    title: 'Storage Critical',
    message: 'South Depot 2 (TANK-B2) is at critical level (12%).',
    type: 'error',
    timestamp: '25 mins ago',
    read: false
  },
  {
    id: '3',
    title: 'Trip Completed',
    message: 'Trip TRIP-402 has been successfully delivered.',
    type: 'success',
    timestamp: '1 hour ago',
    read: true
  }
];

export const MOCK_TRUCKS: Truck[] = [
  { id: 'T-101', plate: 'NY-4492', model: 'Volvo FH16', driver: 'John Doe', status: 'Active', fuelLevel: 85 },
  { id: 'T-102', plate: 'TX-8812', model: 'Scania R500', driver: 'Mike Ross', status: 'In Maintenance', fuelLevel: 12 },
  { id: 'T-103', plate: 'CA-1022', model: 'Mercedes Actros', driver: 'Sarah Connor', status: 'Active', fuelLevel: 92 },
  { id: 'T-104', plate: 'FL-3301', model: 'Kenworth T680', driver: 'Peter Parker', status: 'Active', fuelLevel: 45 },
];

export const MOCK_TANKS: StorageTank[] = [
  { id: 'TANK-A1', name: 'West Wing Main', material: 'Premium Diesel', capacity: 50000, currentLevel: 32500, status: 'Normal', pricePerLiter: 1.45 },
  { id: 'TANK-B2', name: 'South Depot 2', material: 'Crude Oil', capacity: 100000, currentLevel: 12000, status: 'Critical', pricePerLiter: 0.95 },
  { id: 'TANK-C3', name: 'Refinery Link', material: 'Chemical Solvent X', capacity: 25000, currentLevel: 18000, status: 'Normal', pricePerLiter: 4.20 },
  { id: 'TANK-D4', name: 'Aux Storage', material: 'Jet Fuel A1', capacity: 80000, currentLevel: 25000, status: 'Low', pricePerLiter: 2.10 },
];

export const MOCK_TRIPS: Trip[] = [
  { id: 'TRIP-400', origin: 'Houston Port', destination: 'Dallas Hub', driver: 'John Doe', truck: 'T-101', material: 'Premium Diesel', status: 'In Progress', eta: '14:30' },
  { id: 'TRIP-401', origin: 'Long Beach Terminal', destination: 'Phoenix Storage', driver: 'Sarah Connor', truck: 'T-103', material: 'Chemical Solvent X', status: 'Started', eta: '18:15' },
  { id: 'TRIP-402', origin: 'Bayonne Refinery', destination: 'Newark Depot', driver: 'Peter Parker', truck: 'T-104', material: 'Jet Fuel A1', status: 'Delivered', eta: 'Completed' },
];

export const LOGO = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-indigo-500">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
