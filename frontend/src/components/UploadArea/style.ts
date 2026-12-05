
import styled from 'styled-components';

interface AreaUploadProps {
    $arrastando: boolean;
    $comArquivo: boolean;
}

interface TextoSecundarioProps {
    $erro?: boolean;
}

export const UploadContainer = styled.div`
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
`;

export const InputArquivo = styled.input`
    display: none;
`;

export const AreaUpload = styled.div<AreaUploadProps>`
    position: relative;

    width: 100%;
    min-width: 0;
    min-height: 185px;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;

    padding: 20px;

    background-color: ${({ theme }) => theme.cores.superficie};
    border: 2px dashed ${({ $arrastando, theme }) =>
        $arrastando ? theme.cores.primaria : theme.cores.borda};
    border-radius: 12px;

    cursor: pointer;

    transition:
        border-color 0.2s ease,
        background-color 0.2s ease;

    &:hover {
        border-color: ${({ theme }) => theme.cores.primaria};
        background-color: ${({ theme }) => theme.cores.superficieSecundaria};
    }
`;

export const IconeUpload = styled.div`
    color: #A1A4B1;

    svg {
        font-size: 38px;
    }
`;

export const TextoUpload = styled.p`
    margin: 0;
    color: ${({ theme }) => theme.cores.texto};
    font-size: 15px;
    font-weight: 500;
    text-align: center;
`;

export const TextoSecundario = styled.p<TextoSecundarioProps>`
    margin: 0;
    color: ${({ $erro }) => $erro ? '#DC2626' : '#A1A4B1'};
    font-size: 13px;
    overflow-wrap: anywhere;
`;

export const ImagemPreview = styled.img`
    max-width: 100%;
    max-height: 220px;
    object-fit: contain;
    border-radius: 8px;
`;

export const BotaoRemover = styled.button`
    position: absolute;
    top: 10px;
    right: 10px;

    width: 28px;
    height: 28px;

    display: flex;
    align-items: center;
    justify-content: center;

    color: #FFFFFF;
    background-color: #DC2626;
    border: none;
    border-radius: 50%;

    cursor: pointer;

    transition: background-color 0.2s ease;

    &:hover {
        background-color: #B91C1C;
    }
`;
