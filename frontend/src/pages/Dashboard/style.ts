import styled from 'styled-components';

interface FiltroProps {
    $selecionado: boolean;
}

export const DashboardContainer = styled.main`
    min-height: 100vh;
    background-color: ${({ theme }) => theme.cores.fundo};
`;

export const Conteudo = styled.div`
    width: 100%;
    max-width: 1010px;

    margin: 0 auto;
    padding: 18px 24px;
`;

export const FiltrosContainer = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
`;

export const Filtro = styled.button<FiltroProps>`
    padding: 7px 16px;

    color: ${({ $selecionado, theme }) =>
        $selecionado ? '#FFFFFF' : theme.cores.texto};

    background-color: ${({ $selecionado, theme }) =>
        $selecionado ? theme.cores.primaria : theme.cores.superficie};

    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 20px;

    font-size: 16px;
    font-weight: 600;

    cursor: pointer;
    white-space: nowrap;

    transition:
        background-color 0.2s ease,
        color 0.2s ease,
        border-color 0.2s ease;

    &:hover {
        background-color: ${({ $selecionado, theme }) =>
            $selecionado ? theme.cores.primaria : '#E2EFFF'};

        border-color: ${({ theme }) => theme.cores.primaria};
    }
`;

export const BotaoPlataforma = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 7px;

    margin-top: 10px;
    padding: 9px 16px;

    color: #FFFFFF;
    background-color: #10B981;

    border-radius: 22px;
    text-decoration: none;

    font-size: 16px;
    font-weight: 700;

    transition: background-color 0.2s ease;

    &:hover {
        background-color: #059669;
    }
`;

export const EstatisticasContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 24px;

    @media (max-width: 600px) {
        gap: 10px;
    }
`;

export const Estatistica = styled.div`
    display: flex;
    align-items: baseline;
    gap: 5px;

    white-space: nowrap;
`;

export const Numero = styled.span`
    color: ${({ theme }) => theme.cores.titulo};
    font-size: 14px;
    font-weight: 800;
`;

export const Descricao = styled.span`
    color: #898A8C;
    font-size: 13px;
    font-weight: 500;
`;

export const EstadoVazio = styled.section`
    display: flex;
    flex-direction: column;
    align-items: center;

    margin-top: 160px;
    text-align: center;
`;

export const IconeVazio = styled.div`
    color: #A1A4B1;

    svg {
        font-size: 60px;
    }
`;

export const MensagemVazia = styled.p`
    margin: 20px 0 22px;

    color: #898A8C;
    font-size: 22px;
    font-weight: 800;
`;

export const BotaoAdicionarPrimeiroCurso = styled.button`
    padding: 10px 24px;

    color: #FFFFFF;
    background-color: ${({ theme }) => theme.cores.primaria};

    border: none;
    border-radius: 8px;

    font-size: 18px;
    font-weight: 700;

    cursor: pointer;

    transition:
        background-color 0.2s ease,
        transform 0.2s ease;

    &:hover {
        background-color: #1D4ED8;
        transform: translateY(-2px);
    }
`;

export const CardsContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;

    margin-top: 24px;

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
    }
`;