// src/types/user.ts
// ============================================================================
// Modelo de usuário persistido.
// Herda todos os campos do formulário de cadastro + id do banco.
// ============================================================================
import type { Cadastro } from './cadastro';

/**
 * Usuário já cadastrado no banco.
 * `User` = dados do formulário (`Cadastro`) + identificador gerado.
 */
export interface User extends Cadastro {
  id: string;
}