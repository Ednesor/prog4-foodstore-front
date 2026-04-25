import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CategoriasPage } from '../modules/categorias/pages/CategoriasPage';
import { IngredientesPage } from '../modules/ingredientes/pages/IngredientesPage';
import { ProductosPage } from '../modules/productos/pages/ProductosPage';
import { ProductoDetallePage } from '../modules/productos/pages/ProductoDetallePage';

const Navbar = () => (
  <nav className="px-4 py-3 bg-white shadow-sm border-b border-gray-200">
    <div className="flex flex-wrap justify-between items-center mx-auto max-w-7xl">
      <Link to="/" className="flex items-center">
        <span className="self-center text-xl font-bold whitespace-nowrap text-gray-800">
          FoodStore
        </span>
      </Link>
      <div className="flex items-center space-x-4 md:order-2">
        <Link
          to="/categorias"
          className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
        >
          Categorías
        </Link>
        <Link
          to="/ingredientes"
          className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
        >
          Ingredientes
        </Link>
        <Link
          to="/productos"
          className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
        >
          Productos
        </Link>
      </div>
    </div>
  </nav>
);

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <div className="bg-blue-50 min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/categorias" element={<CategoriasPage />} />
          <Route path="/ingredientes" element={<IngredientesPage />} />
          <Route path="/productos" element={<ProductosPage />} />
          <Route path="/productos/:id" element={<ProductoDetallePage />} />
          <Route
            path="/"
            element={
              <div className="flex items-center justify-center h-64">
                <h2 className="text-2xl font-bold text-gray-400">
                  Bienvenido a FoodStore
                </h2>
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
};