import express from 'express';
import cors from 'cors';

import plataformaRoutes from './routes/PlataformaRoutes.js';
import { erroMiddleware } from './middlewares/erroMiddleware.js';

export const app = express();

app.use(cors());
app.use(express.json());

// Rotas
app.use('/plataformas', plataformaRoutes);


app.use(erroMiddleware);