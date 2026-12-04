import styled from 'styled-components';

export const Card = styled.div`
    display: flex;
    align-items: center;
    gap: 18px;

    min-height: 110px;
    padding: 24px;

    background-color: ${({ theme }) => theme.cores.superficie};
    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 12px;

    transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        border-color: ${({ theme }) => theme.cores.primaria};
        box-shadow: 0 3px 8px rgba(37, 99, 235, 0.08);
    }
`;

export const IconeContainer = styled.div`
    width: 52px;
    height: 52px;
    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;

    color: ${({ theme }) => theme.cores.primaria};
    background-color: ${({ theme }) => theme.cores.superficieSecundaria};
    border-radius: 10px;

    svg {
        font-size: 25px;
    }
`;

export const Informacoes = styled.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
`;

export const Titulo = styled.span`
    color: #898A8C;
    font-size: 15px;
    font-weight: 600;
`;

export const Quantidade = styled.span`
    color: ${({ theme }) => theme.cores.titulo};
    font-size: 28px;
    font-weight: 800;
`;