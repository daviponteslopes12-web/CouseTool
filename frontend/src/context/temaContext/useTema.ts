import { useContext } from 'react';
import { TemaContext } from './TemaContextBase';

export function useTema() {
    const contexto = useContext(TemaContext);

    if (!contexto) {
        throw new Error('useTema deve ser utilizado dentro de TemaProvider.');
    }

    return contexto;
}