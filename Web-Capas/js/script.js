// === 1. DATOS ESTRUCTURADOS ===
const sectionsMeta = [
    { id: 'comandos', title: '1. Comandos esenciales' },
    { id: 'servidores', title: '2. Acceso y manejo de servidores' },
    { id: 'scripting', title: '3. Scripting' },
    { id: 'procesos', title: '4. Gestión de procesos' },
    { id: 'avanzado', title: '5. Tips y patrones avanzados' }
];

const bashData = [
    // Comandos esenciales
    { id: 'cd', section: 'comandos', name: 'cd', syntax: 'cd [directorio]', description: 'Navegación: Cambia el directorio de trabajo actual.', example: 'cd /var/www/html' },
    { id: 'ls', section: 'comandos', name: 'ls', syntax: 'ls [opciones] [directorio]', description: 'Archivos: Lista información sobre los archivos en un directorio.', example: 'ls -lah' },
    { id: 'grep', section: 'comandos', name: 'grep', syntax: 'grep [opciones] patron [archivo]', description: 'Búsqueda: Encuentra patrones de texto dentro de archivos o salidas.', example: 'grep -r "error" /var/log/' },
    { id: 'chmod', section: 'comandos', name: 'chmod', syntax: 'chmod [opciones] modo archivo', description: 'Permisos: Cambia los permisos de acceso de los archivos y directorios.', example: 'chmod 755 script.sh' },
    { id: 'pipe', section: 'comandos', name: '| (Pipe)', syntax: 'comando1 | comando2', description: 'Pipes: Pasa la salida estándar (stdout) del primer comando como entrada al segundo comando.', example: 'ls -l | grep ".txt"' },
    { id: 'redirection', section: 'comandos', name: '> y >> (Redirección)', syntax: 'comando > archivo\ncomando >> archivo', description: 'Redirección: Sobrescribe (>) o añade (>>) la salida de un comando a un archivo.', example: 'echo "Logs" >> app.log' },
    
    // Servidores
    { id: 'ssh', section: 'servidores', name: 'ssh', syntax: 'ssh [usuario]@[host]', description: 'Acceso: Protocolo de red para operar de forma segura en servidores remotos.', example: 'ssh admin@192.168.1.10' },
    { id: 'scp', section: 'servidores', name: 'scp', syntax: 'scp [origen] [destino]', description: 'Transferencia: Copia segura de archivos entre hosts usando SSH.', example: 'scp local.txt user@server:/path/' },
    { id: 'rsync', section: 'servidores', name: 'rsync', syntax: 'rsync [opciones] origen destino', description: 'Sincronización: Utilidad rápida para sincronizar archivos y directorios remotamente.', example: 'rsync -avz /local/ user@remote:/remote/' },
    { id: 'ssh_keys', section: 'servidores', name: 'ssh-keygen / ssh-copy-id', syntax: 'ssh-keygen -t rsa -b 4096\nssh-copy-id user@host', description: 'Claves: Generación y copia de llaves SSH para login sin contraseña.', example: 'ssh-keygen -t ed25519 -C "email@ejemplo.com"' },
    
    // Scripting
    { id: 'variables', section: 'scripting', name: 'Variables', syntax: 'NOMBRE="valor"', description: 'Asignación de variables. Sin espacios alrededor del signo "=".', example: 'PATH_LOG="/var/log/app"\necho $PATH_LOG' },
    { id: 'if', section: 'scripting', name: 'Condicionales (if)', syntax: 'if [ condicion ]; then\n  comandos\nfi', description: 'Estructuras de control condicional. Uso de [ ] para evaluar.', example: 'if [ -f "config.json" ]; then\n  echo "Archivo encontrado"\nfi' },
    { id: 'for', section: 'scripting', name: 'Loops (for)', syntax: 'for var in lista; do\n  comandos\ndone', description: 'Iteración sobre listas de strings, archivos o rangos.', example: 'for file in *.txt; do\n  echo "Procesando $file"\ndone' },
    { id: 'functions', section: 'scripting', name: 'Funciones y Argumentos', syntax: 'nombre() {\n  comandos\n}', description: 'Encapsulación de lógica. Se accede a argumentos posicionales con $1, $2, etc.', example: 'build() {\n  echo "Compilando $1"\n}\nbuild "producción"' },
    { id: 'exit', section: 'scripting', name: 'Exit Codes ($?)', syntax: 'exit [N]', description: 'Devuelve un código de estado (0 es éxito). $? captura el estado del último comando.', example: 'if [ $? -ne 0 ]; then\n  echo "Error anterior"\nfi' },
    
    // Procesos
    { id: 'ps', section: 'procesos', name: 'ps', syntax: 'ps [opciones]', description: 'Monitoreo: Muestra información sobre los procesos activos del sistema.', example: 'ps aux | grep node' },
    { id: 'kill', section: 'procesos', name: 'kill / killall', syntax: 'kill [señal] PID\nkillall nombre', description: 'Terminación: Envía señales a los procesos (SIGTERM por defecto, -9 para SIGKILL).', example: 'kill -9 1234' },
    { id: 'jobs', section: 'procesos', name: 'jobs / bg / fg', syntax: 'jobs\nbg %1\nfg %1', description: 'Control de trabajos: Manejo de procesos suspendidos en background (bg) o foreground (fg).', example: 'ctrl+z\nbg' },
    { id: 'cron', section: 'procesos', name: 'cron', syntax: 'crontab -e', description: 'Programación: Ejecución de tareas programadas según formato de tiempo.', example: '0 2 * * * /backup.sh' },
    
    // Avanzado
    { id: 'oneliners', section: 'avanzado', name: 'One-liners y And/Or', syntax: 'cmd1 && cmd2 || cmd3', description: 'Ejecución condicional en una línea: ejecuta cmd2 si cmd1 tiene éxito, cmd3 si falla.', example: 'mkdir build && cd build || echo "Fallo"' },
    { id: 'param_exp', section: 'avanzado', name: 'Expansión de parámetros', syntax: '${variable:-default}', description: 'Manipulación avanzada de variables (valores por defecto, recortes, etc).', example: 'echo ${ENVIRONMENT:-"development"}' },
    { id: 'traps', section: 'avanzado', name: 'Traps', syntax: 'trap "comandos" señales', description: 'Captura señales para limpieza (cleanup) cuando un script se interrumpe.', example: 'trap "rm -f /tmp/lock; exit" INT TERM EXIT' }
];

// === 2. UTILIDADES ===
// Escapar HTML para los bloques de código
const escapeHTML = (str) => {
    return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[tag] || tag));
};

// Referencias a nodos DOM
const domElements = {
    nav: document.getElementById('sidebarNav'),
    container: document.getElementById('documentationContainer'),
    searchInput: document.getElementById('searchInput')
};

// === 3. RENDERIZADO DOM ===
function renderApplication() {
    sectionsMeta.forEach(sec => {
        // 3.1 Sidebar Link
        const link = document.createElement('a');
        link.href = `#section-${sec.id}`;
        link.className = 'nav-link';
        link.dataset.section = sec.id;
        link.textContent = sec.title;
        
        // Click con Smooth Scroll nativo (adicional al CSS)
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById(`section-${sec.id}`);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
        
        domElements.nav.appendChild(link);

        // 3.2 Comentarios de Sección (Requisito Crítico)
        const comment = document.createComment(` SECTION: ${sec.id} `);
        domElements.container.appendChild(comment);

        // 3.3 Contenedor de Sección
        const sectionDiv = document.createElement('div');
        sectionDiv.id = `section-${sec.id}`;
        sectionDiv.className = 'section-container';

        const sectionHeader = document.createElement('h2');
        sectionHeader.textContent = sec.title;
        sectionDiv.appendChild(sectionHeader);

        // 3.4 Entradas de Comandos
        const commands = bashData.filter(c => c.section === sec.id);
        commands.forEach(cmd => {
            const entryDiv = document.createElement('div');
            entryDiv.className = 'command-entry';
            entryDiv.dataset.cmd = cmd.name;

            // Cabecera del comando
            const headerDiv = document.createElement('div');
            headerDiv.className = 'command-header';
            headerDiv.innerHTML = `
                <h3>${escapeHTML(cmd.name)}</h3>
                <p>${escapeHTML(cmd.description)}</p>
            `;

            // Bloque de Sintaxis
            const syntaxDiv = document.createElement('div');
            syntaxDiv.className = 'code-section';
            syntaxDiv.innerHTML = `
                <span class="code-label">Sintaxis</span>
                <div class="code-block" data-lang="bash">
                    <code>${escapeHTML(cmd.syntax)}</code>
                    <button class="copy-btn" title="Copiar sintaxis">Copiar</button>
                </div>
            `;

            // Bloque de Ejemplo
            const exampleDiv = document.createElement('div');
            exampleDiv.className = 'code-section';
            exampleDiv.innerHTML = `
                <span class="code-label">Ejemplo</span>
                <div class="code-block" data-lang="bash">
                    <code>${escapeHTML(cmd.example)}</code>
                    <button class="copy-btn" title="Copiar ejemplo">Copiar</button>
                </div>
            `;

            // Ensamblaje
            entryDiv.appendChild(headerDiv);
            entryDiv.appendChild(syntaxDiv);
            entryDiv.appendChild(exampleDiv);

            sectionDiv.appendChild(entryDiv);
        });

        domElements.container.appendChild(sectionDiv);
    });
}

// === 4. FUNCIONALIDADES INTERACTIVAS ===

// 4.1 Búsqueda en tiempo real
function initSearch() {
    domElements.searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();
        const allEntries = document.querySelectorAll('.command-entry');
        
        allEntries.forEach(entry => {
            const textContent = entry.textContent.toLowerCase();
            if (textContent.includes(term)) {
                entry.style.display = 'block';
            } else {
                entry.style.display = 'none';
            }
        });

        // Ocultar secciones vacías si no tienen comandos visibles
        document.querySelectorAll('.section-container').forEach(sec => {
            // Seleccionar comandos que no están ocultos
            const visibleCmds = Array.from(sec.querySelectorAll('.command-entry')).filter(
                el => el.style.display !== 'none'
            );
            
            if (visibleCmds.length === 0 && term !== '') {
                sec.style.display = 'none';
            } else {
                sec.style.display = 'block';
            }
        });
    });
}

// 4.2 Portapapeles (Clipboard API)
function initClipboard() {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('copy-btn')) {
            const btn = e.target;
            // El texto a copiar es el hermano anterior (<code>)
            const code = btn.previousElementSibling.innerText;
            
            navigator.clipboard.writeText(code).then(() => {
                const originalText = btn.textContent;
                btn.textContent = '¡Copiado!';
                btn.classList.add('copied');
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error('Error al copiar: ', err);
            });
        }
    });
}

// 4.3 Intersection Observer para resaltar Sidebar
function initObserver() {
    const options = {
        root: null,
        rootMargin: '-10% 0px -85% 0px', // Resalta cuando llega a la parte alta
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id.replace('section-', '');
                
                // Limpiar activos
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.dataset.section === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, options);

    // Observar todas las secciones
    document.querySelectorAll('.section-container').forEach(sec => {
        observer.observe(sec);
    });
}

// === 5. ARRANQUE DE LA APLICACIÓN ===
function bootstrap() {
    renderApplication();
    initSearch();
    initClipboard();
    // Retraso ligero para asegurar que el DOM está montado para el observer
    setTimeout(initObserver, 100);
}

document.addEventListener('DOMContentLoaded', bootstrap);
