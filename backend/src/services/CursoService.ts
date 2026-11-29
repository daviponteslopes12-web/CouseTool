
import { CursoRepository } from '../repositories/CursoRepository.js';
import { PlataformaRepository } from '../repositories/PlataformaRepository.js';
import { criarErro } from '../utils/criarErro.js';

import type {
    Curso,
    CursoComPlataforma,
    NovoCurso,
    AtualizarCurso
} from '../types/curso.types.js';

export class CursoService {
    constructor(
        private cursoRepository = new CursoRepository(),
        private plataformaRepository = new PlataformaRepository()
    ) { }

    private ValidarId(id: number): void {
        if (!Number.isInteger(id) || id <= 0) {
            throw criarErro(400, 'ID inválido.');
        }
    }

    private ValidarPlataforma(id: number): void {
        this.ValidarId(id);

        const plataforma = this.plataformaRepository.BuscarPorId(id);

        if (!plataforma) {
            throw criarErro(404, 'Plataforma não encontrada.');
        }

        if (!plataforma.ativa) {
            throw criarErro(409, 'Não é possível utilizar uma plataforma desativada.');
        }
    }

    private ValidarNome(nome: string): void {
        if (!nome || !nome.trim()) {
            throw criarErro(400, 'O nome do curso é obrigatório.');
        }
    }

    private ValidarCargaHoraria(carga_horaria: number): void {
        if (!Number.isInteger(carga_horaria) || carga_horaria <= 0) {
            throw criarErro(400, 'A carga horária deve ser um número inteiro maior que zero.');
        }
    }

    private ValidarProgresso(progresso: number): void {
        if (!Number.isInteger(progresso) || progresso < 0 || progresso > 100) {
            throw criarErro(400, 'O progresso deve ser um número inteiro entre 0 e 100.');
        }
    }

    private ValidarUrl(url?: string | null): void {
        if (!url) return;

        try {
            const urlValidada = new URL(url);

            if (!['http:', 'https:'].includes(urlValidada.protocol)) {
                throw new Error();
            }
        } catch {
            throw criarErro(400, 'A URL do curso é inválida.');
        }
    }

    private DataAtual(): string {
        const data = new Date();

        const ano = data.getFullYear();
        const mes = String(data.getMonth() + 1).padStart(2, '0');
        const dia = String(data.getDate()).padStart(2, '0');

        return `${ano}-${mes}-${dia}`;
    }

    Criar(dados: NovoCurso): Curso {
        this.ValidarPlataforma(dados.id_plataforma);
        this.ValidarNome(dados.nome);
        this.ValidarCargaHoraria(dados.carga_horaria);
        this.ValidarUrl(dados.url);

        if (!['em_progresso', 'concluido'].includes(dados.status)) {
            throw criarErro(400, 'Status do curso inválido.');
        }

        const progresso = dados.progresso ?? 0;

        this.ValidarProgresso(progresso);

        const curso = {
            ...dados,
            nome: dados.nome.trim(),
            progresso: dados.status === 'concluido' ? 100 : progresso,
            data_conclusao: dados.status === 'concluido'
                ? this.DataAtual()
                : null
        };

        return this.cursoRepository.Criar(curso);
    }

    Listar(): CursoComPlataforma[] {
        return this.cursoRepository.Listar();
    }

    BuscarPorId(id: number): Curso {
        this.ValidarId(id);

        const curso = this.cursoRepository.BuscarPorId(id);

        if (!curso) {
            throw criarErro(404, 'Curso não encontrado.');
        }

        return curso;
    }

    ListarPorPlataforma(id_plataforma: number): Curso[] {
        this.ValidarPlataforma(id_plataforma);

        return this.cursoRepository.ListarPorPlataforma(id_plataforma);
    }

    Atualizar(id: number, dados: AtualizarCurso): Curso {
        const cursoAtual = this.BuscarPorId(id);

        if (dados.nome !== undefined) {
            this.ValidarNome(dados.nome);
        }

        if (dados.carga_horaria !== undefined) {
            this.ValidarCargaHoraria(dados.carga_horaria);
        }

        if (dados.url !== undefined) {
            this.ValidarUrl(dados.url);
        }

        if (dados.status !== undefined &&
            !['em_progresso', 'concluido'].includes(dados.status)) {
            throw criarErro(400, 'Status do curso inválido.');
        }

        if (dados.progresso !== undefined) {
            this.ValidarProgresso(dados.progresso);
        }

        const statusFinal = dados.status ?? cursoAtual.status;

        let progressoFinal = dados.progresso ?? cursoAtual.progresso;
        let dataConclusaoFinal = cursoAtual.data_conclusao;

        if (statusFinal === 'concluido') {
            progressoFinal = 100;

            if (cursoAtual.status !== 'concluido') {
                dataConclusaoFinal = this.DataAtual();
            }
        } else {
            dataConclusaoFinal = null;
        }

        const atualizacao: AtualizarCurso = {
            ...dados,
            ...(dados.nome !== undefined && {
                nome: dados.nome.trim()
            }),
            status: statusFinal,
            progresso: progressoFinal,
            data_conclusao: dataConclusaoFinal
        };

        const alterou = Object.keys(dados).length > 0;

        if (!alterou) {
            throw criarErro(400, 'Informe pelo menos um campo para atualizar.');
        }

        this.cursoRepository.Atualizar(id, atualizacao);

        return this.BuscarPorId(id);
    }

    Excluir(id: number): void {
        this.BuscarPorId(id);

        this.cursoRepository.Excluir(id);
    }
}
