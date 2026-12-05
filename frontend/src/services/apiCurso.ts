import api from './api';

import type {
    Curso,
    CursoComPlataforma,
    NovoCurso,
    AtualizarCurso
} from '../types/curso.types';

export const apiCurso = {
    Criar: async (dados: NovoCurso, certificado: File | null): Promise<Curso> => {
        const formData = new FormData();

        Object.entries(dados).forEach(([chave, valor]) => {
            if (valor !== undefined && valor !== null) {
                formData.append(chave, String(valor));
            }
        });

        if (certificado) {
            formData.append('certificado', certificado);
        }

        const resposta = await api.post<{ curso: Curso }>('/cursos', formData);

        return resposta.data.curso;
    },

    Listar: async (): Promise<CursoComPlataforma[]> => {
        const resposta = await api.get<{ cursos: CursoComPlataforma[] }>('/cursos');

        return resposta.data.cursos;
    },

    BuscarPorId: async (id: number): Promise<Curso> => {
        const resposta = await api.get<{ curso: Curso }>(`/cursos/${id}`);

        return resposta.data.curso;
    },

    ListarPorPlataforma: async (id: number): Promise<Curso[]> => {
        const resposta = await api.get<{ cursos: Curso[] }>(`/cursos/plataforma/${id}`);

        return resposta.data.cursos;
    },

    Atualizar: async (id: number, dados: AtualizarCurso): Promise<Curso> => {
        const resposta = await api.patch<{ curso: Curso }>(`/cursos/${id}`, dados);

        return resposta.data.curso;
    },

    Excluir: async (id: number): Promise<void> => {
        await api.delete(`/cursos/${id}`);
    }
};