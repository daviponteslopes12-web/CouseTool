
import styled from 'styled-components';

interface StatusProps {
    $concluido: boolean;
}

interface ProgressoPreenchidoProps {
    $progresso: number;
}

interface BotaoAcaoProps {
    $excluir?: boolean;
}

export const Card = styled.article`
    min-width: 0;
    padding: 18px;

    display: flex;
    flex-direction: column;
    gap: 14px;

    background-color: ${({ theme }) => theme.cores.superficie};
    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 12px;

    transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        border-color: ${({ theme }) => theme.cores.primaria};
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06);
    }
`;

export const Cabecalho = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
`;

export const Plataforma = styled.span`
    min-width: 0;

    color: ${({ theme }) => theme.cores.texto};
    font-size: 16px;
    font-weight: 600;

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const Status = styled.span<StatusProps>`
    flex-shrink: 0;
    padding: 5px 9px;

    color: ${({ $concluido }) => $concluido ? '#15803D' : '#1D4ED8'};
    background-color: ${({ $concluido }) => $concluido ? '#DCFCE7' : '#DBEAFE'};

    border-radius: 20px;
    font-size: 14px;
    font-weight: 600;
`;

export const ImagemContainer = styled.div`
    width: 100%;
    height: 125px;

    display: flex;
    align-items: center;
    justify-content: center;

    background-color: ${({ theme }) => theme.cores.superficieSecundaria};
    border-radius: 9px;
`;

export const Inicial = styled.span`
    color: ${({ theme }) => theme.cores.primaria};
    font-size: 48px;
    font-weight: 700;
`;

export const Nome = styled.h3`
    margin: 0;

    color: ${({ theme }) => theme.cores.titulo};
    font-size: 22px;
    font-weight: 700;
    line-height: 1.4;

    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
`;

export const ProgressoContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

export const ProgressoInformacoes = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 8px;

    color: ${({ theme }) => theme.cores.texto};
    font-size: 16px;
    font-weight: 500;
`;

export const BarraProgresso = styled.div`
    width: 100%;
    height: 7px;

    overflow: hidden;

    background-color: ${({ theme }) => theme.cores.borda};
    border-radius: 10px;
`;

export const ProgressoPreenchido = styled.div<ProgressoPreenchidoProps>`
    width: ${({ $progresso }) => `${$progresso}%`};
    height: 100%;

    background-color: ${({ theme }) => theme.cores.primaria};
    border-radius: inherit;

    transition: width 0.3s ease;
`;

export const MensagemConclusao = styled.p`
    margin: 0;

    color: ${({ theme }) => theme.cores.sucesso};
    font-size: 16px;
    font-weight: 600;
`;

export const Acoes = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 8px;

    padding-top: 10px;
    border-top: 1px solid ${({ theme }) => theme.cores.borda};
`;

export const BotaoAcao = styled.button<BotaoAcaoProps>`
    width: 32px;
    height: 32px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: ${({ $excluir, theme }) =>
        $excluir ? theme.cores.erro : theme.cores.texto};

    background-color: ${({ theme }) => theme.cores.superficieSecundaria};
    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 7px;

    cursor: pointer;
    transition: 0.2s ease;

    &:hover {
        color: #FFFFFF;
        background-color: ${({ $excluir, theme }) =>
            $excluir ? theme.cores.erro : theme.cores.primaria};
        border-color: transparent;
    }

    svg {
        font-size: 16px;
    }
`;
