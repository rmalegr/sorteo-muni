# Sorteo Rápido

## Descripción

Sorteo Rápido es una aplicación web sencilla y elegante para realizar sorteos de forma rápida y emocionante. Simplemente carga una lista de participantes desde un archivo CSV, haz clic en el botón de sortear y descubre al ganador con una celebración de confeti y sonido.

## Características

*   **Carga de participantes desde CSV:** Importa fácilmente tu lista de participantes. El archivo puede tener los nombres separados por comas o saltos de línea.
*   **Sorteo aleatorio:** Un clic para seleccionar un ganador de forma totalmente aleatoria.
*   **Celebración para el ganador:** Un modal animado con confeti y efectos de sonido para anunciar al afortunado.
*   **Interfaz limpia y moderna:** Construida con las últimas tecnologías para una experiencia de usuario agradable.
*   **Diseño responsivo:** Funciona perfectamente en computadoras de escritorio, tabletas y dispositivos móviles.

## Tecnologías Utilizadas

*   **Framework:** [Next.js](https://nextjs.org/) (con App Router)
*   **Librería de UI:** [React](https://react.dev/)
*   **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
*   **Componentes:** [shadcn/ui](https://ui.shadcn.com/)
*   **Iconos:** [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Cómo empezar

Sigue estos pasos para ejecutar el proyecto en tu entorno local.

### Prerrequisitos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior) y un gestor de paquetes como `npm` o `yarn`.

### Instalación

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/tu-usuario/sorteo-rapido.git
    cd sorteo-rapido
    ```

2.  **Instala las dependencias:**
    ```bash
    npm install
    ```

### Ejecutar la aplicación

Una vez instaladas las dependencias, puedes iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:9002](http://localhost:9002) en tu navegador para ver la aplicación en funcionamiento.

## Estructura del proyecto

```
sorteo-rapido/
├── public/              # Archivos estáticos como fuentes y sonidos
├── src/
│   ├── app/             # Rutas y layouts principales de Next.js
│   │   ├── globals.css  # Estilos globales y variables de tema
│   │   ├── layout.tsx   # Layout principal de la aplicación
│   │   └── page.tsx     # Página principal del sorteo
│   ├── components/      # Componentes reutilizables de React
│   │   ├── ui/          # Componentes base de shadcn/ui
│   │   ├── participant-list.tsx
│   │   ├── participant-uploader.tsx
│   │   └── winner-modal.tsx
│   ├── hooks/           # Hooks personalizados de React
│   └── lib/             # Funciones de utilidad y tipos
├── tailwind.config.ts   # Configuración de Tailwind CSS
└── next.config.ts       # Configuración de Next.js
```

## Cómo usar la aplicación

1.  **Carga de participantes:**
    *   Puedes arrastrar y soltar un archivo `.csv` en el área designada.
    *   O puedes hacer clic en el botón "Seleccionar Archivo" para buscarlo en tu computadora.
    *   El archivo CSV debe contener los nombres de los participantes separados por comas (ej: `Ana,Carlos,Sofía`) o por saltos de línea.

2.  **Realizar el sorteo:**
    *   Una vez cargada la lista, el botón "Realizar Sorteo" se habilitará.
    *   Haz clic en él para seleccionar un ganador al azar.

3.  **Anuncio del ganador:**
    *   Aparecerá un modal festivo con el nombre del ganador, acompañado de una animación de confeti y un sonido de celebración.

4.  **Reiniciar:**
    *   Puedes usar el botón de reinicio (con el icono de la flecha circular) para limpiar la lista actual y empezar un nuevo sorteo.
