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
}

function PlataformaList({
    plataformas,
    onDesativada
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