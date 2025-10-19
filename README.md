# Intranet Corporativa

Una intranet moderna y responsive inspirada en el diseño de cocha.com, desarrollada para uso corporativo interno.

## 🚀 Características

### Diseño y UX
- **Diseño moderno**: Inspirado en cocha.com con una paleta de colores profesional
- **Responsive**: Completamente adaptable a dispositivos móviles y tablets
- **Interfaz intuitiva**: Navegación clara y accesible
- **Animaciones suaves**: Transiciones y efectos visuales elegantes

### Funcionalidades Principales

#### 📊 Dashboard
- Estadísticas en tiempo real
- Acciones rápidas
- Actividad reciente
- Métricas importantes visualizadas

#### 👥 Gestión de Empleados
- Directorio completo de empleados
- Filtros por departamento y búsqueda
- Información de contacto
- Acciones rápidas (ver perfil, editar, mensaje)

#### 🔍 Búsqueda Global
- Búsqueda en tiempo real
- Resultados categorizados (empleados, documentos, eventos)
- Overlay modal elegante
- Navegación rápida a resultados

#### 🎨 Componentes Interactivos
- Menú de usuario con dropdown
- Notificaciones del sistema
- Tarjetas de estadísticas animadas
- Navegación por pestañas

### Secciones Disponibles

1. **Dashboard** - Vista principal con métricas y accesos rápidos
2. **Empleados** - Directorio y gestión de personal
3. **Documentos** - Gestión de archivos corporativos (en desarrollo)
4. **Calendario** - Eventos y reuniones (en desarrollo)
5. **Mensajes** - Comunicación interna (en desarrollo)
6. **Reportes** - Análisis y métricas (en desarrollo)

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con variables CSS y Flexbox/Grid
- **JavaScript ES6+** - Funcionalidad interactiva
- **Font Awesome** - Iconografía
- **Google Fonts (Inter)** - Tipografía moderna

## 📁 Estructura del Proyecto

```
intranet/
├── index.html              # Página principal
├── styles/
│   └── main.css            # Estilos principales
├── scripts/
│   └── main.js             # Funcionalidad JavaScript
└── README.md               # Documentación
```

## 🚀 Instalación y Uso

### Opción 1: Servidor Web Local
```bash
# Clonar o descargar el proyecto
cd intranet

# Usar cualquier servidor web local, por ejemplo:
python -m http.server 8000
# o
npx serve .
# o
php -S localhost:8000
```

### Opción 2: Abrir Directamente
Simplemente abre `index.html` en tu navegador web favorito.

## 🎨 Personalización

### Colores
Los colores principales están definidos como variables CSS en `:root`:

```css
:root {
    --primary-color: #4A90E2;
    --secondary-color: #51514f;
    --accent-color: #E74C3C;
    --success-color: #27AE60;
    --warning-color: #F39C12;
    /* ... más colores */
}
```

### Datos de Empleados
Para modificar los empleados mostrados, edita el array `employees` en `scripts/main.js`:

```javascript
this.employees = [
    {
        id: 1,
        name: 'Nombre Empleado',
        position: 'Cargo',
        department: 'departamento',
        email: 'email@empresa.com',
        phone: '+1 234 567 8900',
        avatar: 'url_del_avatar'
    },
    // ... más empleados
];
```

### Datos de Búsqueda
Modifica el array `searchData` para personalizar los resultados de búsqueda.

## 📱 Responsive Design

La intranet está optimizada para:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🔧 Funcionalidades Técnicas

### Navegación SPA
- Navegación sin recarga de página
- Gestión de estado de secciones activas
- URLs amigables con hash routing

### Búsqueda en Tiempo Real
- Filtrado instantáneo
- Resultados categorizados
- Navegación por teclado (Escape para cerrar)

### Sistema de Notificaciones
- Notificaciones toast personalizables
- Diferentes tipos (info, success, warning, error)
- Auto-cierre configurable

### Animaciones
- Contadores animados en estadísticas
- Transiciones suaves entre secciones
- Efectos hover en elementos interactivos

## 🚀 Despliegue

### Servidor Web Estático
Cualquier servidor web puede servir estos archivos estáticos:
- Apache
- Nginx
- GitHub Pages
- Netlify
- Vercel

### Kubernetes (Opcional)
Si ya tienes configuración de Kubernetes en el workspace, puedes crear un deployment:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: intranet
spec:
  replicas: 2
  selector:
    matchLabels:
      app: intranet
  template:
    metadata:
      labels:
        app: intranet
    spec:
      containers:
      - name: intranet
        image: nginx:alpine
        ports:
        - containerPort: 80
        volumeMounts:
        - name: intranet-content
          mountPath: /usr/share/nginx/html
      volumes:
      - name: intranet-content
        configMap:
          name: intranet-files
```

## 🔮 Próximas Funcionalidades

- [ ] Autenticación de usuarios
- [ ] Gestión de documentos con upload
- [ ] Calendario interactivo
- [ ] Sistema de mensajería en tiempo real
- [ ] Generación de reportes
- [ ] Integración con APIs externas
- [ ] Modo oscuro
- [ ] Configuración de perfiles de usuario

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Créditos

- Diseño inspirado en [cocha.com](https://www.cocha.com)
- Iconos por [Font Awesome](https://fontawesome.com)
- Tipografía [Inter](https://fonts.google.com/specimen/Inter) por Google Fonts

---

**Desarrollado con ❤️ para mejorar la comunicación y productividad corporativa**