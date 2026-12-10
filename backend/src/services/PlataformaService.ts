import { PlataformaRepository } from '../repositories/PlataformaRepository.js';
import { criarErro } from '../utils/criarErro.js';
import type {
    Plataforma,
    PlataformaComCursos
} from '../types/plataforma.types.js';

export class PlataformaService {
    constructor(
        private plataformaRepository = new PlataformaRepository()
    ) { }

    Criar(url: string): Plataforma | {
        tipo: 'reativacao_necessaria';
        mensagem: string;
        plataformaId: number;
    } {
        if (!url || !url.trim()) {
            throw criarErro(400, 'A URL da plataforma é obrigatória.');
        }

        let urlValidada: URL;

        try {
            urlValidada = new URL(url);
        } catch {
            throw criarErro(400, 'A URL informada é inválida.');
        }

        if (!['http:', 'https:'].includes(urlValidada.protocol)) {
            throw criarErro(400, 'A URL deve utilizar HTTP ou HTTPS.');
        }

        const dominio = urlValidada.hostname.replace(/^www\./, '');
        const nome = dominio.split('.')[0];

        if (!nome) {
            throw criarErro(400, 'Não foi possível identificar o nome da plataforma.');
        }

        const dados = {
            nome: nome.charAt(0).toUpperCase() + nome.slice(1),
            url: urlValidada.origin
        };

        const plataformaExistente = this.plataformaRepository.BuscarPorUrl(dados.url);

        if (plataformaExistente) {
            if (plataformaExistente.ativa) {
                throw criarErro(409, 'Esta plataforma já está cadastrada.');
            }

            return {
                tipo: 'reativacao_necessaria',
                mensagem: 'Esta plataforma já está cadastrada, mas está desativada.',
                plataformaId: plataformaExistente.id
            };
        }

        return this.plataformaRepository.Criar(dados);
    }

    Listar(): PlataformaComCursos[] {
        return this.plataformaRepository.Listar();
    }

    BuscarPorId(id: number): Plataforma {
        const plataforma = this.plataformaRepository.BuscarPorId(id);

        if (!plataforma) {
            throw criarErro(404, 'Plataforma não encontrada.');
        }

        return plataforma;
    }

    Desativar(id: number): void {
        const plataforma = this.BuscarPorId(id);

        if (!plataforma.ativa) {
            throw criarErro(409, 'Esta plataforma já está desativada.');
        }

        this.plataformaRepository.Desativar(id);
    }

    Atualizar(nome: string, id: number) {

        if (!nome || !id) {
            throw criarErro(400, "Parâmetros ausentes.");
        }

        const plataforma = this.BuscarPorId(id);

        if (!plataforma) {
            throw criarErro(404, 'Plataforma não encontrada.');
        }

        return this.plataformaRepository.Atualizar(nome, id);
    }

    Reativar(id: number): void {
        const plataforma = this.BuscarPorId(id);

        if (plataforma.ativa) {
            throw criarErro(409, 'Esta plataforma já está ativa.');
        }

        this.plataformaRepository.Reativar(id);
    }
}