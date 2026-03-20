const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load .env from project root
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const apiUrl = process.env.API_URL || 'http://localhost:8088/api';
const isProd = process.env.NODE_ENV === 'production';

const content = `// ⚠️  Auto-generado por scripts/set-env.js — no editar manualmente.
// Modificá el archivo .env en la raíz del proyecto.
export const environment = {
  production: ${isProd},
  apiUrl: '${apiUrl}',
};
`;

const outPath = path.resolve(__dirname, '../src/environments/environment.ts');
fs.writeFileSync(outPath, content);
console.log(`✅  environment.ts generado — API: ${apiUrl}`);
