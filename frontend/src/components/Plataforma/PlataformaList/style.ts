import styled from 'styled-components';

export const ListaContainer = styled.section`
    width: 100%;
    max-width: 820px;

    margin: 32px auto 0;
    padding: 36px;

    background-color: ${({ theme }) => theme.cores.superficie};
    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 12px;
    box-shadow: 0 2px 4px rgba(15, 23, 42, 0.05);


    p {
        color: ${({ theme }) => theme.cores.texto};
    }

    @media (max-width: 600px) {
        padding: 24px;
    }
`;

export const Cabecalho = styled.div`
    display: flex;
    align-items: baseline;
    gap: 6px;

    margin-bottom: 24px;
`;

export const Titulo = styled.h2`
    margin: 0;

    color: ${({ theme }) => theme.cores.titulo};
    font-size: 21px;
    font-weight: 700;
`;

export const Contador = styled.span`
    color: #898A8C;
    font-size: 15px;
    font-weight: 500;
`;

export const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;

    @media (max-width: 750px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 500px) {
        grid-template-columns: 1fr;
    }
`;