# Frontend — FoodStore

## Exposición Oral (4-5 minutos)

---

## 1. Arquitectura del Frontend

El frontend sigue una **arquitectura basada en módulos por dominio**. Cada entidad del negocio —categorías, productos e ingredientes— tiene su propio módulo con una estructura consistente:

```
src/
├── modules/
│   ├── categorias/
│   │   ├── pages/CategoriasPage.tsx
│   │   ├── components/
│   │   │   ├── CategoriaTable.tsx      ← Tabla de datos
│   │   │   └── CategoriaModal.tsx      ← Formulario alta/edición
│   │   ├── services/categoria.service.ts
│   │   └── types/categoria.types.ts
│   ├── productos/
│   │   ├── pages/ProductosPage.tsx
│   │   ├── pages/ProductoDetallePage.tsx ← Ruta dinámica
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   └── ingredientes/
│       └── ...
├── components/                           ← Compartidos
│   ├── Toast/ToastProvider.tsx
│   └── ConfirmDialog/
├── api/axiosInstance.ts
└── router/AppRouter.tsx
```

**Por qué esta estructura**: Separa claramente las responsabilidades. El Page actúa como orquestador, los Components son puramente presentacionales, los Services manejan comunicación con el backend, y los Types definen contratos de datos. Esto facilita mantenimiento y escalabilidad.

**Stack**: React 19 + TypeScript + Vite + Tailwind CSS v4 + TanStack Query + React Router v7.

---

## 2. Módulo de Categorías

### Tabla de Datos

La `CategoriaTable` recibe un array de `CategoriaPublic` y renderiza cada fila con ID, nombre, descripción y acciones.

- **Botón Editar**: Abre el modal en modo edición, pasando la categoría seleccionada.
- **Botón Eliminar**: Invoca `useConfirmDialog` — un hook que muestra confirmación antes de ejecutar la mutación.

```tsx
// Uso del hook de confirmación
const handleDelete = (id: number) => {
  showConfirm({
    title: 'Eliminar categoría',
    message: '¿Estás seguro de que deseas eliminar esta categoría?',
  }).then((confirmed) => {
    if (confirmed) deleteMutation.mutate(id);
  });
};
```

### Modal de Alta y Edición

`CategoriaModal` es un componente controlado que recibe `categoriaData` opcional. Si existe, el formulario se pre-popula y el título cambia a "Editar". Si es null, es modo "Nueva Categoría".

El formulario acepta nombre, descripción y URL de imagen opcional.

---

## 3. Módulo de Productos

Similar a Categorías, pero con unextra: **página de detalle con navegación dinámica**.

### Tabla de Datos

`ProductoTable` incluye una columna adicional: el botón "Ver" que usa `Link` de React Router para navegar a `/productos/:id`.

```tsx
<Link to={`/productos/${producto.id}`} className="...">
  <Eye className="w-4 h-4" />
</Link>
```

### Modal de Producto

`ProductoModal` incluye validación de precio con regex (`/^\d*\.?\d{0,2}$/`) y un toggle para disponibilidad. También muestra preview de imagen cuando la URL es válida.

### Página de Detalle

`ProductoDetallePage` usa `useParams` para obtener el ID de la URL:

```tsx
const { id } = useParams<{ id: string }>();
const { data: producto, isLoading } = useQuery({
  queryKey: ['productos', id],
  queryFn: () => getProductoById(Number(id)),
  enabled: !!id,
});
```

Muestra precio, stock, estado de disponibilidad, y un enlace para volver.

---

## 4. Módulo de Ingredientes

`IngredienteTable` incluye columna de alérgeno con badge condicional: rojo si `es_alergeno === true`, verde si no.

`IngredienteModal` tiene un toggle para marcar si el ingrediente es alérgeno. El backend procesa esta bandera para filtrado posterior.

---

## 5. Tipado en TypeScript

### Ejemplo: Tipos de Categoría

```typescript
// Para creación (inputs del formulario)
interface CategoriaCreate {
  nombre: string;
  descripcion: string;
  imagen_url?: string;
  parent_id?: number;
}

// Para actualización (partial update)
interface CategoriaUpdate {
  nombre?: string;
  descripcion?: string;
  imagen_url?: string;
  parent_id?: number;
  is_active?: boolean;
}

// Respuesta del API (datos públicos)
interface CategoriaPublic {
  id: number;
  nombre: string;
  descripcion: string;
  imagen_url: string;
  parent_id?: number;
}
```

**Por qué separar**: `CategoriaCreate` tiene todos los campos requeridos porque viene del formulario. `CategoriaUpdate` tiene todos opcionales paraPATCH parcial. `CategoriaPublic` refleja exactamente lo que el backend devuelve. El tipado fuerte previene bugs en tiempo de desarrollo — errores que en JavaScript puro aparecerían en producción.

Cada módulo tiene su archivo de tipos, ubicado junto a sus servicios y pages. Esto mantiene la proximidad lógica.

---

## 6. Server State con TanStack Query

### Configuración Global (main.tsx)

```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,  // 5 minutos en cache
      retry: 1,
    },
  },
});
```

`staleTime` de 5 minutos significa que los datos se consideran frescos por ese período — no se hacen requests innecesarios. `retry: 1` reintenta una vez automáticamente si falla la petición.

### useQuery — Obtención de Datos

```typescript
const { data, isLoading } = useQuery({
  queryKey: ['categorias'],
  queryFn: getCategorias,
});
```

`queryKey` es el identificador único del cache. Se usa después en `invalidateQueries` para refrescar.

### useMutation — Creación, Actualización, Eliminación

```typescript
const createMutation = useMutation({
  mutationFn: (data: CategoriaCreate) => createCategoria(data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['categorias'] });
    setIsModalOpen(false);
    showToast('Categoría creada con éxito', 'success');
  },
  onError: (error: Error) => {
    showToast(error.message, 'error');
  },
});
```

**InvalidateQueries** es la clave: después de una mutación exitosa, invalidamos el query key, forzando un re-fetch automático. Esto actualiza la tabla sin necesidad de refresh manual.

**Por qué TanStack Query y no Redux/Zustand**: El estado del servidor — datos que vienen del API — tiene patrones predecibles: obtención, caché, invalidación, loading, error. TanStack Query está especializado en esto. Usar un state manager genérico para datos de servidor sería reinventar la rueda. Además, maneja cache, deduplicación de requests, y polling con muy poco código.

---

## 7. Navegación con React Router

### Configuración de Rutas (AppRouter.tsx)

```typescript
const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/categorias" element={<CategoriasPage />} />
      <Route path="/ingredientes" element={<IngredientesPage />} />
      <Route path="/productos" element={<ProductosPage />} />
      <Route path="/productos/:id" element={<ProductoDetallePage />} />
      <Route path="/" element={<HomePage />} />
    </Routes>
  </BrowserRouter>
);
```

### Parámetros Dinámicos

La ruta `/productos/:id` captura el ID en la URL. En `ProductoDetallePage`:

```typescript
const { id } = useParams<{ id: string }>();
```

El `:` indica que es un parámetro dinámico. Se accede al valor como string y se convierte a número para pasarlo a los services.

**Link para navegación**: En `ProductoTable` se usa `<Link to={`/productos/${producto.id}`}>` para navegar a detalle.

---

## Resumen

El frontend implementa:

- **Arquitectura modular** por dominio (categorías, productos, ingredientes)
- **Patrón consistente**: Page orchestrator → Components presentacionales → Services → Types
- **Tipado fuerte** con interfaces separadas para Create, Update y Public
- **TanStack Query** para server state con invalidación post-mutación
- **React Router v7** con parámetros dinámicos en URL
- **UI responsiva** con diseño gourmet y transiciones suaves

Todo funciona con React 19, TypeScript, y Tailwind CSS v4.

---

*Lectura estimada: 4 minutos 30 segundos*