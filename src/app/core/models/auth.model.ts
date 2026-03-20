export interface AuthRequestDTO {
  username: string;
  password: string;
}

export interface AuthResponseDTO {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  refresh_expires_in: number;
  token_type: string;
}

export interface RefreshTokenRequestDTO {
  refreshToken: string;
}

export interface LogoutRequestDTO {
  refreshToken: string;
}

export interface RegisterRequestDTO {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  documentNumber: string;
  password: string;
}
