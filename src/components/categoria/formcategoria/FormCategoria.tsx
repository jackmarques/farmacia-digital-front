import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";
import type Categoria from "../../../models/Categoria";

function FormCategoria() {

    const navigate = useNavigate();
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            if (error.toString().includes('401')) {

            }
        }
    }

    function cancel() {
        retornar();
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    function retornar() {
        navigate('/categorias')
    }

    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        if (id !== undefined) {
            try {
                await atualizar(`/categorias`, categoria, setCategoria)
                ToastAlerta('O tema foi atualizado com sucesso!', 'sucesso')
            } catch (error: any) {
                if (error.toString().includes('401')) {

                } else {
                    ToastAlerta('Erro ao atualizar a categoria.', 'erro')
                }
            }
        } else {
            try {
                await cadastrar(`/categorias`, categoria, setCategoria)
                ToastAlerta('A categoria foi cadastrada com sucesso!', 'sucesso')
            } catch (error: any) {
                if (error.toString().includes('401')) {

                } else {
                    ToastAlerta('Erro ao cadastrar categoria.', 'erro')
                }
            }
        }

        setIsLoading(false);
        retornar()
    }

    return (
        <div className="container flex flex-col items-center justify-center mx-auto">
            <h1 className="text-4xl text-center my-8">
                Cadastrar
            </h1>

            <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="descricao">Nome</label>
                    <input
                        type="text"
                        placeholder="Digite o nome da nova categoria"
                        name="nome"
                        className="border-2 border-slate-700 rounded p-2"
                    />
                    <label htmlFor="descricao">Descrição</label>
                    <input
                        type="text"
                        placeholder="Digite a descrição da nova categoria"
                        name="descricao"
                        className="border-2 border-slate-700 rounded p-2"
                    />
                </div>
                <div className="flex gap-8">
                    <button className="rounded text-slate-100 bg-indigo-400 hover:bg-indigo-800 w-1/2 py-2 mx-auto flex justify-center" type="submit">
                        Cadastrar
                    </button>
                    <button className="rounded text-slate-100 bg-red-500 hover:bg-indigo-800 w-1/2 py-2 mx-auto flex justify-center" 
                    type="button"
                    onClick={cancel}>
                        Cancelar
                    </button>
                </div>
            </form>
        </div>
    )
}

export default FormCategoria;