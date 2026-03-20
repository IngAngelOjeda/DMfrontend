export type SessionStatus = 'OPEN' | 'CLOSED' | 'CANCELLED';

export interface Session {
  id: number;
  driverId: number;
  driverFullName: string;
  vehicleId: number;
  vehiclePlate: string;
  platformId: number;
  platformName: string;
  startTime: string;
  endTime?: string;
  initialMileage: number;
  finalMileage?: number;
  initialFuelLevel: number;
  finalFuelLevel?: number;
  notes?: string;
  status: SessionStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OpenSessionRequestDTO {
  driverId: number;
  vehicleId: number;
  platformId: number;
  startTime: string;
  initialMileage: number;
  initialFuelLevel?: number;
  notes?: string;
}

export interface CloseSessionRequestDTO {
  endTime: string;
  finalMileage: number;
  finalFuelLevel?: number;
  notes?: string;
}