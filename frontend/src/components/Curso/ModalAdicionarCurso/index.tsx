
import { useState, type FormEvent } from 'react';
import { FaTimes, FaLink } from 'react-icons/fa';

import type { PlataformaComCursos } from '../../../types/plataforma.types';
import type { NovoCurso } from '../../../types/curso.types';

import UploadArea from '../../UploadArea';

import { apiCurso } from '../../../services/apiCurso';

import { alerta } from '../../../utils/alertas';
import { obterMensagemErro } from '../../../utils/obterMensagemErro';

import {
    Sobreposicao,
    ModalContainer,
    ModalCabecalho,
    ModalTitulo,
    BotaoFechar,
    ModalConteudo,
    CampoGrupo,
    Label,
    Select,
    Input,
    LinkContainer,
    BotaoLink,
    StatusContainer,
    BotaoStatus,
    CampoProgresso,
    InputProgresso,
    Sufixo,
    CampoDescricao,
    ModalRodape,
    BotaoCancelar,
    BotaoSalvar
} from './style';

interface ModalAdicionarCursoProps {
    plataformas: PlataformaComCursos[];
    onClose: () => void;
}

type StatusCurso = 'em_progresso' | 'concluido';

function ModalAdicionarCurso({
    plataformas,
    onClose
}: ModalAdicionarCursoProps) {
    const [idPlataforma, setIdPlataforma] = useState('');
    const [nome, setNome] = useState('');
    const [url, setUrl] = useState('');
    const [status, setStatus] = useState<StatusCurso>('em_progresso');
    const [progresso, setProgresso] = useState('0');
    const [dataConclusao, setDataConclusao] = useState('');
    const [certificado, setCertificado] = useState<File | null>(null);
    const [descricao, setDescricao] = useState('');
    const [cargaHoraria, setCargaHoraria] = useState('');


    const salvarCurso = async (evento: FormEvent<HTMLFormElement>) => {
        evento.preventDefault();

        try {
            const dados: NovoCurso = {
                id_plataforma: Number(idPlataforma),
                nome: nome.trim(),
                carga_horaria: Number(cargaHoraria),
                descricao: descricao.trim() || null,
                url: url.trim() || null,
                status,
                progresso: status === 'concluido' ? 100 : Number(progresso),
                data_conclusao: status === 'concluido' ? dataConclusao : null
            };

            await apiCurso.Criar(dados, certificado);

            alerta.sucesso('Curso cadastrado com sucesso!');
            onClose();

        } catch (error) {
            alerta.erro(
                obterMensagemErro(error, 'Não foi possível cadastrar o curso.')
            );
        }
    };

    return (
        <Sobreposicao onMouseDown={onClose}>
            <ModalContainer onMouseDown={(evento) => evento.stopPropagation()}>
                <ModalCabecalho>
                    <ModalTitulo>Adicionar Curso</ModalTitulo>

                    <BotaoFechar
                        type="button"
                        onClick={onClose}
                        aria-label="Fechar modal"
                    >
                        <FaTimes />
                    </BotaoFechar>
                </ModalCabecalho>

                <form onSubmit={salvarCurso}>
                    <ModalConteudo>
                        <CampoGrupo>
                            <Label htmlFor="plataforma">Plataforma</Label>

                            <Select
                                id="plataforma"
                                value={idPlataforma}
                                onChange={(evento) =>
                                    setIdPlataforma(evento.target.value)
                                }
                                required
                            >
                                <option value="" disabled>
                                    Selecione uma plataforma
                                </option>

                                {plataformas.map((plataforma) => (
                                    <option
                                        key={plataforma.id}
                                        value={plataforma.id}
                                    >
                                        {plataforma.nome}
                                    </option>
                                ))}
                            </Select>
                        </CampoGrupo>

                        <CampoGrupo>
                            <Label htmlFor="nome">Nome do curso</Label>

                            <Input
                                id="nome"
                                value={nome}
                                onChange={(evento) => setNome(evento.target.value)}
                                placeholder="Ex: Introdução ao React"
                                required
                            />
                        </CampoGrupo>

                        <CampoGrupo>
                            <Label htmlFor="cargaHoraria">Carga horária (horas)</Label>

                            <Input
                                id="cargaHoraria"
                                type="number"
                                min="1"
                                step="1"
                                value={cargaHoraria}
                                onChange={(evento) => setCargaHoraria(evento.target.value)}
                                placeholder="Ex: 40"
                                required
                            />
                        </CampoGrupo>

                        <CampoGrupo>
                            <Label htmlFor="url">Link do curso (opcional)</Label>

                            <LinkContainer>
                                <Input
                                    id="url"
                                    type="url"
                                    value={url}
                                    onChange={(evento) => setUrl(evento.target.value)}
                                    placeholder="https://..."
                                />

                                <BotaoLink
                                    type="button"
                                    disabled={!url.trim()}
                                    onClick={() => window.open(
                                        url,
                                        '_blank',
                                        'noopener,noreferrer'
                                    )}
                                    aria-label="Abrir link do curso"
                                >
                                    <FaLink />
                                </BotaoLink>
                            </LinkContainer>
                        </CampoGrupo>

                        <CampoGrupo>
                            <Label>Status do curso</Label>

                            <StatusContainer>
                                <BotaoStatus
                                    type="button"
                                    $selecionado={status === 'em_progresso'}
                                    onClick={() => setStatus('em_progresso')}
                                >
                                    Em Progresso
                                </BotaoStatus>

                                <BotaoStatus
                                    type="button"
                                    $selecionado={status === 'concluido'}
                                    onClick={() => setStatus('concluido')}
                                >
                                    Concluído
                                </BotaoStatus>
                            </StatusContainer>
                        </CampoGrupo>

                        {status === 'em_progresso' ? (
                            <CampoGrupo>
                                <Label htmlFor="progresso">Progresso</Label>

                                <CampoProgresso>
                                    <InputProgresso
                                        id="progresso"
                                        type="range"
                                        min="0"
                                        max="100"
                                        step="1"
                                        value={progresso}
                                        onChange={(evento) =>
                                            setProgresso(evento.target.value)
                                        }
                                    />

                                    <Sufixo>{progresso}%</Sufixo>
                                </CampoProgresso>
                            </CampoGrupo>
                        ) : (
                            <CampoGrupo>
                                <Label htmlFor="dataConclusao">
                                    Data de conclusão
                                </Label>

                                <Input
                                    id="dataConclusao"
                                    type="date"
                                    value={dataConclusao}
                                    onChange={(evento) =>
                                        setDataConclusao(evento.target.value)
                                    }
                                    required
                                />
                            </CampoGrupo>
                        )}

                        <CampoGrupo>
                            <Label>Certificado (opcional)</Label>

                            <UploadArea
                                arquivo={certificado}
                                onChange={setCertificado}
                            />
                        </CampoGrupo>

                        <CampoGrupo>
                            <Label htmlFor="descricao">
                                Descrição (opcional)
                            </Label>

                            <CampoDescricao
                                id="descricao"
                                value={descricao}
                                onChange={(evento) =>
                                    setDescricao(evento.target.value)
                                }
                                placeholder="Adicione uma descrição sobre o curso..."
                                rows={4}
                            />
                        </CampoGrupo>
                    </ModalConteudo>

                    <ModalRodape>
                        <BotaoCancelar type="button" onClick={onClose}>
                            Cancelar
                        </BotaoCancelar>

                        <BotaoSalvar type="submit">
                            Salvar Curso
                        </BotaoSalvar>
                    </ModalRodape>
                </form>
            </ModalContainer>
        </Sobreposicao>
    );
}

export default ModalAdicionarCurso;
