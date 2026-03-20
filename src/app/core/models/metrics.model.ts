export interface TopVehicle {
  vehicleId: number;
  plate: string;
  brand: string;
  model: string;
  kilometers: number;
}

export interface TopDriver {
  driverId: number;
  fullName: string;
  kilometers: number;
}

export interface PlatformStat {
  platformId: number;
  platformName: string;
  sessionCount: number;
  totalKilometers: number;
}

export interface DashboardMetrics {
  totalSessions: number;
  openSessions: number;
  closedSessions: number;
  cancelledSessions: number;
  totalKilometers: number;
  totalVehicles: number;
  totalDrivers: number;
  topVehiclesByKilometers: TopVehicle[];
  topDriversByKilometers: TopDriver[];
  sessionsByPlatform: PlatformStat[];
}
