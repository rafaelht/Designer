# Fashion Studio - Portafolio de Diseño de Moda

Un portafolio web moderno y elegante para diseño de moda, desarrollado con React y Material-UI. Permite mostrar diseños de manera profesional y subir nuevos trabajos de forma remota.

## 🌟 Características

- **Diseño Moderno**: Interfaz elegante y responsive con animaciones suaves
- **Portafolio Interactivo**: Galería de imágenes con filtros por categoría
- **Subida de Diseños**: Sistema para agregar nuevos diseños con facilidad
- **Gestión de Contenido**: Almacenamiento local para nuevos diseños
- **Optimizado para Móviles**: Completamente responsive en todos los dispositivos
- **Animaciones**: Transiciones suaves con Framer Motion

## 🚀 Tecnologías Utilizadas

- **React 18** - Framework de JavaScript
- **Vite** - Herramienta de construcción rápida
- **Material-UI (MUI)** - Componentes de interfaz
- **React Router** - Navegación entre páginas
- **Framer Motion** - Animaciones
- **React Dropzone** - Subida de archivos por arrastrar y soltar

## 📋 Requisitos Previos

- Node.js (versión 14 o superior)
- npm o yarn

## 🛠️ Instalación

1. Clona el repositorio:
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd designer
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre [http://localhost:5173](http://localhost:5173) en tu navegador

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Navbar.jsx          # Barra de navegación
│   └── Footer.jsx          # Pie de página
├── pages/
│   ├── Home.jsx            # Página de inicio
│   ├── Portfolio.jsx       # Galería de diseños
│   ├── About.jsx           # Información personal
│   ├── Contact.jsx         # Formulario de contacto
│   └── Upload.jsx          # Subida de diseños
├── hooks/                  # Custom hooks (para futuras funcionalidades)
├── utils/                  # Utilidades (para futuras funcionalidades)
├── App.jsx                 # Componente principal
└── main.jsx               # Punto de entrada
```

## 🎨 Páginas Incluidas

### 🏠 Inicio
- Hero section con llamada a la acción
- Sección de características
- Información sobre valores y servicios

### 🖼️ Portafolio
- Galería de imágenes interactiva
- Filtros por categoría
- Modal para vista detallada
- Botón flotante para agregar diseños

### 📤 Subir Diseño
- Drag & drop para subir imágenes
- Formulario completo con validación
- Sistema de etiquetas
- Categorización de diseños

### 👤 Acerca de
- Información personal
- Habilidades con barras de progreso
- Logros y reconocimientos
- Valores y filosofía

### 📞 Contacto
- Formulario de contacto funcional
- Información de contacto
- Enlaces a redes sociales
- Tipos de proyecto predefinidos

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 🎯 Características Técnicas

### Responsive Design
- Completamente adaptable a móviles, tablets y desktop
- Navegación optimizada para pantallas táctiles

### Performance
- Lazy loading de imágenes
- Optimización de bundles con Vite
- Componentes optimizados

### Accesibilidad
- Navegación por teclado
- Contraste de colores apropiado
- Labels semánticos

## 🚀 Despliegue

### Build para Producción
```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

### Servicios de Hosting Recomendados
- **Vercel**: Ideal para proyectos React
- **Netlify**: Excelente para sitios estáticos
- **GitHub Pages**: Gratuito para repositorios públicos

## 🔮 Futuras Mejoras

- [ ] Integración con backend (Node.js + Express)
- [ ] Base de datos para almacenar diseños
- [ ] Sistema de autenticación
- [ ] Blog de moda integrado
- [ ] Carrito de compras
- [ ] Integración con redes sociales
- [ ] SEO optimizado
- [ ] PWA (Progressive Web App)

## 🎨 Personalización

### Colores del Tema
Los colores principales se pueden modificar en `src/App.jsx`:
```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#2C2C2C', // Color principal
    },
    secondary: {
      main: '#D4AF37', // Color dorado
    },
  },
});
```

### Fuentes
Las fuentes se cargan desde Google Fonts en `src/index.css`:
- **Playfair Display**: Para títulos
- **Roboto**: Para texto general

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o necesitas ayuda, puedes:
- Abrir un issue en GitHub
- Contactar al desarrollador

---

¡Disfruta creando tu portafolio de moda! ✨+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
