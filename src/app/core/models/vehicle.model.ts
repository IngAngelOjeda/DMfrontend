export interface Vehicle {
  id: number;
  brand: string;
  model: string;
  plate: string;
  yearModel: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface VehicleRequestDTO {
  brand: string;
  model: string;
  plate: string;
  yearModel: number;
}

export interface VehicleUpdateRequestDTO {
  brand?: string;
  model?: string;
  plate?: string;
  yearModel?: number;
  active?: boolean;
}