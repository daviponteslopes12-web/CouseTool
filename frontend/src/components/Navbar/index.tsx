
import { useLocation, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaPlus } from 'react-icons/fa';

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
