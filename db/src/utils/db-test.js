import db from './database.js';

try {
  console.log('DB_HOST:', process.env.DB_HOST);
  console.log('DB_USER:', process.env.DB_USER);
  console.log('DB_NAME:', process.env.DB_NAME);

  const [rows] = await db.query('SELECT 1 AS ok');
  console.log('Query OK:', rows);
  process.exit(0);
} catch (e) {
  console.error('DB error full object:', e);
  console.error('DB error message:', e?.message);
  console.error('DB error code:', e?.code);
  console.error('DB error errno:', e?.errno);
  console.error('DB error sqlState:', e?.sqlState);
  process.exit(1);
}
