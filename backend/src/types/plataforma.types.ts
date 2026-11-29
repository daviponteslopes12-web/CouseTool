export interface Plataforma {
    readonly id: number;
    nome: string;
    url: string;
    data_adicao: string;
    ativa: boolean;
}

export interface NovaPlataforma {
    nome: string;
    url: string;
}

export interface PlataformaComCursos extends Plataforma {
    quantidade_cursos: number;
}