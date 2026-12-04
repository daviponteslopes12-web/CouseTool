import Navbar from '../../components/Navbar';
import PlataformaForm from '../../components/Plataforma/PlataformaForm';

import {
    HomeContainer,
    Conteudo,
    Introducao,
    Titulo,
    Destaque,
    Subtitulo
} from './style';

function Home() {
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

                <PlataformaForm />
            </Conteudo>
        </HomeContainer>
    );
}

export default Home;