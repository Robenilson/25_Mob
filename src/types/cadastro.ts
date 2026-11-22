// src/types/cadastro.ts
import type { Genero } from './genero';
import type { UserRole } from './role';

export interface Cadastro {
  name: string;
  surname: string;
  email: string;
  phone: string;
  cpf: string;
  password: string;
  birthDate: string;
  gender: Genero | null;
  role: UserRole;
}

export const INITIAL_CADASTRO: Cadastro = {
  name: '',
  surname: '',
  password: '',
  email: '',
  phone: '',
  cpf: '',
  birthDate: '',
  gender: null,
  role: null,
};