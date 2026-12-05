import { Request, Response, NextFunction } from 'express';
import { ErroAplicacao } from '../utils/criarErro.js';
import multer from 'multer';

export function erroMiddleware(
    erro: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
) {
    // Erro lançado pelo sistema
    if (erro instanceof ErroAplicacao) {
        return res.status(erro.status).json({
            mensagem: erro.message
        });
    }

    // Erros de Multer
    if (erro instanceof multer.MulterError) {
        if (erro.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                mensagem: 'O certificado não pode ultrapassar 5 MB.'
            });
        }

        return res.status(400).json({
            mensagem: 'Erro ao enviar o certificado.'
        });
    }

    console.error(erro);

    // Erro inesperado
    return res.status(500).json({
        mensagem: 'Erro interno do servidor.'
    });
}