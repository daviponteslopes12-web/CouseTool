import type { IconType } from 'react-icons';

import {
    Card,
    IconeContainer,
    Informacoes,
    Titulo,
    Quantidade
} from './style';

interface StatusCardProps {
    titulo: string;
    quantidade: number;
    Icone: IconType;
}

function StatusCard({
    titulo,
    quantidade,
    Icone
}: StatusCardProps) {
    return (
        <Card>
            <IconeContainer>
                <Icone />
            </IconeContainer>

            <Informacoes>
                <Titulo>{titulo}</Titulo>
                <Quantidade>{quantidade}</Quantidade>
            </Informacoes>
        </Card>
    );
}

export default StatusCard;