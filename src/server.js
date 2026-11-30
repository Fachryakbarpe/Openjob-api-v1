import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const host = process.env.HOST || 'localhost';
const port = Number(process.env.PORT) || 3000;

app.listen(port, host, () => {
  console.log(`Server berjalan pada http://${host}:${port}`);
});