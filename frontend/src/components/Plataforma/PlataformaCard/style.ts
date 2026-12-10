import styled from 'styled-components';

export const Card = styled.article`
    position: relative;

    display: flex;
    align-items: center;
    gap: 16px;

    min-width: 0;
    min-height: 88px;
    padding: 16px 20px;

    background-color: ${({ theme }) => theme.cores.superficieSecundaria};
    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 9px;

    transition:
        background-color 0.2s ease,
        border-color 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        background-color: ${({ theme }) => theme.cores.fundo};
        border-color: ${({ theme }) => theme.cores.primaria};
        box-shadow: 0 2px 6px rgba(37, 99, 235, 0.08);
    }
`;

export const IconeContainer = styled.div`
    width: 42px;
    height: 42px;
    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;

    background-color: ${({ theme }) => theme.cores.superficie};
    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 7px;
`;

export const Icone = styled.img`
    width: 24px;
    height: 24px;
    object-fit: contain;
`;

export const Informacoes = styled.div`
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
`;

export const Nome = styled.span`
    overflow: hidden;
    color: ${({ theme }) => theme.cores.titulo};
    font-size: 16px;
    font-weight: 700;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

export const Quantidade = styled.span`
    color: #898A8C;
    font-size: 13px;
    font-weight: 500;
`;

export const BotaoDesativar = styled.button`
    position: absolute;
    top: -9px;
    right: -9px;

    width: 25px;
    height: 25px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: #DC2626;
    background-color: #FEE2E2;
    border: 1px solid #FECACA;
    border-radius: 50%;

    opacity: 0;
    visibility: hidden;
    transform: scale(0.8);

    cursor: pointer;

    transition:
        opacity 0.2s ease,
        visibility 0.2s ease,
        transform 0.2s ease,
        background-color 0.2s ease;

    ${Card}:hover & {
        opacity: 1;
        visibility: visible;
        transform: scale(1);
    }

    &:hover {
        color: #FFFFFF;
        background-color: #DC2626;
        border-color: #DC2626;
    }

    &:disabled {
        cursor: not-allowed;
        opacity: 0.5;
    }

    svg {
        font-size: 11px;
    }
`;

export const CampoNomeContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
`;

export const CampoNome = styled.input`
    width: 100%;
    min-width: 0;
    padding: 4px 6px;

    color: ${({ theme }) => theme.cores.titulo};
    background-color: transparent;
    border: 1px solid transparent;
    border-radius: 5px;

    font-size: 16px;
    font-weight: 700;
    font-family: inherit;

    outline: none;
    transition: all 0.2s ease;

    &:hover,
    &:focus {
        background-color: #FFFFFF;
        color: #000;
        border-color: ${({ theme }) => theme.cores.borda};
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

export const BotaoSalvar = styled.button`
    width: 27px;
    height: 27px;
    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;

    color: #FFFFFF;
    background-color: ${({ theme }) => theme.cores.sucesso};
    border: none;
    border-radius: 5px;

    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
        filter: brightness(0.9);
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    svg {
        font-size: 13px;
    }
`;