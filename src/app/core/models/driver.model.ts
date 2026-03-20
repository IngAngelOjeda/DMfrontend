export interface Driver {
  id: number;
  firstName: string;
  lastName: string;
  documentNumber: string;
  phone: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DriverRequestDTO {
  firstName: string;
  lastName: string;
  documentNumber?: string;
  phone?: string;
}

export interface DriverUpdateRequestDTO {
  firstName?: string;
  lastName?: string;
  documentNumber?: string;
  phone?: string;
  active?: boolean;
}