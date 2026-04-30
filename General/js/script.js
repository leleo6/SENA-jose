document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('#projectList button');
    const iframe = document.getElementById('projectFrame');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Quitar clase 'active' de todos los botones
            buttons.forEach(btn => btn.classList.remove('active'));
            
            // 2. Agregar clase 'active' al botón clicado
            button.classList.add('active');
            
            // 3. Obtener la URL del proyecto del atributo data-url
            const projectUrl = button.getAttribute('data-url');
            
            // 4. Cargar el proyecto dinámicamente en el iframe dentro del <main>
            iframe.src = projectUrl;
        });
    });
});
