
import { FaEdit, FaTrash, FaExternalLinkAlt } from 'react-icons/fa';

import type { CursoComPlataforma } from '../../../types/curso.types';

import {
    Card,
    Cabecalho,
    Plataforma,
    Status,
    ImagemContainer,
    Inicial,
    Nome,
    ProgressoContainer,
    ProgressoInformacoes,
    BarraProgresso,
    ProgressoPreenchido,
    MensagemConclusao,
    Acoes,
    BotaoAcao
} from './style';

interface CardCursoProps {
    curso: CursoComPlataforma;
    onEditar: (curso: CursoComPlataforma) => void;
    onExcluir: (id: number) => void;
}

function CardCurso({
    curso,
    onEditar,
    onExcluir
}: CardCursoProps) {
    const concluido = curso.status === 'concluido';

    const dataConclusao = curso.data_conclusao
        ? new Date(`${curso.data_conclusao.slice(0, 10)}T00:00:00`)
            .toLocaleDateString('pt-BR')
        : '';

    return (
        <Card>
            <Cabecalho>
                <Plataforma title={curso.plataforma_nome}>
                    {curso.plataforma_nome}
                </Plataforma>

                <Status $concluido={concluido}>
                    {concluido ? 'Concluído' : 'Em progresso'}
                </Status>
            </Cabecalho>

            <ImagemContainer>
                <Inicial>
                    {curso.nome.charAt(0).toUpperCase()}
                </Inicial>
            </ImagemContainer>

            <Nome title={curso.nome}>
                {curso.nome}
            </Nome>

            {concluido ? (
                <MensagemConclusao>
                    {dataConclusao
                        ? `Concluído em ${dataConclusao}`
                        : 'Curso concluído'
                    }

                </MensagemConclusao>
            ) : (
                <ProgressoContainer>
                    <ProgressoInformacoes>
                        <span>Progresso</span>
                        <span>{curso.progresso}%</span>
                    </ProgressoInformacoes>

                    <BarraProgresso>
                        <ProgressoPreenchido
                            $progresso={curso.progresso}
                        />
                    </BarraProgresso>
                </ProgressoContainer>
            )}

            <Acoes>
                {curso.url?.trim() && (
                    <BotaoAcao
                        as="a"
                        href={curso.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Acessar ${curso.nome}`}
                        title="Acessar curso"
                    >
                        <FaExternalLinkAlt />
                    </BotaoAcao>
                )}
                
                <BotaoAcao
                    type="button"
                    onClick={() => onEditar(curso)}
                    aria-label={`Editar ${curso.nome}`}
                    title="Editar curso"
                >
                    <FaEdit />
                </BotaoAcao>

                <BotaoAcao
                    type="button"
                    $excluir
                    onClick={() => onExcluir(curso.id)}
                    aria-label={`Excluir ${curso.nome}`}
                    title="Excluir curso"
                >
                    <FaTrash />
                </BotaoAcao>
            </Acoes>
        </Card>
    );
}

export default CardCurso;
