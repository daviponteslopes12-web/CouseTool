import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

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
            confirmButtonText: 'Fechar'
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
            reverseButtons: true
        });

        return resultado.isConfirmed;
    }
};