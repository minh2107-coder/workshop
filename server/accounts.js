import { mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

export function openAccounts(filename = process.env.WEBCRAFT_DB || join(homedir(), '.webcraft-workshop', 'accounts.sqlite')) {
  if (filename !== ':memory:') mkdirSync(dirname(filename), { recursive: true, mode: 0o700 })
  const db = new DatabaseSync(filename)
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS accounts (
      email TEXT PRIMARY KEY,
      salt TEXT NOT NULL,
      password_hash BLOB NOT NULL,
      role TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('client', 'admin'))
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      email TEXT NOT NULL REFERENCES accounts(email),
      expires INTEGER NOT NULL
    );
  `)
  return db
}

export function grantAdmin(db, email) {
  db.exec('BEGIN IMMEDIATE')
  try {
    const result = db.prepare("UPDATE accounts SET role = 'admin' WHERE email = ?").run(email.trim().toLowerCase())
    if (!result.changes) throw new Error('Chưa có tài khoản với email này.')
    db.prepare('DELETE FROM sessions WHERE email = ?').run(email.trim().toLowerCase())
    db.exec('COMMIT')
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}
