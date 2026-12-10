
import { useLocation, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaPlus, FaSun, FaMoon } from 'react-icons/fa';
import { useTema } from '../../context/temaContext/useTema';

import logoCourseTool from '../../assets/logoCourseTool.png';

import {
    NavbarContainer,
    NavbarContent,
    Logo,
    BotaoVoltar,
    LogoContainer,
    EstatisticasContainer,
    Estatistica,
    Numero,
    Descricao,
    BotaoAdicionarCurso,
    BotaoTema,
} from './style';

interface NavbarProps {
    estatisticas?: {
        total: number;
        concluidos: number;
        emProgresso: number;
    };
    onAdicionarCurso?: () => void;
}

function Navbar({ estatisticas, onAdicionarCurso }: NavbarProps) {
    const navegar = useNavigate();
    const localizacao = useLocation();
    const { temaAtual, alternarTema } = useTema();

    const estaNoDashboard = localizacao.pathname === '/dashboard';

    return (
        <NavbarContainer>
            <NavbarContent>
                <LogoContainer>
                    {estaNoDashboard && (
                        <BotaoVoltar
                            type="button"
                            onClick={() => navegar('/')}
                            aria-label="Voltar para Home"
                        >
                            <FaArrowLeft />
                        </BotaoVoltar>
                    )}

                    <Logo src={logoCourseTool} alt="CourseTool" />
                </LogoContainer>

                <BotaoTema
                    type="button"
                    onClick={alternarTema}
                    aria-label={temaAtual === 'light'
                        ? 'Ativar modo escuro'
                        : 'Ativar modo claro'}
                    title={temaAtual === 'light'
                        ? 'Ativar modo escuro'
                        : 'Ativar modo claro'}
                >
                    {temaAtual === 'light' ? <FaMoon /> : <FaSun />}
                </BotaoTema>

                {estaNoDashboard && estatisticas && (
                    <EstatisticasContainer>
                        <Estatistica>
                            <Numero>{estatisticas.total}</Numero>
                            <Descricao>cursos</Descricao>
                        </Estatistica>

                        <Estatistica>
                            <Numero>{estatisticas.concluidos}</Numero>
                            <Descricao>concluídos</Descricao>
                        </Estatistica>

                        <Estatistica>
                            <Numero>{estatisticas.emProgresso}</Numero>
                            <Descricao>em progresso</Descricao>
                        </Estatistica>

                        <BotaoAdicionarCurso
                            type="button"
                            onClick={onAdicionarCurso}
                        >
                            <FaPlus />
                            Curso
                        </BotaoAdicionarCurso>
                    </EstatisticasContainer>
                )}
            </NavbarContent>
        </NavbarContainer>
    );
}

export default Navbar;
