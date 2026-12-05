
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import { randomUUID } from 'node:crypto';
import { criarErro } from '../utils/criarErro.js';

const pastaCertificados = path.resolve('uploads/certificados');

fs.mkdirSync(pastaCertificados, { recursive: true });

const storage = multer.diskStorage({
    destination: (_req, _file, callback) => {
        callback(null, pastaCertificados);
    },
    filename: (_req, file, callback) => {
        const extensao = path.extname(file.originalname).toLowerCase();
        const nomeArquivo = `${Date.now()}-${randomUUID()}${extensao}`;

        callback(null, nomeArquivo);
    }
});

const fileFilter: multer.Options['fileFilter'] = (_req, file, callback) => {
    const tiposPermitidos = [
        'application/pdf',
        'image/jpeg',
        'image/png'
    ];

    if (!tiposPermitidos.includes(file.mimetype)) {
        return callback(criarErro(400, 'Formato de certificado inválido. Envie PDF, JPG ou PNG.'));
    }

    callback(null, true);
};

export const uploadCertificado = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});
