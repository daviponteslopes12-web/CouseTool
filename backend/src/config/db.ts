import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = process.env.DB_PATH ?? './coursetool.db';


// Conecta com banco, passamos o caminho do arquivo criado
export const db = new Database(dbPath);

// ON DELETE CASCADE só funciona com esta pragma ligada
db.pragma('foreign_keys = ON');

// Caminho do arquivo schema.sql
const schemaPath = path.join(__dirname, '..', '..', '..', 'database', 'schema.sql');

// Leitura do arquivo e execução do schema
const schema = fs.readFileSync(schemaPath, 'utf8');
db.exec(schema);

export { dbPath };