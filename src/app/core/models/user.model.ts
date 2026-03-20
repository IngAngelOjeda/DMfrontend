export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  documentNumber: string;
  enabled: boolean;
}

export interface UserPageResponse {
  users: User[];
  page: number;
  totalPages: number;
  totalElements: number;
}

export interface UserRequestDTO {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  documentNumber: string;
  password: string;
  role: UserRole;
}

export interface UserUpdateRequestDTO {
  email?: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

export type UserRole = 'ADMIN' | 'USER' | 'COMMERCIAL' | 'AUDITOR' | 'CASHIER' | 'MANAGER' | 'SELLER';