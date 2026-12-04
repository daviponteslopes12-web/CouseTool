import axios from 'axios';

export function obterMensagemErro(
    error: unknown,
    mensagemPadrao: string
): string {
    if (axios.isAxiosError(error)) {
        const mensagem = error.response?.data?.mensagem;

        if (typeof mensagem === 'string') {
            return mensagem;
        }

        if (!error.response) {
            return 'Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.';
        }
    }

    return mensagemPadrao;
}