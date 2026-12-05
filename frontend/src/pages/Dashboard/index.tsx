
import { useCallback, useEffect, useState } from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import { LuArrowUpRight } from 'react-icons/lu';

import Navbar from '../../components/Navbar';
import ModalAdicionarCurso from '../../components/Curso/ModalAdicionarCurso';

import { apiPlataforma } from '../../services/apiPlataforma';
import { apiCurso } from '../../services/apiCurso';

import type { PlataformaComCursos } from '../../types/plataforma.types';
import type { CursoComPlataforma } from '../../types/curso.types';

import { alerta } from '../../utils/alertas';
import { obterMensagemErro } from '../../utils/obterMensagemErro';

import {
    DashboardContainer,
    Conteudo,
    FiltrosContainer,
    Filtro,
    BotaoPlataforma,
    BotaoAdicionarPrimeiroCurso,
    EstadoVazio,
    IconeVazio,
    MensagemVazia
} from './style';

function Dashboard() {
    const [plataformas, setPlataformas] = useState<PlataformaComCursos[]>([]);
    const [plataformaSelecionada, setPlataformaSelecionada] = useState<number | null>(null);
    const [cursos, setCursos] = useState<CursoComPlataforma[]>([]);
    const [modalAberto, setModalAberto] = useState(false);

    const estatisticas = {
        total: cursos.length,

        concluidos: cursos.filter(
            (curso) => curso.status === 'concluido'
        ).length,

        emProgresso: cursos.filter(
            (curso) => curso.status === 'em_progresso'
        ).length
    };

    const cursosFiltrados = cursos.filter((curso) => {
        if (plataformaSelecionada === null) {
            return true;
        }

        return curso.id_plataforma === plataformaSelecionada;
    });

    const carregarPlataformas = useCallback(() => {
        apiPlataforma.Listar()
            .then((resultado) => {
                setPlataformas(resultado);
            })
            .catch((error) => {
                alerta.erro(
                    obterMensagemErro(
                        error,
                        'Não foi possível carregar as plataformas.'
                    )
                );
            });
    }, []);

    const carregarCursos = useCallback(() => {
        apiCurso.Listar()
            .then((resultado) => {
                setCursos(resultado);
            })
            .catch((error) => {
                alerta.erro(
                    obterMensagemErro(
                        error,
                        'Não foi possível carregar os cursos.'
                    )
                );
            });
    }, []);

    const totalCursos = plataformas.reduce(
        (total, plataforma) => total + plataforma.quantidade_cursos,
        0
    );

    const plataformaAtual = plataformas.find(
        (plataforma) => plataforma.id === plataformaSelecionada
    );

    useEffect(() => {
        carregarPlataformas();
    }, [carregarPlataformas]);

    useEffect(() => {
        carregarCursos();
    }, [carregarCursos]);

    return (
        <DashboardContainer>
            <Navbar
                estatisticas={estatisticas}
                onAdicionarCurso={() => setModalAberto(true)}
            />

            <Conteudo>
                <FiltrosContainer>
                    <Filtro
                        $selecionado={plataformaSelecionada === null}
                        onClick={() => setPlataformaSelecionada(null)}
                    >
                        Todos ({totalCursos})
                    </Filtro>

                    {plataformas.map((plataforma) => (
                        <Filtro
                            key={plataforma.id}
                            $selecionado={plataformaSelecionada === plataforma.id}
                            onClick={() => setPlataformaSelecionada(plataforma.id)}
                        >
                            {plataforma.nome} ({plataforma.quantidade_cursos})
                        </Filtro>
                    ))}
                </FiltrosContainer>

                {plataformaAtual && (
                    <BotaoPlataforma
                        href={plataformaAtual.url}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <LuArrowUpRight fontSize={22} /> {plataformaAtual.nome}
                    </BotaoPlataforma>
                )}

                {cursosFiltrados.length === 0 && (
                    <EstadoVazio>
                        <IconeVazio>
                            <FaGraduationCap />
                        </IconeVazio>

                        <MensagemVazia>
                            Nenhum curso adicionado ainda.
                        </MensagemVazia>

                        <BotaoAdicionarPrimeiroCurso
                            type="button"
                            onClick={() => setModalAberto(true)}
                        >
                            Adicionar primeiro curso
                        </BotaoAdicionarPrimeiroCurso>
                    </EstadoVazio>
                )}
            </Conteudo>

            {modalAberto && (
                <ModalAdicionarCurso
                    plataformas={plataformas}
                    onClose={() => setModalAberto(false)}
                />
            )}
        </DashboardContainer>
    );
}

export default Dashboard;
