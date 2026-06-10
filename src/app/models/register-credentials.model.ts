import { AuthCredentials } from './auth-credentials.model';

export interface RegisterCredentials extends AuthCredentials {
  fullname: string;
  email: string;
  role: string;
  confirmPassword: string;
}
