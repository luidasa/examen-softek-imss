import { AuthCredentials } from './auth-credentials.model';

export interface RegisterCredentials extends AuthCredentials {
  nombre: string;
  confirmPassword: string;
}
