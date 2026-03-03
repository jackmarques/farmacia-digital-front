import { Link} from "react-router-dom";

function Navbar() {

    return(
        <> 
            <div className="w-full flex justify-center py-4 bg-indigo-900 text-white">
                <div className="container flex justify-between text-lg mx-8">
                    <Link to="/home" className="text-2xl font-bold">Farmácia Digital</Link>
                    
                    <div className="flex gap-10">
                        <Link to='/categorias' className="hover:underline">Lista Categorias</Link>
                        <Link to='/cadastrarcategoria' className="hover:underline">Cadastrar Categoria</Link>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Navbar;