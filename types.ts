
export type UserRole = 'OWNER' | 'MANAGER' | 'DRIVER';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  company: string;
}

export interface Truck {
  id: string;
  plate: string;
  model: string;
  driver: string;
  status: 'Active' | 'In Maintenance' | 'Offline';
  fuelLevel: number;
}

export interface StorageTank {
  id: string;
  name: string;
  material: string;
  capacity: number;
  currentLevel: number;
  status: 'Normal' | 'Low' | 'Critical';
  pricePerLiter: number;
}

export interface Trip {
  id: string;
  origin: string;
  destination: string;
  driver: string;
  truck: string;
  material: string;
  status: 'Started' | 'In Progress' | 'Delivered' | 'Pending';
  eta: string;
}

export interface LoadingVerification {
  id: string;
  tripId: string;
  driverName: string;
  driverId: string;
  truckPlate: string;
  material: string;
  quantity: number;
  location: string;
  timestamp: string;
  meterPhoto?: string;
  loaderName: string;
  loaderId: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  remarks?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
}
