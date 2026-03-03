# 🐝 Abejorro Digital - Carlos García Torín

Este es el repositorio de mi blog y portafolio personal, un espacio donde la **Lingüística, la Tecnología y el Diseño** convergen bajo el concepto de **Bio-humanismo**. El proyecto está centrado en la convicción de que el código es una extensión de la semántica humana.

## ✨ Características

- **Filosofía Bio-humanista**: Un ecosistema digital diseñado para la legibilidad, la conexión orgánica y el respeto por la atención del usuario.
- **Tipografía Premium**: Uso de la familia **Montserrat** para una estética moderna, profesional y altamente legible en todos los niveles.
- **Portafolio Multidisciplinar**: Sección dedicada que integra mis proyectos de ingeniería (Phaser 3, JS, Node.js) y humanidades.
- **Arquitectura Pure JS**: Blog 100% estático que funciona sin dependencias de backend (PHP eliminado), cargando datos de forma ultra rápida mediante Fetch API.
- **Diseño de Cards Optimizado**: Tarjetas de blog con layout dinámico mediante Flexbox, asegurando legibilidad total del resumen y alineación perfecta.
- **Ecosistema Responsivo**: Experiencia fluida y adaptada desde dispositivos móviles hasta pantallas de escritorio de gran formato.

## 🛠️ Tecnologías Utilizadas

- **Frontend**:
  - HTML5 & CSS3 (Sistema de diseño Abejorro personalizado)
  - [Montserrat Google Font](https://fonts.google.com/specimen/Montserrat)
  - [Materialize CSS](https://materializecss.com/) (Componentes estructurales e iconos)
  - [jQuery 3.7.1](https://jquery.com/) (Gestión de eventos y micro-animaciones)
- **Datos**:
  - JSON (Almacenamiento estático de entradas en `js/misEntradas.json`)

## 📂 Estructura del Proyecto

```text
BLOG/
├── data/
│   ├── RETRATO.PNG         # Imagen de perfil institucional
│   ├── LOGOTIPO...         # Identidad visual de la marca
│   └── entradas.json       # Base de datos histórica
├── js/
│   ├── blog_index.json     # Índice ligero de entradas para carga rápida
│   ├── posts/              # Entradas completas cargadas bajo demanda
│   │   ├── 1.json
│   │   └── ...
│   └── modal.js            # Engine del blog (Fetch, Renderizado y Modales, lazy loading)
├── index.html              # Bitácora principal
├── portafolio.html         # Portafolio Bio-humanista
├── editor.html             # Herramienta avanzada de redacción y exportación
└── estilos.css             # Corazón del sistema de diseño Bio-humanismo
```

## 🚀 Instalación y Uso Local

Al ser un proyecto estático, no requiere un servidor de aplicaciones complejo. Puedes abrirlo directamente desde el sistema de archivos o usar cualquier servidor web ligero.

1. **Descarga** el repositorio.
2. Abre `index.html` en tu navegador favorito.

*Nota: Para que la función `fetch` trabaje correctamente en algunos navegadores, es recomendable usar la extensión "Live Server" de VS Code o el comando de Python:*
```bash
python -m http.server 8000
```

## ✍️ Cómo agregar nuevas entradas

1. Utiliza la herramienta integrada `editor.html` para redactar tu post con formato profesional.
2. Crea un archivo con el contenido completo (ej. `3.json`) y guárdalo en la carpeta `js/posts/`.
3. Añade los datos básicos (sin el `contenidoFull`) al array en `js/blog_index.json`.
4. El sistema invertirá automáticamente el orden del índice para que lo más reciente sea lo primero que vea el lector.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

---
© 2026 Abejorro Digital | Construido con el sistema de diseño Bio-humanista.
