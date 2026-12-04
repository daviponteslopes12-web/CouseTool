import styled from 'styled-components';

export const HomeContainer = styled.main`
    min-height: 100vh;
    background-color: ${({ theme }) => theme.cores.fundo};
`;

export const Conteudo = styled.div`
    width: 100%;
    max-width: 1100px;

    margin: 0 auto;
    padding: 70px 24px;
`;

export const Introducao = styled.section`
    text-align: center;
    margin-bottom: 64px;
`;

export const Titulo = styled.h1`
    margin: 0;

    color: ${({ theme }) => theme.cores.titulo};
    font-size: 52px;
    font-weight: 700;
    line-height: 1.2;

    @media (max-width: 600px) {
        font-size: 34px;
    }
`;

export const Destaque = styled.span`
    color: ${({ theme }) => theme.cores.primaria};
`;

export const Subtitulo = styled.p`
    max-width: 820px;
    margin: 26px auto 0;

    color: ${({ theme }) => theme.cores.texto};
    font-size: 20px;
    line-height: 1.6;

    @media (max-width: 600px) {
        font-size: 16px;
    }
`;

export const Estatisticas = styled.section`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;

    width: 100%;
    max-width: 820px;

    margin: 32px auto 0;

    @media (max-width: 750px) {
        grid-template-columns: 1fr;
    }
`;

export const BotaoDashboard = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;

    margin: 32px auto 0;
    padding: 14px 28px;

    color: #FFFFFF;
    background-color: ${({ theme }) => theme.cores.primaria};

    border: none;
    border-radius: 8px;

    font-size: 16px;
    font-weight: 700;

    cursor: pointer;

    transition:
        background-color 0.2s ease,
        transform 0.2s ease;

    &:hover {
        background-color: #1D4ED8;
        transform: translateY(-2px);
    }

    svg {
        font-size: 14px;
        transition: transform 0.2s ease;
    }

    &:hover svg {
        transform: translateX(4px);
    }
`;