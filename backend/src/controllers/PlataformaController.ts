import { Request, Response, NextFunction } from 'express';
import { PlataformaService } from '../services/PlataformaService.js';

export class PlataformaController {
    constructor(
        private plataformaService = new PlataformaService()
    ) {}

    Criar(req: Request, res: Response, next: NextFunction) {
        try {
            const { url } = req.body;

            const plataforma = this.plataformaService.Criar(url);

            return res.status(201).json({ plataforma });
        } catch (erro) {
            next(erro);
        }
    }

    Listar(req: Request, res: Response, next: NextFunction) {
        try {
            const plataformas = this.plataformaService.Listar();

            return res.status(200).json({ plataformas });
        } catch (erro) {
            next(erro);
        }
    }

    BuscarPorId(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);

            const plataforma = this.plataformaService.BuscarPorId(id);

            return res.status(200).json({ plataforma });
        } catch (erro) {
            next(erro);
        }
    }

    Desativar(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);

            this.plataformaService.Desativar(id);

            return res.sendStatus(204);
        } catch (erro) {
            next(erro);
        }
    }

    Atualizar(req: Request, res: Response, next: NextFunction) {
        try {
            const { nome } = req.body;
            const id = Number(req.params.id);

            this.plataformaService.Atualizar(nome, id);

            return res.sendStatus(200);
        } catch (erro) {
            next(erro);
        }
    }
}