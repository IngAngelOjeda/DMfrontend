export interface Platform {
  id: number;
  name: string;
  description: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PlatformRequestDTO {
  name: string;
  description?: string;
}

export interface PlatformUpdateRequestDTO {
  name?: string;
  description?: string;
  active?: boolean;
}