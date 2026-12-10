import { db } from '../config/db.js';
import type {
    NovaPlataforma,
    Plataforma,
    PlataformaComCursos
} from '../types/plataforma.types.js';

// Representação dos dados conforme são armazenados no SQLite.
type PlataformaBanco = Omit<Plataforma, 'ativa'> & {
    ativa: number;
};

type PlataformaComCursosBanco = Omit<PlataformaComCursos, 'ativa'> & {
    ativa: number;
};

export class PlataformaRepository {

    Criar(dados: NovaPlataforma): Plataforma {
        const resultado = db.prepare(`
            INSERT INTO plataforma (nome, url)
            VALUES (?, ?)
        `).run(dados.nome, dados.url);

        const plataforma = db.prepare(`
            SELECT *
            FROM plataforma
            WHERE id = ?
        `).get(Number(resultado.lastInsertRowid)) as PlataformaBanco;

        return {
            ...plataforma,
            ativa: Boolean(plataforma.ativa)
        };
    }

    Listar(): PlataformaComCursos[] {
        const plataformas = db.prepare(`
            SELECT
                p.*,
                COUNT(c.id) AS quantidade_cursos
            FROM plataforma p
            LEFT JOIN curso c ON c.id_plataforma = p.id
            WHERE p.ativa = 1
            GROUP BY p.id
        `).all() as PlataformaComCursosBanco[];

        return plataformas.map(plataforma => ({
            ...plataforma,
            ativa: Boolean(plataforma.ativa)
        }));
    }

    BuscarPorId(id: number): Plataforma | undefined {
        const plataforma = db.prepare(`
            SELECT *
            FROM plataforma
            WHERE id = ?
        `).get(id) as PlataformaBanco | undefined;

        if (!plataforma) {
            return undefined;
        }

        return {
            ...plataforma,
            ativa: Boolean(plataforma.ativa)
        };
    }

    Desativar(id: number): boolean {
        const resultado = db.prepare(`
            UPDATE plataforma
            SET ativa = 0
            WHERE id = ? AND ativa = 1
        `).run(id);

        return resultado.changes > 0;
    }

    Atualizar(nome: string, id: number) {

        const resposta = db.prepare(`
            UPDATE plataforma
            SET nome = ?
            WHERE id = ?
        `).run(nome, id);

        return resposta.changes > 0;
    }

    BuscarPorUrl(url: string): Plataforma | undefined {
        const plataforma = db.prepare(`
        SELECT *
        FROM plataforma
        WHERE url = ?
    `).get(url) as PlataformaBanco | undefined;

        if (!plataforma) {
            return undefined;
        }

        return {
            ...plataforma,
            ativa: Boolean(plataforma.ativa)
        };
    }

    Reativar(id: number): boolean {
        const resultado = db.prepare(`
        UPDATE plataforma
        SET ativa = 1
        WHERE id = ? AND ativa = 0
    `).run(id);

        return resultado.changes > 0;
    }
}