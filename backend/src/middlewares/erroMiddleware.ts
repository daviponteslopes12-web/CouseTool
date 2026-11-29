import { Request, Response, NextFunction } from 'express';
import { ErroAplicacao } from '../utils/criarErro.js';

export function erroMiddleware(
    erro: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
) {
    if (erro instanceof ErroAplicacao) {
        return res.status(erro.status).json({
            mensagem: erro.message
        });
    }

    console.error(erro);

    return res.status(500).json({
        mensagem: 'Erro interno do servidor.'
    });
}