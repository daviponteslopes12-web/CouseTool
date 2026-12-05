
import styled from 'styled-components';

interface BotaoStatusProps {
    $selecionado: boolean;
}

export const Sobreposicao = styled.div`
    position: fixed;
    inset: 0;
    z-index: 1000;

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 20px;

    background-color: rgba(15, 23, 42, 0.55);
    backdrop-filter: blur(3px);
`;

export const ModalContainer = styled.div`
    width: 100%;
    max-width: 600px;
    max-height: 90vh;
    min-width: 0;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;

    overflow: hidden;

    background-color: ${({ theme }) => theme.cores.superficie};
    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 14px;

    box-shadow: 0 15px 40px rgba(15, 23, 42, 0.2);

    & > form {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        min-width: 0;
        overflow: hidden;
    }
`;

export const ModalCabecalho = styled.div`
    position: relative;

    display: flex;
    align-items: center;
    justify-content: center;

    flex-shrink: 0;
    padding: 22px 24px;

    border-bottom: 1px solid ${({ theme }) => theme.cores.borda};
`;

export const ModalTitulo = styled.h2`
    margin: 0;

    color: ${({ theme }) => theme.cores.titulo};
    font-size: 22px;
    font-weight: 800;
    text-align: center;
`;

export const BotaoFechar = styled.button`
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);

    width: 32px;
    height: 32px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: ${({ theme }) => theme.cores.texto};
    background-color: transparent;

    border: none;
    border-radius: 7px;

    cursor: pointer;
    transition: color 0.2s ease, background-color 0.2s ease;

    &:hover {
        color: #DC2626;
        background-color: #FEE2E2;
    }
`;

export const ModalConteudo = styled.div`
    flex: 1;
    min-height: 0;
    min-width: 0;
    box-sizing: border-box;

    padding: 24px;

    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }
`;

export const CampoGrupo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 9px;

    width: 100%;
    min-width: 0;
    box-sizing: border-box;

    margin-bottom: 22px;

    &:last-child {
        margin-bottom: 0;
    }
`;

export const Label = styled.label`
    color: ${({ theme }) => theme.cores.titulo};
    font-size: 16px;
    font-weight: 700;
`;

const estiloCampo = `
    width: 100%;
    min-width: 0;
    height: 44px;
    box-sizing: border-box;

    padding: 0 13px;

    color: #0F172A;
    background-color: #FFFFFF;

    border: 1px solid #E2E8F0;
    border-radius: 7px;

    font-family: inherit;
    font-size: 16px;

    transition: border-color 0.2s ease;

    &:focus {
        outline: none;
        border-color: #2563EB;
    }

    &::placeholder {
        color: #A1A4B1;
    }
`;

export const Input = styled.input`
    ${estiloCampo}
`;

export const Select = styled.select`
    ${estiloCampo}
    cursor: pointer;
`;

export const LinkContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 9px;

    width: 100%;
    min-width: 0;

    & > input {
        flex: 1;
    }
`;

export const BotaoLink = styled.button`
    width: 44px;
    height: 44px;
    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;

    color: ${({ theme }) => theme.cores.primaria};
    background-color: ${({ theme }) => theme.cores.superficieSecundaria};

    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 7px;

    cursor: pointer;

    &:hover:not(:disabled) {
        background-color: #DBEAFE;
    }

    &:disabled {
        opacity: 0.4;
        cursor: not-allowed;
    }
`;

export const StatusContainer = styled.div`
    display: flex;
    gap: 10px;

    width: 100%;
    min-width: 0;
`;

export const BotaoStatus = styled.button<BotaoStatusProps>`
    flex: 1;
    min-width: 0;
    height: 42px;

    color: ${({ $selecionado, theme }) =>
        $selecionado ? '#FFFFFF' : theme.cores.texto};

    background-color: ${({ $selecionado, theme }) =>
        $selecionado ? theme.cores.primaria : theme.cores.superficie};

    border: 1px solid ${({ $selecionado, theme }) =>
        $selecionado ? theme.cores.primaria : theme.cores.borda};

    border-radius: 7px;

    font-family: inherit;
    font-size: 16px;
    font-weight: 700;

    cursor: pointer;

    transition: all 0.2s ease;

    &:hover {
        border-color: ${({ theme }) => theme.cores.primaria};
    }
`;

export const CampoProgresso = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;

    width: 100%;
    min-width: 0;
`;

export const InputProgresso = styled.input`
    flex: 1;
    min-width: 0;
    width: 100%;

    accent-color: ${({ theme }) => theme.cores.primaria};

    cursor: pointer;
`;

export const Sufixo = styled.span`
    min-width: 42px;

    color: ${({ theme }) => theme.cores.texto};
    font-size: 15px;
    font-weight: 700;
    text-align: right;
`;

export const CampoDescricao = styled.textarea`
    width: 100%;
    min-width: 0;
    min-height: 120px;
    box-sizing: border-box;

    padding: 12px 13px;

    resize: vertical;

    color: #0F172A;
    background-color: #FFFFFF;

    border: 1px solid #E2E8F0;
    border-radius: 7px;

    font-family: inherit;
    font-size: 16px;

    &:focus {
        outline: none;
        border-color: #2563EB;
    }

    &::placeholder {
        color: #A1A4B1;
    }
`;

export const ModalRodape = styled.div`
    display: flex;
    justify-content: flex-end;
    gap: 12px;

    flex-shrink: 0;
    padding: 18px 24px;

    border-top: 1px solid ${({ theme }) => theme.cores.borda};
`;

export const BotaoCancelar = styled.button`
    height: 42px;
    padding: 0 20px;

    color: ${({ theme }) => theme.cores.texto};
    background-color: transparent;

    border: 1px solid ${({ theme }) => theme.cores.borda};
    border-radius: 7px;

    font-family: inherit;
    font-size: 16px;
    font-weight: 700;

    cursor: pointer;

    &:hover {
        background-color: ${({ theme }) => theme.cores.superficieSecundaria};
    }
`;

export const BotaoSalvar = styled.button`
    height: 42px;
    padding: 0 22px;

    color: #FFFFFF;
    background-color: ${({ theme }) => theme.cores.primaria};

    border: none;
    border-radius: 7px;

    font-family: inherit;
    font-size: 16px;
    font-weight: 700;

    cursor: pointer;

    &:hover {
        background-color: #1D4ED8;
    }
`;
