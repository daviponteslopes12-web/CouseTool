export interface Plataforma {
    readonly id: number;
    nome: string;
    url: string;
    ativa: boolean;
    data_adicao: string;
}

export interface PlataformaComCursos extends Plataforma {
    quantidade_cursos: number;
}