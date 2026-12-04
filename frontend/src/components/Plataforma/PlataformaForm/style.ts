import styled from 'styled-components';

export const FormContainer = styled.section`
    width: 100%;
    max-width: 820px;

    margin: 0 auto;
    padding: 36px;

    background-color: ${({ theme }) => theme.cores.superficie};
    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 12px;
    box-shadow: 0 2px 4px rgba(15, 23, 42, 0.05);

    @media (max-width: 600px) {
        padding: 24px;
    }
`;

export const FormTitulo = styled.h2`
    margin: 0 0 24px;

    color: ${({ theme }) => theme.cores.titulo};
    font-size: 21px;
    font-weight: 600;
`;

export const Form = styled.form`
    display: flex;
    align-items: center;
    gap: 12px;

    @media (max-width: 600px) {
        flex-direction: column;
        align-items: stretch;
    }
`;

export const Input = styled.input`
    flex: 1;
    min-width: 0;
    height: 48px;

    padding: 0 20px;

    color: ${({ theme }) => theme.cores.titulo};
    background-color: ${({ theme }) => theme.cores.superficie};

    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 8px;

    font-size: 15px;

    &::placeholder {
        color: ${({ theme }) => theme.cores.texto};
        opacity: 0.7;
    }

    &:focus {
        outline: none;
        border-color: ${({ theme }) => theme.cores.primaria};
    }
`;

export const Botao = styled.button`
    height: 48px;
    padding: 0 26px;

    color: #FFFFFF;
    background-color: ${({ theme }) => theme.cores.primaria};

    border: none;
    border-radius: 8px;

    font-size: 15px;
    font-weight: 600;

    cursor: pointer;
    transition: opacity 0.2s;

    &:hover {
        opacity: 0.9;
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }

    @media (max-width: 600px) {
        width: 100%;
    }
`;