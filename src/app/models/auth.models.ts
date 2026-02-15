export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    name?: string;
    role: 'ADMIN' | 'USER';
    phone?: string;
    createdAt?: string;
    updatedAt?: string;
  };
}

export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'ADMIN' | 'USER';
  phone?: string;
  status?: 'active' | 'blocked' | 'pending';
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthError {
  message: string;
  statusCode?: number;
}
