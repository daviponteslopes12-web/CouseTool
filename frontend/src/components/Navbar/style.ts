import styled from 'styled-components';

export const NavbarContainer = styled.nav`
    width: 100%;
    height: 80px;

    background-color: ${({ theme }) => theme.cores.navbar};
    border-bottom: 1px solid ${({ theme }) => theme.cores.borda};

    display: flex;
    align-items: center;
`;

export const NavbarContent = styled.div`
    width: 100%;
    max-width: 1100px;
    height: 100%;

    margin: 0 auto;
    padding: 0 24px;

    display: flex;
    align-items: center;
    justify-content: space-between;
`;

export const Logo = styled.img`
    width: 180px;
    max-height: 60px;

    object-fit: contain;
    object-position: left center;

    @media (max-width: 600px) {
        width: 150px;
    }
`;export const EstatisticasContainer = styled.div`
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
    font-size: 18px;
    font-weight: 800;
`;

export const Descricao = styled.span`
    color: #898A8C;
    font-size: 18px;
    font-weight: 800;
`;

export const LogoContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 24px;
`;

export const BotaoVoltar = styled.button`
    width: 34px;
    height: 34px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: ${({ theme }) => theme.cores.texto};
    background-color: transparent;

    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 8px;

    cursor: pointer;

    transition:
        color 0.2s ease,
        background-color 0.2s ease,
        border-color 0.2s ease;

    &:hover {
        color: ${({ theme }) => theme.cores.primaria};
        background-color: ${({ theme }) => theme.cores.superficieSecundaria};
        border-color: ${({ theme }) => theme.cores.primaria};
    }

    svg {
        font-size: 13px;
    }
`;

export const BotaoAdicionarCurso = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    padding: 10px 22px;

    color: #FFFFFF;
    background-color: ${({ theme }) => theme.cores.primaria};

    border: none;
    border-radius: 8px;

    font-size: 14px;
    font-weight: 700;

    cursor: pointer;

    transition: background-color 0.2s ease;

    &:hover {
        background-color: #1D4ED8;
    }

    svg {
        font-size: 12px;
    }
`;

export const BotaoTema = styled.button`
    width: 36px;
    height: 36px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: ${({ theme }) => theme.cores.texto};
    background-color: transparent;

    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 8px;

    cursor: pointer;

    transition: all 0.2s ease;

    &:hover {
        color: ${({ theme }) => theme.cores.primaria};
        background-color: ${({ theme }) => theme.cores.superficieSecundaria};
        border-color: ${({ theme }) => theme.cores.primaria};
    }

    svg {
        font-size: 17px;
    }
`;