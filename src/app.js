import express from 'express';
import routes from './routes/index.js';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Todas as rotas da API começam com /api/v1
app.use('/api/v1', routes);

// 404
app.use((req, res) => res.status(404).json({ error: 'Rota não encontrada' }));

export default app;
