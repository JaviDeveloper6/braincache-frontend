# BrainCache Frontend

Frontend de la aplicación BrainCache - Sistema de gestión de notas con React.

## Características

- Interfaz de búsqueda de notas públicas
- Dashboard personal para gestión de notas
- Autenticación JWT
- Filtrado de notas (todas, públicas, privadas)
- Diseño responsivo y moderno
- Creación, edición y eliminación de notas

## Tecnologías

- React
- Vite 8.0.14
- JavaScript
- CSS
- Fetch API

## Requisitos

- Node.js 18+
- npm

## Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd braincache-frontend
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

3. Instalar dependencias:
```bash
npm install
```

4. Ejecutar la aplicación:
```bash
npm run dev
```

Aplicación disponible en `http://localhost:5173`

## Configuración

El archivo `.env` debe contener:
```
VITE_API_BASE_URL=http://localhost:8080/api
```

## Estructura

```
braincache-frontend/
├── src/
│   ├── components/      # Componentes React
│   ├── services/        # Servicios API
│   ├── App.jsx          # Componente principal
│   └── App.css          # Estilos globales
├── .env.example
└── package.json
```

## Contribución

Las contribuciones son bienvenidas. Abre un issue para discutir cambios.

## Licencia

MIT

## Autor

Javier Moreno
