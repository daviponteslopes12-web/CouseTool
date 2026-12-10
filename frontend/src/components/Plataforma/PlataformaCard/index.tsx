import { useState } from 'react';
import { FaTimes, FaCheck } from 'react-icons/fa';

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
    BotaoDesativar,
    CampoNomeContainer,
    CampoNome,
    BotaoSalvar
} from './style';

interface PlataformaCardProps {
    plataforma: PlataformaComCursos;
    onNomeAtualizado: (id: number, novoNome: string) => void;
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
    onNomeAtualizado,
    onDesativada
}: PlataformaCardProps) {
    const [desativando, setDesativando] = useState(false);
    const [iconeIndisponivel, setIconeIndisponivel] = useState(false);
    const [nome, setNome] = useState(plataforma.nome);
    const [salvandoNome, setSalvandoNome] = useState(false);

    const nomeAlterado = nome.trim() !== plataforma.nome;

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

    const atualizarNome = async () => {
        const novoNome = nome.trim();

        if (!novoNome || !nomeAlterado) return;

        try {
            setSalvandoNome(true);

            await apiPlataforma.Atualizar(novoNome, plataforma.id);
            onNomeAtualizado(plataforma.id, novoNome);
            
            alerta.sucesso('Nome da plataforma atualizado!');
        } catch (error) {
            alerta.erro(
                obterMensagemErro(error, 'Não foi possível atualizar o nome.')
            );
            setNome(plataforma.nome);
        } finally {
            setSalvandoNome(false);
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
                <CampoNomeContainer>
                    <CampoNome
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        title="Editar nome da plataforma"
                        aria-label="Nome da plataforma"
                        disabled={salvandoNome}
                    />

                    {nomeAlterado && (
                        <BotaoSalvar
                            type="button"
                            onClick={atualizarNome}
                            disabled={salvandoNome || !nome.trim()}
                            title="Salvar novo nome"
                            aria-label="Salvar novo nome"
                        >
                            <FaCheck />
                        </BotaoSalvar>
                    )}
                </CampoNomeContainer>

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