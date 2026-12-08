import { createContext } from 'react';

import type { TemaAtual } from './TemaContext';

interface TemaContexto {
    temaAtual: TemaAtual;
    alternarTema: () => void;
}

export const TemaContext = createContext<TemaContexto | null>(null);