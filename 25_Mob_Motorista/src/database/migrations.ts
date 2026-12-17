// src/database/migrations.ts
import { getDatabase } from './database';

// 1. Aumentamos a versão para 2, indicando que o schema mudou
const DATABASE_VERSION = 2; 

export const initializeDatabase = async () => {
  const db = await getDatabase();

  // Habilita o modo WAL para melhor performance
  await db.execAsync('PRAGMA journal_mode = WAL;');

  const result = await db.getFirstAsync<{ user_version: number }>(
    'PRAGMA user_version'
  );
  
  // Usamos 'let' em vez de 'const' para podermos atualizar o valor no decorrer das migrações
  let currentVersion = result?.user_version ?? 0;

  if (currentVersion >= DATABASE_VERSION) {
    return; // Schema já está atualizado
  }

  // =========================================================================
  // MIGRAÇÃO 0 -> 1: Criação inicial da tabela (apenas para instalações novas)
  // =========================================================================
  if (currentVersion === 0) {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY NOT NULL,
        name TEXT NOT NULL,
        surname TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        phone TEXT NOT NULL UNIQUE,
        cpf TEXT NOT NULL,
        birthDate TEXT NOT NULL,
        gender TEXT,
        role TEXT
      );
    `);
    
    // Atualiza a variável para indicar que agora estamos na versão 1
    currentVersion = 1; 
  }

  // =========================================================================
  // MIGRAÇÃO 1 -> 2: Adicionando a coluna de senha
  // =========================================================================
  if (currentVersion === 1) {
    // O ALTER TABLE adiciona a coluna sem apagar os dados existentes.
    // Como instalações novas caíram no bloco acima (currentVersion virou 1),
    // elas também passarão por aqui e criarão a coluna.
    await db.execAsync(`
      ALTER TABLE users ADD COLUMN password_hash TEXT;
    `);
    
    currentVersion = 2;
  }

  // =========================================================================
  // Finalização: Atualiza a versão do schema para a versão mais recente
  // =========================================================================
  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
};