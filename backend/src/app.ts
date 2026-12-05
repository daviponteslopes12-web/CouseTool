import express from 'express';
import cors from 'cors';
import path from 'node:path';
import plataformaRoutes from './routes/PlataformaRoutes.js';
import cursoRoutes from "./routes/CursoRoutes.js";
import { erroMiddleware } from './middlewares/erroMiddleware.js';

export const app = express();

app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.resolve('uploads')));

// Rotas
app.use('/plataformas', plataformaRoutes);
app.use('/cursos', cursoRoutes);


app.use(erroMiddleware);