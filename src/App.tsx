import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import CategoriaList from "./components/CategoriaList/CategoriaList";
import {
    type CategoriaCreate,
    type CategoriaResponse,
} from "./types/categoria";
import CategoriaModal from "./components/CategoriaModal/CategoriaModal";

function App() {
    const [categorias, setCategorias] = useState<CategoriaResponse[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] =
        useState<CategoriaResponse | null>(null);

    const API_URL = "http://localhost:8000/categorias";

    useEffect(() => {
        let isMounted = true;

        async function loadData() {
            try {
                const response = await fetch(API_URL);
                const data = await response.json();

                if (isMounted) {
                    setCategorias(data);
                    setLoading(false);
                }
            } catch (error) {
                console.error("Error:", error);
                if (isMounted) setLoading(false);
            }
        }

        loadData();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleOpenCreate = () => {
        setSelectedCategory(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (id: number) => {
        const cat = categorias.find((c) => c.id === id);
        if (cat) {
            setSelectedCategory(cat);
            setIsModalOpen(true);
        }
    };

    const fetchCategorias = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setCategorias(data);
        } catch (error) {
            console.error("Error al obtener categorías:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (data: CategoriaCreate) => {
        try {
            const url = selectedCategory
                ? `${API_URL}/${selectedCategory.id}`
                : `${API_URL}/`;

            const method = selectedCategory ? "PUT" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error(
                    `Error al ${selectedCategory ? "actualizar" : "crear"}: ${response.statusText}`,
                );
            }

            await fetchCategorias();

            setIsModalOpen(false);
            setSelectedCategory(null);

            console.log(
                `Categoría ${selectedCategory ? "actualizada" : "creada"} con éxito`,
            );
        } catch (error) {
            console.error("Error en la operación:", error);
            alert("Hubo un error al guardar la categoría. Revisa la consola.");
        }
    };

    return (
        <div className="bg-blue-50 min-h-screen">
            <Navbar handleOpenCreate={handleOpenCreate} />

            <main className="container mx-auto p-6">
                {loading ? (
                    <p className="text-center text-gray-500">
                        Cargando categorías...
                    </p>
                ) : (
                    <CategoriaList
                        categorias={categorias}
                        onEditCategory={handleOpenEdit}
                    />
                )}
            </main>
            <CategoriaModal
                key={selectedCategory?.id ?? "new"}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                categoriaData={selectedCategory}
            />
        </div>
    );
}

export default App;
