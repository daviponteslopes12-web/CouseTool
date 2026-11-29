export class ErroAplicacao extends Error {
    status: number;

    constructor(status: number, mensagem: string) {
        super(mensagem);

        this.name = 'ErroAplicacao';
        this.status = status;
    }
}

export function criarErro(status: number, mensagem: string): ErroAplicacao {
    return new ErroAplicacao(status, mensagem);
}