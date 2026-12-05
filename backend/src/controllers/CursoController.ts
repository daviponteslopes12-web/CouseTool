import { Request, Response, NextFunction } from 'express';
import { CursoService } from '../services/CursoService.js';
import fs from 'node:fs';
import path from 'node:path';

export class CursoController {
    constructor(
        private cursoService = new CursoService()
    ) { }

    Criar(req: Request, res: Response, next: NextFunction) {
        try {
            const curso = this.cursoService.Criar({
                ...req.body,
                id_plataforma: Number(req.body.id_plataforma),
                carga_horaria: Number(req.body.carga_horaria),
                progresso: Number(req.body.progresso),
                caminho_certificado: req.file
                    ? `uploads/certificados/${req.file.filename}`
                    : null
            });

            return res.status(201).json({ curso });
        } catch (erro) {
            if (req.file) {
                const caminhoArquivo = path.resolve(
                    'uploads/certificados',
                    req.file.filename
                );

                if (fs.existsSync(caminhoArquivo)) {
                    fs.unlinkSync(caminhoArquivo);
                }
            }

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