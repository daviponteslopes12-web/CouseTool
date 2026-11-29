CREATE TABLE IF NOT EXISTS plataforma (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    url TEXT NOT NULL,
    data_adicao TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ativa INTEGER NOT NULL DEFAULT 1
        CHECK (ativa IN (0, 1))
);

CREATE TABLE IF NOT EXISTS curso (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_plataforma INTEGER NOT NULL,
    nome TEXT NOT NULL,
    carga_horaria INTEGER NOT NULL,
    descricao TEXT,
    url TEXT,
    status TEXT NOT NULL DEFAULT 'em_progresso'
        CHECK (status IN ('em_progresso', 'concluido')),
    progresso INTEGER NOT NULL DEFAULT 0
        CHECK (progresso BETWEEN 0 AND 100),
    caminho_certificado TEXT,
    data_conclusao TEXT,
    data_adicao TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (id_plataforma)
        REFERENCES plataforma (id)
        ON DELETE RESTRICT,

    CHECK (
        (status = 'concluido'
            AND progresso = 100
            AND data_conclusao IS NOT NULL)
        OR
        (status = 'em_progresso'
            AND data_conclusao IS NULL)
    )
);