import api from './api';

import type {
    Plataforma,
    PlataformaComCursos,
} from '../types/plataforma.types';

export const apiPlataforma = {
    Criar: async (url: string): Promise<Plataforma> => {
        const resposta = await api.post<{ plataforma: Plataforma }>('/plataformas', { url });

        return resposta.data.plataforma;
    },

    Listar: async (): Promise<PlataformaComCursos[]> => {
        const resposta = await api.get<{ plataformas: PlataformaComCursos[] }>('/plataformas');

        return resposta.data.plataformas;
    },

    BuscarPorId: async (id: number): Promise<Plataforma> => {
        const resposta = await api.get<{ plataforma: Plataforma }>(`/plataformas/${id}`);

        return resposta.data.plataforma;
    },

    Desativar: async (id: number): Promise<void> => {
        await api.patch(`/plataformas/desativar/${id}`);
    },

    Atualizar: async (nome: string, id: number) => {
        await api.patch(`/plataformas/${id}`, { nome });
    },

    Reativar: async (id: number): Promise<void> => {
        await api.patch(`/plataformas/reativar/${id}`);
    }
};