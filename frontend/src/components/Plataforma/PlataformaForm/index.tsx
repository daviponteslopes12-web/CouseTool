import { useState, type FormEvent } from 'react';

import axios from "axios";

import { apiPlataforma } from '../../../services/apiPlataforma';
import { alerta } from '../../../utils/alertas';
import { obterMensagemErro } from '../../../utils/obterMensagemErro';

import {
    FormContainer,
    FormTitulo,
    Form,
    Input,
    Botao
} from './style';

interface PlataformaFormProps {
    onAdicionada: () => void;
}

function PlataformaForm({ onAdicionada }: PlataformaFormProps) {
    const [url, setUrl] = useState('');
    const [carregando, setCarregando] = useState(false);

    const adicionarPlataforma = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!url.trim()) {
            alerta.erro('Informe a URL da plataforma.');
            return;
        }

        try {
            setCarregando(true);

            await apiPlataforma.Criar(url.trim());

            setUrl('');
            onAdicionada();

            alerta.sucesso('Plataforma adicionada com sucesso!');
        } catch (error) {
            if (
                axios.isAxiosError<{
                    tipo?: string;
                    mensagem?: string;
                    plataformaId?: number;
                }>(error) &&
                error.response?.data.tipo === 'reativacao_necessaria'
            ) {
                const { plataformaId } = error.response.data;

                const confirmou = await alerta.confirmar(
                    'Plataforma já cadastrada',
                    'Já existe uma plataforma com essa URL cadastrada e desativada. Deseja reativá-la?',
                    'Reativar'
                );

                if (!confirmou) return;

                try {
                    await apiPlataforma.Reativar(plataformaId!);

                    setUrl('');
                    onAdicionada();

                    alerta.sucesso('Plataforma reativada com sucesso!');
                } catch (erroReativacao) {
                    alerta.erro(
                        obterMensagemErro(
                            erroReativacao,
                            'Não foi possível reativar a plataforma.'
                        )
                    );
                }

                return;
            }

            alerta.erro(
                obterMensagemErro(error, 'Não foi possível adicionar a plataforma.')
            );
        } finally {
            setCarregando(false);
        }
    };

    return (
        <FormContainer>
            <FormTitulo>Adicionar Plataforma</FormTitulo>

            <Form onSubmit={adicionarPlataforma}>
                <Input
                    type="text"
                    value={url}
                    onChange={(event) => setUrl(event.target.value)}
                    placeholder="Cole a URL do site (ex: udemy.com, coursera.org)"
                />

                <Botao type="submit" disabled={carregando}>
                    {carregando ? 'Adicionando...' : 'Adicionar'}
                </Botao>
            </Form>
        </FormContainer>
    );
}

export default PlataformaForm;