import { useCallback, useEffect, useState } from 'react';

import Navbar from '../../components/Navbar';
import PlataformaForm from '../../components/Plataforma/PlataformaForm';
import PlataformaList from '../../components/Plataforma/PlataformaList';

import { apiPlataforma } from '../../services/apiPlataforma';
import type { PlataformaComCursos } from '../../types/plataforma.types';

import { alerta } from '../../utils/alertas';
import { obterMensagemErro } from '../../utils/obterMensagemErro';

import {
    HomeContainer,
    Conteudo,
    Introducao,
    Titulo,
    Destaque,
    Subtitulo
} from './style';

function Home() {
    const [plataformas, setPlataformas] = useState<PlataformaComCursos[]>([]);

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

    useEffect(() => {
        carregarPlataformas();
    }, [carregarPlataformas]);

    const removerPlataforma = (id: number) => {
        setPlataformas((atuais) =>
            atuais.filter((plataforma) => plataforma.id !== id)
        );
    };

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
                />
            </Conteudo>
        </HomeContainer>
    );
}

export default Home;