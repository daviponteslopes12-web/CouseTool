import Swal from 'sweetalert2';
import { toast } from 'react-toastify';


const obterEstiloModal = () => {
    const temaEscuro = localStorage.getItem('tema') === 'dark';

    return {
        background: temaEscuro ? '#1E293B' : '#FFFFFF',
        color: temaEscuro ? '#E2E8F0' : '#0F172A',
        confirmButtonColor: '#2563EB',
        cancelButtonColor: temaEscuro ? '#334155' : '#E2E8F0'
    };
};


export const alerta = {
    sucesso: (mensagem: string): void => {
        toast.success(mensagem, {
            position: 'bottom-right',
            autoClose: 3000
        });
    },

    erro: (mensagem: string): void => {
        Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: mensagem,
            confirmButtonText: 'Fechar',
            ...obterEstiloModal(),
            buttonsStyling: true,
            customClass: {
                popup: 'modal-coursetool',
                confirmButton: 'botao-confirmar'
            }
        });
    },

    confirmar: async (
        titulo: string,
        mensagem: string,
        textoConfirmar = 'Confirmar'
    ): Promise<boolean> => {
        const resultado = await Swal.fire({
            icon: 'warning',
            title: titulo,
            text: mensagem,
            showCancelButton: true,
            confirmButtonText: textoConfirmar,
            cancelButtonText: 'Cancelar',
            reverseButtons: true,
            ...obterEstiloModal(),
            buttonsStyling: true,
            customClass: {
                popup: 'modal-coursetool',
                confirmButton: 'botao-confirmar',
                cancelButton: 'botao-cancelar'
            }
        });

        return resultado.isConfirmed;
    }
};