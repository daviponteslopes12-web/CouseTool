export type StatusCurso = 'em_progresso' | 'concluido';

export interface Curso {
    readonly id: number;
    id_plataforma: number;
    nome: string;
    carga_horaria: number;
    descricao: string | null;
    url: string | null;
    status: StatusCurso;
    progresso: number;
    caminho_certificado: string | null;
    data_conclusao: string | null;
    data_adicao: string;
}

export interface NovoCurso {
    id_plataforma: number;
    nome: string;
    carga_horaria: number;
    descricao?: string | null;
    url?: string | null;
    status: StatusCurso;
    progresso?: number;
    data_conclusao?: string | null;
    caminho_certificado?: string | null;
}

export interface AtualizarCurso {
    nome?: string;
    carga_horaria?: number;
    descricao?: string | null;
    url?: string | null;
    status?: StatusCurso;
    progresso?: number;
    data_conclusao?: string | null;
    caminho_certificado?: string | null;
}

export interface CursoComPlataforma extends Curso {
    plataforma_nome: string;
}