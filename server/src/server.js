import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/db.js';

const port = Number(process.env.PORT) || 5050;
const host = process.env.HOST || '127.0.0.1';
try {
  await connectDatabase();
  const server = app.listen(port, host);
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  console.log(`DevContext API listening on http://${host}:${port}`);
} catch (error) {
  console.error('Unable to start DevContext API:', error.message);
  process.exit(1);
}
