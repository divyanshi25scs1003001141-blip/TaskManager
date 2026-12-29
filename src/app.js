import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import tasks from './routes/tasks.js';
import { errorHandler } from './middleware/error.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: (process.env.CLIENT_URL || 'http://localhost:5173').split(',') }));
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/tasks', tasks);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use(errorHandler);
export default app;