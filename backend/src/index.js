import dotenv from "dotenv";
dotenv.config();
import express from 'express';

import cors from 'cors';
import bodyParser from 'body-parser';
import chatRoutes from './routes/chatRoutes.js';
import ingestRoutes from './routes/ingestRoutes.js';
import { initRedis } from './services/redisService.js';



const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));

// redis init
await initRedis(process.env.REDIS_URL);

app.use('/api/chat', chatRoutes);
app.use('/api/ingest', ingestRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
