import { db } from '../config/db.js';

import type {
    Curso,
    CursoComPlataforma,
    NovoCurso,
    AtualizarCurso
} from '../types/curso.types.js';

export class CursoRepository {

    Criar(dados: NovoCurso): Curso {
        const resultado = db.prepare(`
            INSERT INTO curso (
                id_plataforma,
                nome,
                carga_horaria,
                descricao,
                url,
                status,
                progresso,
                data_conclusao,
                caminho_certificado
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            dados.id_plataforma,
            dados.nome,
            dados.carga_horaria,
            dados.descricao ?? null,
            dados.url ?? null,
            dados.status,
            dados.progresso ?? 0,
            dados.data_conclusao ?? null,
            dados.caminho_certificado ?? null
        );

        return db.prepare(`
            SELECT *
            FROM curso
            WHERE id = ?
        `).get(Number(resultado.lastInsertRowid)) as Curso;
    }

    Listar(): CursoComPlataforma[] {
        return db.prepare(`
            SELECT
                c.*,
                p.nome AS plataforma_nome
            FROM curso c
            INNER JOIN plataforma p ON p.id = c.id_plataforma
            WHERE p.ativa = 1
            ORDER BY c.data_adicao DESC
        `).all() as CursoComPlataforma[];
    }

    BuscarPorId(id: number): Curso | undefined {
        return db.prepare(`
            SELECT *
            FROM curso
            WHERE id = ?
        `).get(id) as Curso | undefined;
    }

    ListarPorPlataforma(id_plataforma: number): Curso[] {
        return db.prepare(`
            SELECT c.*
            FROM curso c
            INNER JOIN plataforma p ON p.id = c.id_plataforma
            WHERE c.id_plataforma = ?
              AND p.ativa = 1
            ORDER BY c.data_adicao DESC
        `).all(id_plataforma) as Curso[];
    }

    Atualizar(id: number, dados: AtualizarCurso): boolean {
        const campos = Object.entries(dados).filter(
            ([, valor]) => valor !== undefined
        );

        if (campos.length === 0) {
            return false;
        }

        const colunasPermitidas = [
            'nome',
            'carga_horaria',
            'descricao',
            'url',
            'status',
            'progresso',
            'data_conclusao',
            'caminho_certificado'
        ];

        const camposValidos = campos.filter(
            ([campo]) => colunasPermitidas.includes(campo)
        );

        if (camposValidos.length === 0) {
            return false;
        }

        const set = camposValidos
            .map(([campo]) => `${campo} = ?`)
            .join(', ');

        const valores = camposValidos.map(([, valor]) => valor);

        const resultado = db.prepare(`
            UPDATE curso
            SET ${set}
            WHERE id = ?
        `).run(...valores, id);

        return resultado.changes > 0;
    }

    Excluir(id: number): boolean {
        const resultado = db.prepare(`
            DELETE FROM curso
            WHERE id = ?
        `).run(id);

        return resultado.changes > 0;
    }
}