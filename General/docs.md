# Documentación del Dashboard General

Este documento explica la arquitectura, diseño y decisiones técnicas detrás de la creación del **Dashboard General** que unifica los tres proyectos Frontend (Glosario, Línea de Tiempo y Documentación Bash).

## 1. Arquitectura y Semántica HTML

El principal reto era organizar la página exactamente como el *wireframe* solicitado sin recurrir a un exceso de contenedores genéricos (`<div>`). Para ello, construimos una estructura basada 100% en las etiquetas semánticas de HTML5:

```html
<body>
    <header>...</header>
    <nav>...</nav>
    <main>
        <article>
            <iframe id="projectFrame"></iframe>
        </article>
    </main>
    <footer>...</footer>
</body>
```

- **`<iframe>` Dinámico:** Para cumplir la regla de *"no usar los archivos de otros proyectos para hipervínculos convencionales, sino cargar los proyectos"*, se utilizó un `iframe`. Esto nos permitió incrustar aplicaciones web completamente independientes dentro del área del `<main>`. El `iframe` actúa como un mini-navegador aislado, por lo que el CSS y el JS de los tres proyectos nunca colisionan entre sí ni rompen el diseño del Dashboard.

## 2. Layout con CSS Grid

Para posicionar las capas semánticas de la misma forma que en el diagrama visual (cabecera arriba, menú a la izquierda, contenido a la derecha, pie de página abajo), aprovechamos la potencia de **CSS Grid**.

Con la propiedad `grid-template-areas`, el código para estructurar el layout se vuelve sumamente visual y autoexplicativo:

```css
body {
    display: grid;
    grid-template-columns: 280px 1fr;
    grid-template-rows: auto 1fr auto;
    grid-template-areas: 
        "header header"
        "nav main"
        "footer footer";
    min-height: 100vh;
}
```

Cada elemento principal solo tuvo que ser asignado a su área correspondiente, por ejemplo: `nav { grid-area: nav; }`. Esto nos permitió prescindir de usar flotados (`float`), posiciones absolutas frágiles o múltiples contenedores Flexbox anidados inyectados en el HTML.

## 3. Lógica de Interacción (JavaScript Vanilla)

El funcionamiento del panel de botones es muy ligero. Se utilizó un archivo `script.js` independiente que sigue unos pasos básicos:

1. Se seleccionan todos los botones del menú lateral y la etiqueta `iframe`.
2. Se escucha el evento `click` de cada botón.
3. Se actualiza el atributo `src` del `<iframe>` basándose en la ruta relativa almacenada en el atributo personalizado `data-url` del botón clicado.

```javascript
button.addEventListener('click', () => {
    // 1. Efecto visual: cambiar clase 'active' para indicar la vista actual
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // 2. Funcionalidad: cambiar la fuente (src) del iframe dinámicamente
    const projectUrl = button.getAttribute('data-url');
    iframe.src = projectUrl;
});
```

## 4. Diseño Minimalista y *Aesthetic*

Para darle un toque elegante e inspirado en el "Proyecto 3" (Documentación Bash), transformamos una interfaz que originalmente era rígida en una moderna experiencia de "Dark Mode":

- **Paleta de colores oscura:** Se utilizaron tonos muy oscuros y fríos (`#0d1117`, `#161b22`) provenientes del esquema clásico del *Terminal / GitHub Dark Theme*.
- **Eliminación de bordes pesados (Minimalismo):** En la versión inicial teórica, las cajas tenían gruesos bordes negros para diferenciarse. En este rediseño minimalista, los espacios se delimitan con un sutil espaciado (padding) y finas líneas de 1px de grosor de color `#30363d`, dando mucho aire y limpieza a los componentes.
- **Micro-interacciones:** Los botones del `<nav>` ahora son transparentes en su estado base y solo reaccionan al pasar el mouse por encima (*hover*), coloreando el fondo muy levemente y deslizando un reborde izquierdo de color azul eléctrico de acento (`#58a6ff`).
- **Profundidad UI:** En lugar de dibujar un borde cuadrado alrededor del contenedor del proyecto (`<article>`), aplicamos un suave desenfoque de sombras perimetrales (`box-shadow`). Esto "eleva" el visualizador de proyectos, haciéndolo parecer una ventana que flota sutilmente en el lienzo oscuro en lugar de una simple caja limitante.

Todas estas prácticas de diseño permiten que el usuario (o administrador) experimente un entorno sumamente relajante para la vista, enfocándose puramente en el contenido de los proyectos incrustados.
