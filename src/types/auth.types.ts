export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  name: string;
  email: string;
  role?: string;
}
