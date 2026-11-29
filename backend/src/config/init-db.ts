import 'dotenv/config';
import { db, dbPath } from './db.js';

console.log(`Banco criado/verificado em ${dbPath}`);
db.close();