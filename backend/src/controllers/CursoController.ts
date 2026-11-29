import { Request, Response, NextFunction } from 'express';
import { CursoService } from '../services/CursoService.js';

export class CursoController {
    constructor(
        private cursoService = new CursoService()
    ) {}

    Criar(req: Request, res: Response, next: NextFunction) {
        try {
            const curso = this.cursoService.Criar(req.body);

            return res.status(201).json({ curso });
        } catch (erro) {
            next(erro);
        }
    }

    Listar(req: Request, res: Response, next: NextFunction) {
        try {
            const cursos = this.cursoService.Listar();

            return res.status(200).json({ cursos });
        } catch (erro) {
            next(erro);
        }
    }

    BuscarPorId(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const curso = this.cursoService.BuscarPorId(id);

            return res.status(200).json({ curso });
        } catch (erro) {
            next(erro);
        }
    }

    ListarPorPlataforma(req: Request, res: Response, next: NextFunction) {
        try {
            const id_plataforma = Number(req.params.id);
            const cursos = this.cursoService.ListarPorPlataforma(id_plataforma);

            return res.status(200).json({ cursos });
        } catch (erro) {
            next(erro);
        }
    }

    Atualizar(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const curso = this.cursoService.Atualizar(id, req.body);

            return res.status(200).json({ curso });
        } catch (erro) {
            next(erro);
        }
    }

    Excluir(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            this.cursoService.Excluir(id);

            return res.sendStatus(204);
        } catch (erro) {
            next(erro);
        }
    }
}