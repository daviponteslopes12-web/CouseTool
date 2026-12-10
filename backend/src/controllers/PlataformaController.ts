import { Request, Response, NextFunction } from 'express';
import { PlataformaService } from '../services/PlataformaService.js';

export class PlataformaController {
    constructor(
        private plataformaService = new PlataformaService()
    ) { }

    Criar(req: Request, res: Response, next: NextFunction) {
        try {
            const { url } = req.body;

            const resultado = this.plataformaService.Criar(url);

            if ('tipo' in resultado) {
                return res.status(409).json(resultado);
            }

            return res.status(201).json({ plataforma: resultado });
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

    Reativar(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);

            this.plataformaService.Reativar(id);

            return res.sendStatus(204);
        } catch (erro) {
            next(erro);
        }
    }
}