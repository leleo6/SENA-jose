// Data del glosario
const glossaryData = [
  { term: "Accesibilidad Web (a11y)", definition: "Es el conjunto de prácticas y normativas (como las pautas WCAG) enfocadas en asegurar que las aplicaciones web puedan ser utilizadas por todas las personas, incluyendo aquellas con discapacidades visuales, auditivas, motoras o cognitivas." },
  { term: "AJAX (Asynchronous JavaScript and XML)", definition: "Conjunto de técnicas que permiten a una aplicación web enviar y recuperar datos de un servidor de forma asíncrona (en segundo plano), lo que permite actualizar partes específicas de la página web sin necesidad de recargar la página entera." },
  { term: "API REST", definition: "Una interfaz (Application Programming Interface) que sigue un conjunto de reglas arquitectónicas basadas en el protocolo HTTP. Permite al front-end comunicarse con el back-end (servidor) para solicitar, enviar, actualizar o eliminar datos usando métodos estandarizados (GET, POST, PUT, DELETE)." },
  { term: "Async/Await", definition: "Una sintaxis introducida en las versiones modernas de JavaScript que permite escribir código asíncrono (como esperar la respuesta de un servidor con fetch) de una manera que se lee y se comporta casi como si fuera código síncrono. Facilita enormemente la lectura y el manejo de errores." },
  { term: "Bundler (Empaquetador)", definition: "Herramientas como Webpack, Vite o Parcel. Toman todos los archivos de tu proyecto de desarrollo (cientos de archivos de JavaScript, CSS, imágenes, fuentes) y los 'empaquetan', minimizan y optimizan en unos pocos archivos estáticos listos para ser enviados al entorno de producción." },
  { term: "Componentes", definition: "El bloque de construcción fundamental en los frameworks modernos. Son piezas de la interfaz de usuario que son independientes, reutilizables y que encapsulan tanto su estructura (HTML), estilo (CSS) como su lógica (JS). Ejemplo: Un botón, una barra de navegación o una tarjeta de producto." },
  { term: "CORS (Cross-Origin Resource Sharing)", definition: "Es un mecanismo de seguridad implementado en los navegadores web. Restringe que una aplicación front-end solicite recursos (datos, fuentes, etc.) a un servidor que se encuentra en un dominio diferente al que sirvió la página web inicial, a menos que el servidor lo autorice explícitamente." },
  { term: "CSS Flexbox y Grid", definition: "Son módulos de diseño integrados en CSS. Flexbox es ideal para distribuir elementos en una sola dimensión (filas o columnas), mientras que CSS Grid permite crear layouts complejos en dos dimensiones (filas y columnas simultáneamente)." },
  { term: "CSS Preprocessor (Preprocesador CSS)", definition: "Herramientas como Sass o Less que extienden las capacidades de CSS estándar. Permiten usar variables, funciones, anidamiento de selectores y mixins. El código escrito en el preprocesador se compila finalmente en CSS normal para que el navegador pueda entenderlo." },
  { term: "DOM (Document Object Model)", definition: "Es la representación en forma de árbol de un documento HTML. Funciona como una interfaz de programación que permite a lenguajes como JavaScript leer, manipular y modificar la estructura, el estilo y el contenido de una página web en tiempo real." },
  { term: "Estado (State)", definition: "A diferencia de las props, el estado es un conjunto de datos internos, dinámicos y privados de un componente. Cuando el estado de un componente cambia (por ejemplo, cuando un usuario escribe en un campo de texto o hace clic en un botón), el framework automáticamente 're-renderiza' (redibuja) ese componente para mostrar la información actualizada en la pantalla." },
  { term: "Fetch API", definition: "Es la interfaz moderna y nativa de JavaScript para realizar peticiones de red HTTP de forma asíncrona. Es el sucesor del antiguo y más complejo XMLHttpRequest que se usaba en las primeras implementaciones de AJAX." },
  { term: "Gestores de Paquetes (NPM / Yarn)", definition: "Herramientas que permiten a los desarrolladores instalar, actualizar y gestionar librerías de código de terceros (dependencias) en un proyecto de manera estructurada." },
  { term: "Hooks", definition: "Son funciones especiales introducidas en React (y adoptadas por otros frameworks bajo diferentes nombres, como 'Composables' en Vue) que permiten a los desarrolladores 'engancharse' a características internas del framework, como el manejo del estado (ej. useState) o la ejecución de código secundario en ciclos de vida específicos (ej. useEffect), todo sin necesidad de escribir clases de JavaScript." },
  { term: "HTML Semántico (Semantic HTML)", definition: "Consiste en utilizar las etiquetas HTML correctas (<header>, <nav>, <article>, <footer>) según el significado del contenido, en lugar de usar etiquetas genéricas (<div>, <span>) para todo. Mejora el SEO y la accesibilidad." },
  { term: "JSON (JavaScript Object Notation)", definition: "Es el formato de datos estándar utilizado para la comunicación entre el front-end y el back-end. Es texto simple estructurado en pares clave-valor que es fácilmente legible por humanos e interpretable por máquinas." },
  { term: "LocalStorage / SessionStorage", definition: "APIs del navegador que permiten almacenar pares clave-valor (datos) en el dispositivo del usuario. LocalStorage guarda los datos sin fecha de caducidad (persisten incluso si se cierra el navegador), mientras que SessionStorage elimina los datos cuando se cierra la pestaña o ventana específica." },
  { term: "Mobile-First (Primero el Móvil)", definition: "Estrategia de diseño y desarrollo que sugiere crear primero la versión de la interfaz para dispositivos móviles (las pantallas más limitadas en espacio) y, a partir de ahí, ir añadiendo complejidad visual y funcional a medida que el tamaño de la pantalla crece." },
  { term: "Polyfill", definition: "Es un fragmento de código (generalmente un script de JS) que proporciona la funcionalidad de una API moderna a navegadores antiguos que no la soportan de forma nativa." },
  { term: "Progressive Enhancement (Mejora Progresiva)", definition: "Filosofía de desarrollo que consiste en construir primero la funcionalidad y el contenido básico de una web de manera que funcione en cualquier navegador, para luego añadir capas de mejoras (interacciones avanzadas, animaciones complejas) solo para los navegadores más modernos que las soporten." },
  { term: "Props (Propiedades)", definition: "Es el mecanismo utilizado para pasar datos de un componente 'padre' a un componente 'hijo' dentro de la jerarquía de la interfaz. Las props son estrictamente de solo lectura; el componente hijo no debe modificarlas directamente." },
  { term: "Responsive Design (Diseño Responsivo)", definition: "Enfoque de diseño que asegura que una página web se adapte de forma fluida y se visualice correctamente en cualquier tamaño de pantalla o dispositivo (ordenadores de escritorio, tablets, teléfonos móviles) mediante el uso de 'Media Queries' en CSS." },
  { term: "SPA (Single Page Application)", definition: "Una aplicación web que carga un solo documento HTML inicial. A medida que el usuario navega o interactúa, el contenido de la página se reescribe dinámicamente mediante JavaScript en lugar de cargar páginas nuevas desde el servidor. Proporciona una experiencia más fluida, similar a una app nativa." },
  { term: "Transpiler (Transpilador)", definition: "El ejemplo más famoso es Babel. Es una herramienta que toma el código fuente escrito en una versión muy moderna de JavaScript (que algunos navegadores antiguos podrían no entender) y lo traduce a una versión más antigua y compatible, garantizando que la aplicación funcione en todos lados." },
  { term: "Virtual DOM", definition: "Un concepto utilizado por librerías como React o Vue. Es una representación ligera y en memoria del DOM real. Cuando hay cambios en la aplicación, la librería actualiza primero el Virtual DOM, calcula la diferencia exacta ('diffing') con el estado anterior, y luego actualiza solo la parte específica del DOM real que ha cambiado, optimizando el rendimiento." }
];

// Elementos del DOM
const searchInput = document.getElementById('searchInput');
const alphabetContainer = document.getElementById('alphabetContainer');
const glossaryContainer = document.getElementById('glossaryContainer');
const noResults = document.getElementById('noResults');
const searchQuery = document.getElementById('searchQuery');
const clearSearchBtn = document.getElementById('clearSearch');

// Ordenar alfabéticamente al inicio
glossaryData.sort((a, b) => a.term.localeCompare(b.term));

// Alfabeto
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

// Inicialización
function init() {
    renderAlphabet();
    renderGlossary(glossaryData);
    setupEventListeners();
}

// Generar navegación alfabética
function renderAlphabet() {
    // Obtener letras que realmente existen en el glosario
    const activeLetters = new Set(glossaryData.map(item => item.term[0].toUpperCase()));
    
    alphabetContainer.innerHTML = '';
    alphabet.forEach(letter => {
        const a = document.createElement('a');
        a.href = `#letter-${letter}`;
        a.className = 'letter-link';
        a.textContent = letter;
        
        if (!activeLetters.has(letter)) {
            a.classList.add('disabled');
        } else {
            // Animación de smooth scroll se maneja con JS para compensar altura del header
            a.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.getElementById(`letter-${letter}`);
                if (target) {
                    const navHeight = document.querySelector('.alphabet-nav').offsetHeight;
                    const topPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                    window.scrollTo({
                        top: topPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }
        
        alphabetContainer.appendChild(a);
    });
}

// Agrupar términos por letra inicial
function groupTermsByLetter(data) {
    return data.reduce((acc, item) => {
        const firstLetter = item.term[0].toUpperCase();
        if (!acc[firstLetter]) {
            acc[firstLetter] = [];
        }
        acc[firstLetter].push(item);
        return acc;
    }, {});
}

// Resaltar texto de búsqueda
function highlightText(text, term) {
    if (!term) return text;
    // Escapar caracteres especiales en el término de búsqueda
    const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedTerm})`, 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

// Renderizar el glosario
function renderGlossary(data, searchTerm = '') {
    glossaryContainer.innerHTML = '';
    
    if (data.length === 0) {
        glossaryContainer.classList.add('hidden');
        noResults.classList.remove('hidden');
        searchQuery.textContent = searchTerm;
        return;
    }
    
    glossaryContainer.classList.remove('hidden');
    noResults.classList.add('hidden');
    
    const groupedData = groupTermsByLetter(data);
    const sortedLetters = Object.keys(groupedData).sort();
    
    sortedLetters.forEach(letter => {
        const section = document.createElement('div');
        section.className = 'letter-section';
        section.id = `letter-${letter}`;
        
        const header = document.createElement('h2');
        header.className = 'letter-header';
        header.textContent = letter;
        section.appendChild(header);
        
        const termsGroup = document.createElement('div');
        termsGroup.className = 'terms-group';
        
        groupedData[letter].forEach(item => {
            const card = document.createElement('div');
            card.className = 'term-card';
            
            const dt = document.createElement('dt');
            dt.innerHTML = highlightText(item.term, searchTerm);
            
            const dd = document.createElement('dd');
            dd.innerHTML = highlightText(item.definition, searchTerm);
            
            card.appendChild(dt);
            card.appendChild(dd);
            termsGroup.appendChild(card);
        });
        
        section.appendChild(termsGroup);
        glossaryContainer.appendChild(section);
    });
}

// Configurar event listeners
function setupEventListeners() {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderGlossary(glossaryData);
            return;
        }
        
        const filteredData = glossaryData.filter(item => 
            item.term.toLowerCase().includes(searchTerm) || 
            item.definition.toLowerCase().includes(searchTerm)
        );
        
        renderGlossary(filteredData, searchTerm);
    });
    
    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        renderGlossary(glossaryData);
        searchInput.focus();
    });
}

// Iniciar app
document.addEventListener('DOMContentLoaded', init);
