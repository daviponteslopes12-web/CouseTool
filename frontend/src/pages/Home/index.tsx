import { useCallback, useEffect, useState } from 'react';
import { FaBookOpen, FaCheckCircle, FaClock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

//Componentes
import Navbar from '../../components/Navbar';
import PlataformaForm from '../../components/Plataforma/PlataformaForm';
import PlataformaList from '../../components/Plataforma/PlataformaList';
import StatusCard from '../../components/StatusCard';

//Services
import { apiPlataforma } from '../../services/apiPlataforma';
import { apiCurso } from '../../services/apiCurso';

//Types
import type { PlataformaComCursos } from '../../types/plataforma.types';
import type { CursoComPlataforma } from '../../types/curso.types';

//Utils
import { alerta } from '../../utils/alertas';
import { obterMensagemErro } from '../../utils/obterMensagemErro';

//Styles
import {
    HomeContainer,
    Conteudo,
    Introducao,
    Titulo,
    Destaque,
    Subtitulo,
    Estatisticas,
    BotaoDashboard,
} from './style';

function Home() {
    const [plataformas, setPlataformas] = useState<PlataformaComCursos[]>([]);
    const [cursos, setCursos] = useState<CursoComPlataforma[]>([]);

    const navegar = useNavigate();

    const totalCursos = cursos.length;

    const cursosConcluidos = cursos.filter(
        (curso) => curso.status === 'concluido'
    ).length;

    const cursosEmProgresso = cursos.filter(
        (curso) => curso.status === 'em_progresso'
    ).length;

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

    const removerPlataforma = (id: number) => {
        setPlataformas((atuais) =>
            atuais.filter((plataforma) => plataforma.id !== id)
        );
    };

    const atualizarNomePlataforma = (id: number, novoNome: string) => {
        setPlataformas((atuais) =>
            atuais.map((plataforma) =>
                plataforma.id === id
                    ? { ...plataforma, nome: novoNome }
                    : plataforma
            )
        );
    };

    // UseEffects
    useEffect(() => {
        carregarPlataformas();
    }, [carregarPlataformas]);

    useEffect(() => {
        carregarCursos();
    }, [carregarCursos]);


    return (
        <HomeContainer>
            <Navbar />

            <Conteudo>
                <Introducao>
                    <Titulo>
                        Organize seus <Destaque>certificados</Destaque>
                    </Titulo>

                    <Subtitulo>
                        Adicione as plataformas onde você estuda e gerencie
                        todos os seus cursos e certificados em um só lugar.
                    </Subtitulo>
                </Introducao>

                <PlataformaForm onAdicionada={carregarPlataformas} />

                <PlataformaList
                    plataformas={plataformas}
                    onDesativada={removerPlataforma}
                    onNomeAtualizado={atualizarNomePlataforma}
                />

                <Estatisticas>
                    <StatusCard
                        titulo="Cursos adicionados"
                        quantidade={totalCursos}
                        Icone={FaBookOpen}
                    />

                    <StatusCard
                        titulo="Concluídos"
                        quantidade={cursosConcluidos}
                        Icone={FaCheckCircle}
                    />

                    <StatusCard
                        titulo="Em progresso"
                        quantidade={cursosEmProgresso}
                        Icone={FaClock}
                    />
                </Estatisticas>
                <BotaoDashboard onClick={() => navegar('/dashboard')}>
                    Abrir Dashboard
                    <FaArrowRight />
                </BotaoDashboard>
            </Conteudo>
        </HomeContainer>
    );
}

export default Home;