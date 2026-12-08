import {
    useState,
    useEffect,
    type ReactNode
} from 'react';

import { ThemeProvider } from 'styled-components';
import { temas } from '../../theme/index';
import { TemaContext } from './TemaContextBase';
export type TemaAtual = 'light' | 'dark';

interface TemaProviderProps {
    children: ReactNode;
}

export function TemaProvider({ children }: TemaProviderProps) {
    const [temaAtual, setTemaAtual] = useState<TemaAtual>(() => {
        const temaSalvo = localStorage.getItem('tema');

        return temaSalvo === 'dark' ? 'dark' : 'light';
    });

    const alternarTema = () => {
        setTemaAtual((tema) => tema === 'light' ? 'dark' : 'light');
    };

    useEffect(() => {
        localStorage.setItem('tema', temaAtual);
    }, [temaAtual]);

    return (
        <TemaContext.Provider value={{ temaAtual, alternarTema }}>
            <ThemeProvider theme={temas[temaAtual]}>
                {children}
            </ThemeProvider>
        </TemaContext.Provider>
    );
}

