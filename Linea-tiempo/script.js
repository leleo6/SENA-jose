/**
 * Datos de la línea de tiempo.
 * Separados en un array de objetos para facilitar la edición y escalabilidad.
 */
const timelineData = [
    {
        year: "1993",
        title: "HTML (HyperText Markup Language)",
        description: "Es el bloque de construcción fundamental de la web. Permitió estructurar el contenido mediante el uso de 'etiquetas' (tags) para definir encabezados, párrafos, listas y, lo más revolucionario para la época, hipervínculos para conectar diferentes páginas. Era puramente estático."
    },
    {
        year: "1995",
        title: "JavaScript",
        description: "Introdujo la interactividad en la web. Permitió que las páginas respondieran a las acciones del usuario (clics, validación de formularios) sin necesidad de recargar la página entera. Facilitó la manipulación dinámica del contenido (DOM)."
    },
    {
        year: "1996",
        title: "CSS (Cascading Style Sheets)",
        description: "Revolucionó el diseño al separar la estructura (HTML) de la presentación visual. Introdujo la capacidad de controlar colores, fuentes, márgenes, alineaciones y diseños de manera centralizada (hojas de estilo), permitiendo diseños mucho más ricos y mantenibles."
    },
    {
        year: "2006",
        title: "jQuery",
        description: "Fue una librería de JavaScript que simplificó enormemente la escritura de código. Ofreció una sintaxis concisa para la manipulación del DOM, manejo de eventos, animaciones y peticiones AJAX. Su mayor aporte fue resolver los graves problemas de incompatibilidad entre diferentes navegadores de la época."
    },
    {
        year: "2010",
        title: "AngularJS",
        description: "Creado por Google, fue uno de los primeros frameworks robustos. Introdujo la arquitectura MVC (Modelo-Vista-Controlador) al front-end, el binding bidireccional (two-way data binding) donde la interfaz y los datos se actualizan automáticamente de forma mutua, y popularizó el concepto de SPA (Single Page Applications o Aplicaciones de Página Única)."
    },
    {
        year: "2013",
        title: "React",
        description: "Creado por Facebook, cambió el paradigma hacia una arquitectura basada en componentes reutilizables. Introdujo el Virtual DOM, una técnica que optimiza drásticamente el rendimiento al actualizar solo las partes de la interfaz que realmente cambian, en lugar de toda la página. También popularizó JSX (escribir HTML dentro de JavaScript)."
    },
    {
        year: "2014",
        title: "Vue.js",
        description: "Nació tomando las mejores ideas de Angular y React, pero enfocándose en una curva de aprendizaje mucho más suave. Destaca por su sistema de reactividad sencillo, los 'Componentes de un Solo Archivo' (Single-File Components que unen HTML, CSS y JS en un solo lugar) y su naturaleza de framework progresivo (puedes usar un poco o usarlo todo)."
    },
    {
        year: "2016",
        title: "Svelte",
        description: "Cambió las reglas del juego al eliminar el Virtual DOM. En lugar de hacer el trabajo pesado en el navegador del usuario, Svelte actúa como un compilador durante la fase de desarrollo. Transforma el código en JavaScript puro y altamente optimizado, lo que resulta en aplicaciones extremadamente rápidas, ligeras y con reactividad nativa."
    }
];

/**
 * Función para generar dinámicamente los elementos HTML de la línea de tiempo.
 */
function renderTimeline() {
    const timelineContainer = document.getElementById('timeline');

    timelineData.forEach((item, index) => {
        // Crear contenedor principal del evento
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        // Crear el punto decorativo
        const dot = document.createElement('div');
        dot.className = 'timeline-dot';

        // Crear el contenedor de contenido (tarjeta)
        const content = document.createElement('div');
        content.className = 'timeline-content';
        
        // Añadir evento de clic para dispositivos móviles o interacción directa
        content.addEventListener('click', () => {
            // Remover clase active de todos los demás
            document.querySelectorAll('.timeline-item').forEach(el => {
                if (el !== timelineItem) el.classList.remove('active');
            });
            // Toggle clase active en el actual
            timelineItem.classList.toggle('active');
        });

        // HTML interno de la tarjeta
        content.innerHTML = `
            <span class="year">${item.year}</span>
            <h2>${item.title}</h2>
            <div class="description">
                <p>${item.description}</p>
            </div>
        `;

        // Ensamblar
        timelineItem.appendChild(dot);
        timelineItem.appendChild(content);
        timelineContainer.appendChild(timelineItem);
    });
}

/**
 * Función que maneja la animación de los elementos al hacer scroll usando Intersection Observer.
 */
function setupScrollAnimation() {
    const items = document.querySelectorAll('.timeline-item');
    
    // Configuración del observer
    const observerOptions = {
        root: null, // viewport actual
        rootMargin: '0px 0px -100px 0px', // Activa la animación un poco antes de que llegue al fondo
        threshold: 0.1 // Porcentaje de visibilidad requerido
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Añadir la clase que hace visible el elemento con animación
                entry.target.classList.add('visible');
                // Dejar de observar una vez que ya apareció
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar cada elemento de la línea de tiempo
    items.forEach(item => {
        observer.observe(item);
    });
}

// Inicialización cuando el DOM está completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    renderTimeline();
    setupScrollAnimation();
});
