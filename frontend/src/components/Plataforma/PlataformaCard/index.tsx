import { useState } from 'react';
import { FaTimes } from 'react-icons/fa';

import type { PlataformaComCursos } from '../../../types/plataforma.types';
import { alerta } from '../../../utils/alertas';
import { obterMensagemErro } from '../../../utils/obterMensagemErro';
import { apiPlataforma } from '../../../services/apiPlataforma';

import {
    Card,
    IconeContainer,
    Icone,
    Informacoes,
    Nome,
    Quantidade,
    BotaoDesativar
} from './style';

interface PlataformaCardProps {
    plataforma: PlataformaComCursos;
    onDesativada: (id: number) => void;
}

function obterFavicon(url: string): string {
    try {
        const urlCompleta = url.startsWith('http') ? url : `https://${url}`;
        const dominio = new URL(urlCompleta).hostname;

        return `https://www.google.com/s2/favicons?domain=${dominio}&sz=64`;
    } catch {
        return '';
    }
}

function PlataformaCard({
    plataforma,
    onDesativada
}: PlataformaCardProps) {
    const [desativando, setDesativando] = useState(false);
    const [iconeIndisponivel, setIconeIndisponivel] = useState(false);

    const desativarPlataforma = async () => {
        const confirmado = await alerta.confirmar(
            'Desativar plataforma?',
            `Deseja realmente desativar ${plataforma.nome}? Os cursos vinculados deixarão de aparecer na listagem.`,
            'Desativar'
        );

        if (!confirmado) return;

        try {
            setDesativando(true);

            await apiPlataforma.Desativar(plataforma.id);

            onDesativada(plataforma.id);
            alerta.sucesso('Plataforma desativada com sucesso!');
        } catch (error) {
            alerta.erro(
                obterMensagemErro(error, 'Não foi possível desativar a plataforma.')
            );
        } finally {
            setDesativando(false);
        }
    };

    const favicon = obterFavicon(plataforma.url);

    return (
        <Card>
            <IconeContainer>
                {favicon && !iconeIndisponivel ? (
                    <Icone
                        src={favicon}
                        alt=""
                        onError={() => setIconeIndisponivel(true)}
                    />
                ) : (
                    <Nome>{plataforma.nome.charAt(0).toUpperCase()}</Nome>
                )}
            </IconeContainer>

            <Informacoes>
                <Nome title={plataforma.nome}>
                    {plataforma.nome}
                </Nome>

                <Quantidade>
                    {plataforma.quantidade_cursos}{' '}
                    {plataforma.quantidade_cursos === 1 ? 'curso' : 'cursos'}
                </Quantidade>
            </Informacoes>

            <BotaoDesativar
                type="button"
                onClick={desativarPlataforma}
                disabled={desativando}
                aria-label={`Desativar ${plataforma.nome}`}
                title="Desativar plataforma"
            >
                <FaTimes />
            </BotaoDesativar>
        </Card>
    );
}

export default PlataformaCard;