# X Follow Card

Este proyecto es una implementación de una tarjeta de seguimiento (Follow Card) similar a la que se encuentra en la plataforma X (anteriormente Twitter). El objetivo principal es demostrar el uso de tecnologías web fundamentales para crear componentes interactivos y reutilizables.

## Conocimientos Aplicados  

Este proyecto ha sido desarrollado aplicando los siguientes conocimientos y tecnologías:    

### 1. HTML (HyperText Markup Language)

*   **Estructura Semántica:** Se ha utilizado HTML para definir la estructura básica de la tarjeta, empleando etiquetas semánticas para mejorar la accesibilidad y la comprensión del contenido.
*   **Elementos Básicos:** Uso de `div`, `img`, `p`, `span`, `y button` para construir los diferentes elementos visuales y textuales de la tarjeta.

### 2. CSS (Cascading Style Sheets)

*   **Estilización Visual:** CSS se ha empleado para dar estilo a la tarjeta, incluyendo colores, fuentes, espaciado, alineación y diseño responsivo.
*   **Flexbox:** Utilización de Flexbox para la disposición de los elementos dentro de la tarjeta, facilitando la alineación y distribución del espacio de manera eficiente.
*   **Variables CSS:** Implementación de variables CSS (`--color-primary`, `--font-size-small`, etc.) para gestionar colores y tamaños de fuente de forma centralizada, lo que facilita la modificación y el mantenimiento del estilo.
*   **Pseudo-clases:** Uso de pseudo-clases como `:hover` para añadir interactividad a los botones y otros elementos.
*   **Transiciones:** Aplicación de transiciones CSS para suavizar los cambios de estado, como el efecto al pasar el ratón sobre los botones.

### 3. JavaScript

*   **Manipulación del DOM (Document Object Model):** JavaScript se utiliza para interactuar con los elementos HTML de la página.
    *   Selección de elementos: `document.querySelector` y `document.querySelectorAll` para obtener referencias a los elementos de la tarjeta.
    *   Modificación de clases: `element.classList.add()`, `element.classList.remove()`, `element.classList.toggle()` para cambiar dinámicamente el estilo de los elementos (por ejemplo, al cambiar el estado del botón "Seguir").
    *   Modificación de texto: `element.textContent` para cambiar el texto de los botones.
*   **