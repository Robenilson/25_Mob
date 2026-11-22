// src/services/serviceUser.ts
import * as Crypto from 'expo-crypto';
import { getDatabase } from '../database/database';
import type { User, UserRole, Cadastro } from '../types';

// ---------------------------------------------------------------------------
// HELPERS
// ---------------------------------------------------------------------------

/**
 * Shape que vem do banco: `User` SEM `password` (nunca é gravado em texto puro),
 * mas COM `password_hash` (coluna separada).
 */
type UserRow = Omit<User, 'password'> & { password_hash?: string | null };

async function hashPassword(password: string): Promise<string> {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    password
  );
}

/**
 * Converte row do banco → `User`.
 * Como `User extends Cadastro`, o campo `password` é obrigatório,
 * mas o banco NÃO devolve a senha pura. Preenchemos com string vazia.
 */
function toUser(row: UserRow): User {
  const { password_hash, ...rest } = row;
  return { ...rest, password: '' } as User;
}

// ---------------------------------------------------------------------------
// CREATE — recebe Cadastro (com password), devolve User
// ---------------------------------------------------------------------------
export async function createUser(data: Cadastro): Promise<User> {
  const { password, ...rest } = data;

  if (!password || password.length < 6) {
    throw new Error('A senha deve ter pelo menos 6 caracteres.');
  }

  const db = await getDatabase();

  const exists = await db.getFirstAsync<{ id: string }>(
    'SELECT id FROM users WHERE email = ? OR phone = ?',
    rest.email,
    rest.phone
  );
  if (exists) {
    throw new Error('E-mail ou telefone já cadastrado.');
  }

  const passwordHash = await hashPassword(password);

  // ✅ newUser inclui `password` para satisfazer `User extends Cadastro`.
  //    O valor só existe em memória — o que vai pro banco é `passwordHash`.
  const newUser: User = {
    ...rest,
    password,
    id: String(Date.now()),
    name: rest.name.trim(),
    surname: rest.surname.trim(),
    email: rest.email.trim().toLowerCase(),
    phone: rest.phone.trim(),
    role: rest.role ?? null,
  };

  await db.runAsync(
    `INSERT INTO users (id, name, surname, email, phone, cpf, birthDate, gender, role, password_hash)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    newUser.id,
    newUser.name,
    newUser.surname,
    newUser.email,
    newUser.phone,
    newUser.cpf,
    newUser.birthDate,
    newUser.gender,
    newUser.role,
    passwordHash        // ← grava HASH, não `newUser.password`
  );

  return newUser;
}

// ---------------------------------------------------------------------------
// READ — autenticação por e-mail + senha
// ---------------------------------------------------------------------------
export async function authenticateUser(
  email: string,
  password: string
): Promise<User | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<UserRow>(
    'SELECT * FROM users WHERE email = ?',
    email.trim().toLowerCase()
  );

  if (!row || !row.password_hash) return null;

  const passwordHash = await hashPassword(password);
  if (row.password_hash !== passwordHash) return null;

  return toUser(row);
}

// ---------------------------------------------------------------------------
// READ — por e-mail
// ---------------------------------------------------------------------------
export async function findUserByEmail(email: string): Promise<User | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<UserRow>(
    'SELECT * FROM users WHERE email = ?',
    email.trim().toLowerCase()
  );
  return row ? toUser(row) : null;
}

// ---------------------------------------------------------------------------
// READ — lista
// ---------------------------------------------------------------------------
export async function listUsers(): Promise<User[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<UserRow>('SELECT * FROM users');
  return rows.map(toUser);
}

// ---------------------------------------------------------------------------
// UPDATE — role
// ---------------------------------------------------------------------------
export async function updateUserRole(
  id: string,
  role: UserRole
): Promise<User> {
  const db = await getDatabase();
  await db.runAsync('UPDATE users SET role = ? WHERE id = ?', role, id);

  const updated = await db.getFirstAsync<UserRow>(
    'SELECT * FROM users WHERE id = ?',
    id
  );
  if (!updated) throw new Error('Usuário não encontrado após atualização.');
  return toUser(updated);
}

// ---------------------------------------------------------------------------
// UPDATE — senha (fluxo "esqueci minha senha")
// ---------------------------------------------------------------------------
export async function updateUserPassword(
  id: string,
  newPassword: string
): Promise<void> {
  if (!newPassword || newPassword.length < 6) {
    throw new Error('A senha deve ter pelo menos 6 caracteres.');
  }
  const db = await getDatabase();
  const passwordHash = await hashPassword(newPassword);
  await db.runAsync(
    'UPDATE users SET password_hash = ? WHERE id = ?',
    passwordHash,
    id
  );
}

// ---------------------------------------------------------------------------
// UPDATE — dados do perfil (nome, e-mail, telefone, etc.)
// Não mexe em `password_hash` — isso é fluxo separado (updateUserPassword).
// ---------------------------------------------------------------------------
export async function updateUser(
  id: string,
  data: Partial<Omit<Cadastro, 'password'>>
): Promise<User> {
  const db = await getDatabase();

  // Normaliza campos que têm regra própria
  const normalized: Partial<Omit<Cadastro, 'password'>> = { ...data };
  if (normalized.name !== undefined) normalized.name = normalized.name.trim();
  if (normalized.surname !== undefined)
    normalized.surname = normalized.surname.trim();
  if (normalized.email !== undefined)
    normalized.email = normalized.email.trim().toLowerCase();
  if (normalized.phone !== undefined)
    normalized.phone = normalized.phone.trim();

  // Unicidade de e-mail/telefone (ignorando o próprio usuário)
  if (normalized.email || normalized.phone) {
    const dup = await db.getFirstAsync<{ id: string }>(
      'SELECT id FROM users WHERE (email = ? OR phone = ?) AND id != ?',
      normalized.email ?? '',
      normalized.phone ?? '',
      id
    );
    if (dup) throw new Error('E-mail ou telefone já cadastrado.');
  }

  // Monta SET dinamicamente apenas com campos enviados
  const allowed = [
    'name',
    'surname',
    'email',
    'phone',
    'cpf',
    'birthDate',
    'gender',
    'role',
  ] as const;

  const setClauses: string[] = [];
  const values: any[] = [];

  for (const key of allowed) {
    const value = (normalized as any)[key];
    if (value !== undefined) {
      setClauses.push(`${key} = ?`);
      values.push(value);
    }
  }

  if (setClauses.length === 0) {
    throw new Error('Nenhum campo para atualizar.');
  }

  values.push(id);

  await db.runAsync(
    `UPDATE users SET ${setClauses.join(', ')} WHERE id = ?`,
    ...values
  );

  const updated = await db.getFirstAsync<UserRow>(
    'SELECT * FROM users WHERE id = ?',
    id
  );
  if (!updated) throw new Error('Usuário não encontrado após atualização.');

  return toUser(updated);
}
// ---------------------------------------------------------------------------
// READ — por id
// ---------------------------------------------------------------------------
export async function findUserById(id: string): Promise<User | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<UserRow>(
    'SELECT * FROM users WHERE id = ?',
    id
  );
  return row ? toUser(row) : null;
}

// ---------------------------------------------------------------------------
// DELETE
// ---------------------------------------------------------------------------
export async function deleteUser(id: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM users WHERE id = ?', id);
}