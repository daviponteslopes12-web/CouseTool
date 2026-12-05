import { Router } from 'express';
import { CursoController } from '../controllers/CursoController.js';
import { uploadCertificado } from '../config/upload.js';

const router = Router();
const cursoController = new CursoController();

router.post('/', uploadCertificado.single('certificado'), (req, res, next) => cursoController.Criar(req, res, next)
);

router.get('/', (req, res, next) => cursoController.Listar(req, res, next));

router.get('/:id', (req, res, next) => cursoController.BuscarPorId(req, res, next));

router.get('/plataforma/:id', (req, res, next) => cursoController.ListarPorPlataforma(req, res, next));

router.patch('/:id', (req, res, next) => cursoController.Atualizar(req, res, next));

router.delete('/:id', (req, res, next) => cursoController.Excluir(req, res, next));

export default router;