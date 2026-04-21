const Navbar: React.FC<{ handleOpenCreate: () => void }> = ({
    handleOpenCreate,
}) => {
    return (
        <nav className="px-4 py-2.5">
            <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
                {/* Nombre de la App / Logo */}
                <a href="/" className="flex items-center">
                    <span className="self-center text-2xl font-bold whitespace-nowrap">
                        Categorias
                    </span>
                </a>
                {/* Botón de Acción / Perfil */}
                <div className="flex items-center md:order-2">
                    <button
                        className="text-white bg-blue-400 hover:bg-blue-500 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 transition-all"
                        onClick={handleOpenCreate}
                    >
                        Nueva Categoría
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
