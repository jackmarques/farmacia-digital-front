import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import { ToastAlerta } from "../../../utils/ToastAlerta";
import type Categoria from "../../../models/Categoria";

function FormCategoria() {

    const navigate = useNavigate();

    const [categoria, setCategoria] = useState<Categoria>({
        id: 0,
        nome: '',
        descricao: ''
    });

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria);
        } catch (error: any) {
            ToastAlerta("Erro ao buscar categoria.", "erro");
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id);
        }
    }, [id]);

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        });
    }

    function retornar() {
        navigate('/categorias');
    }

    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        try {

            if (id !== undefined) {
                await atualizar(`/categorias`, categoria, setCategoria);
                ToastAlerta('Categoria atualizada com sucesso!', 'sucesso');
            } else {
                await cadastrar(`/categorias`, categoria, setCategoria);
                ToastAlerta('Categoria cadastrada com sucesso!', 'sucesso');
            }

            retornar();

        } catch (error: any) {
            ToastAlerta('Erro ao salvar categoria.', 'erro');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="container flex flex-col items-center justify-center mx-auto">

            <h1 className="text-4xl text-center my-4 font-bold">
                {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
            </h1>

            <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
                <div className="flex flex-col gap-2">

                    <label className="font-bold">Nome:</label>
                    <input
                        type="text"
                        name="nome"
                        placeholder="Digite o nome da categoria"
                        className="border-2 border-slate-700 rounded p-2"
                        value={categoria.nome ?? ''}
                        onChange={atualizarEstado}
                    />

                    <label className="font-bold">Descrição:</label>
                    <input
                        type="text"
                        name="descricao"
                        placeholder="Digite a descrição da categoria"
                        className="border-2 border-slate-700 rounded p-2"
                        value={categoria.descricao ?? ''}
                        onChange={atualizarEstado}
                    />

                </div>

                <div className="flex gap-8">

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="rounded text-slate-100 bg-indigo-400 hover:bg-indigo-800 w-1/2 py-2 mx-auto flex justify-center disabled:opacity-50"
                    >
                        {isLoading
                            ? "Salvando..."
                            : id === undefined
                                ? "Cadastrar"
                                : "Atualizar"}
                    </button>

                    <button
                        type="button"
                        onClick={retornar}
                        className="rounded text-slate-100 bg-red-500 hover:bg-red-700 w-1/2 py-2 mx-auto flex justify-center"
                    >
                        Cancelar
                    </button>

                </div>
            </form>
        </div>
    );
}

export default FormCategoria;