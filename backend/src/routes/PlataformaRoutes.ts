import { Router } from 'express';
import { PlataformaController } from '../controllers/PlataformaController.js';

const router = Router();

const plataformaController = new PlataformaController();

router.post('/', (req, res, next) => plataformaController.Criar(req, res, next));

router.get('/', (req, res, next) => plataformaController.Listar(req, res, next));

router.get('/:id', (req, res, next) => plataformaController.BuscarPorId(req, res, next));

router.patch('/:id', (req, res, next) => plataformaController.Atualizar(req, res, next));

router.patch('/desativar/:id', (req, res, next) => plataformaController.Desativar(req, res, next));

router.patch('/reativar/:id', (req, res, next) => plataformaController.Reativar(req, res, next));

export default router;