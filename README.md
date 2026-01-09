# Gestión de Asistentes IA

Módulo de gestión de asistentes de IA desarrollado para **Funnelhot**. Esta herramienta permite la administración centralizada de agentes virtuales, facilitando su creación, configuración de comportamiento y entrenamiento mediante una interfaz responsive.

## Demo

[Demo en vivo](https://ai-assistant-manager.vercel.app/)

## Instalación

1. **Clonar el repositorio**:

    ```bash
    git clone https://www.github.com/martin-amaro/ai-assistant-manager.git
    cd ai-assistant-manager
    ```

2. **Instalar dependecias e iniciar el servidor**

    ```bash
    npm i
    npm run dev
    ```

3. **Acceso**: Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

4. **API de Gemini:** Para utilizar el chat, se debe establecer la variable `GEMINI_API_KEY` con su respectiva clave en un archivo `.env`.

    ```bash
    GEMINI_API_KEY=
    ```

## Funcionalidades implementadas

- Listado de asistentes
- Menu de acciones (Editar, Eliminar, Entrenar)
- Diálogo Crear / Editar Asistente
- Estado vacío cuando no existen asistentes
- Actualización inmediata de la UI al crear, editar o eliminar
- Mensajes de confirmación
- Chat funcional utilizando la API de Gemini.

## Stack Técnico y Decisiones

- **Next.js (App Router):** Utilizado para aprovechar el sistema de rutas moderno y la optimización de carga
- **TypeScript:** Implementado para garantizar un tipado fuerte en las interfaces de los asistentes (Nombre, Idioma, Tono, etc.).
- **shadcn/ui:** Componentes de UI reutilizables para agilizar el desarrollo del interfaz, construidos con Radix UI y TailwindCSS.
- **LocalStorage:** Se eligió para la persistencia de datos local, permitiendo que la información del entrenamiento y los asistentes permanezca tras refrescar el navegador.
- **TailwindCSS:** Para lograr un diseño limpio, moderno y adaptado a dispositivos móviles y escritorio.
- **clsx:** Utilizada para la gestión condicional de clases CSS, mejorando la legibilidad del código de estilos dinámicos.
- **Lucide:** Librería de iconos SVG utilizados para mejorar la experiencia visual de la interfaz.

## Tiempo aproximado de dedicación

Actualmente me encuentro de viaje, por lo que el desarrollo del proyecto se vio condicionado por limitaciones de tiempo, entorno y conectividad. Inicié el trabajo en la madrugada del 09/01/2026, mientras me encontraba en traslado, lo que redujo significativamente el avance inicial. Durante la mañana del mismo día, solo pude dedicarle un tiempo muy limitado debido a la falta de un espacio adecuado y de acceso continuo a internet.

Soy consciente de que el proyecto aún tiene varios detalles por pulir y mejorar. Sin embargo, las circunstancias en las que me encuentro dificultaron considerablemente un desarrollo más completo y refinado.

Como ideas pendientes de implementación, destaco:

- Una barra de búsqueda y filtros para la lista de asistentes.
- Botones para alternar la visualización entre lista y grid, mejorando la experiencia de usuario.
- Mejor manejo de errores
- Pantallas de carga

Muchas gracias por la oportunidad.
