import type { PlataformaComCursos } from '../../../types/plataforma.types';
import PlataformaCard from '../PlataformaCard';

import {
    ListaContainer,
    Cabecalho,
    Titulo,
    Contador,
    Grid
} from './style';

interface PlataformaListProps {
    plataformas: PlataformaComCursos[];
    onDesativada: (id: number) => void;
    onNomeAtualizado: (id: number, novoNome: string) => void;
}

function PlataformaList({
    plataformas,
    onDesativada,
    onNomeAtualizado
}: PlataformaListProps) {
    return (
        <ListaContainer>
            <Cabecalho>
                <Titulo>Suas Plataformas</Titulo>
                <Contador>({plataformas.length})</Contador>
            </Cabecalho>

            {plataformas.length > 0 ? (
                <Grid>
                    {plataformas.map((plataforma) => (
                        <PlataformaCard
                            key={plataforma.id}
                            plataforma={plataforma}
                            onDesativada={onDesativada}
                            onNomeAtualizado={onNomeAtualizado}
                        />
                    ))}
                </Grid>
            ) : (
                <p>Nenhuma plataforma adicionada ainda.</p>
            )}
        </ListaContainer>
    );
}

export default PlataformaList;