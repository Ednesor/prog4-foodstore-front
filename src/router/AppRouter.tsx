import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CategoriasPage } from '../modules/categorias/pages/CategoriasPage';
import { IngredientesPage } from '../modules/ingredientes/pages/IngredientesPage';
import { ProductosPage } from '../modules/productos/pages/ProductosPage';
import { ProductoDetallePage } from '../modules/productos/pages/ProductoDetallePage';
import { Utensils, Leaf, ShoppingBag, ChefHat } from 'lucide-react';

const Navbar = () => (
  <nav className="bg-white border-b border-cream-dark sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-terracotta to-spice flex items-center justify-center">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold text-display text-charcoal">Food</span>
            <span className="text-xl font-bold text-terracotta">Store</span>
          </div>
        </Link>
        <div className="flex items-center gap-1">
          <Link
            to="/categorias"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-warm-gray hover:bg-cream hover:text-terracotta transition-all duration-300"
          >
            <Utensils className="w-4 h-4" />
            <span className="hidden sm:inline">Categorías</span>
          </Link>
          <Link
            to="/ingredientes"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-warm-gray hover:bg-cream hover:text-terracotta transition-all duration-300"
          >
            <Leaf className="w-4 h-4" />
            <span className="hidden sm:inline">Ingredientes</span>
          </Link>
          <Link
            to="/productos"
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-warm-gray hover:bg-cream hover:text-terracotta transition-all duration-300"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Productos</span>
          </Link>
        </div>
      </div>
    </div>
  </nav>
);

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-cream">
        <Navbar />
        <Routes>
          <Route path="/categorias" element={<CategoriasPage />} />
          <Route path="/ingredientes" element={<IngredientesPage />} />
          <Route path="/productos" element={<ProductosPage />} />
          <Route path="/productos/:id" element={<ProductoDetallePage />} />
          <Route
            path="/"
            element={
              <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)]">
                <div className="text-center animate-fade-in-up">
                  <div className="w-24 h-24 rounded-2xl bg-linear-to-br from-terracotta to-spice flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <ChefHat className="w-14 h-14 text-white" />
                  </div>
                  <h1 className="text-4xl font-bold text-display text-charcoal mb-3">
                    Bienvenido a FoodStore
                  </h1>
                  <p className="text-olive text-lg max-w-md mx-auto">
                    Tu sistema integral de gestión gastronómica
                  </p>
                </div>
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
};