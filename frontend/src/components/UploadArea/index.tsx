import { useRef, useState } from 'react';
import {
    FaCamera,
    FaFilePdf,
    FaTimes
} from 'react-icons/fa';

import {
    UploadContainer,
    InputArquivo,
    AreaUpload,
    IconeUpload,
    TextoUpload,
    TextoSecundario,
    ImagemPreview,
    BotaoRemover
} from './style';

interface UploadAreaProps {
    arquivo: File | null;
    onChange: (arquivo: File | null) => void;
}

function UploadArea({ arquivo, onChange }: UploadAreaProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const [preview, setPreview] = useState<string | null>(null);
    const [arrastando, setArrastando] = useState(false);
    const [erro, setErro] = useState('');

    const selecionarArquivo = (file?: File) => {
        if (!file) return;

        const tiposPermitidos = [
            'application/pdf',
            'image/jpeg',
            'image/png'
        ];

        if (!tiposPermitidos.includes(file.type)) {
            setErro('Selecione um arquivo PDF, JPG ou PNG.');
            setPreview(null);
            onChange(null);

            if (inputRef.current) {
                inputRef.current.value = '';
            }

            return;
        }

        setErro('');

        if (file.type === 'application/pdf') {
            setPreview(null);
            onChange(file);
            return;
        }

        const leitor = new FileReader();

        leitor.onload = () => {
            setPreview(leitor.result as string);
            onChange(file);
        };

        leitor.readAsDataURL(file);
    };

    const removerArquivo = () => {
        setPreview(null);
        setErro('');
        onChange(null);

        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    const abrirSeletor = () => {
        inputRef.current?.click();
    };

    return (
        <UploadContainer>
            <InputArquivo
                ref={inputRef}
                type="file"
                accept="application/pdf,image/jpeg,image/png"
                onChange={(evento) =>
                    selecionarArquivo(evento.target.files?.[0])
                }
            />

            <AreaUpload
                $arrastando={arrastando}
                $comArquivo={Boolean(arquivo)}
                onClick={abrirSeletor}
                onDragOver={(evento) => {
                    evento.preventDefault();
                    setArrastando(true);
                }}
                onDragLeave={() => setArrastando(false)}
                onDrop={(evento) => {
                    evento.preventDefault();
                    setArrastando(false);
                    selecionarArquivo(evento.dataTransfer.files[0]);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(evento) => {
                    if (evento.key === 'Enter' || evento.key === ' ') {
                        evento.preventDefault();
                        abrirSeletor();
                    }
                }}
            >
                {preview ? (
                    <ImagemPreview src={preview} alt="Prévia do certificado" />
                ) : arquivo ? (
                    <>
                        <IconeUpload>
                            <FaFilePdf />
                        </IconeUpload>

                        <TextoUpload>
                            Certificado PDF selecionado
                        </TextoUpload>
                    </>
                ) : (
                    <>
                        <IconeUpload>
                            <FaCamera />
                        </IconeUpload>

                        <TextoUpload>
                            Clique ou arraste um certificado
                        </TextoUpload>

                        <TextoSecundario>
                            PDF, JPG ou PNG
                        </TextoSecundario>
                    </>
                )}

                {preview && (
                    <BotaoRemover
                        type="button"
                        aria-label="Remover imagem"
                        onClick={(evento) => {
                            evento.stopPropagation();
                            removerArquivo();
                        }}
                    >
                        <FaTimes />
                    </BotaoRemover>
                )}
            </AreaUpload>

            {erro && <TextoSecundario $erro>{erro}</TextoSecundario>}

            {arquivo && (
                <TextoSecundario>
                    {arquivo.name}
                </TextoSecundario>
            )}
        </UploadContainer>
    );
}

export default UploadArea;