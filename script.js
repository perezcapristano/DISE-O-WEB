// MEMORIA DINÁMICA DE CURSOS (Base de Datos en Memoria Local Controlada)
let cursosDB = [
    { id: "101", title: "Python para Jóvenes Creadores", description: "Aprende variables, bucles y lógica algorítmica estructurando minijuegos lúdicos.", category: "Python", price: 29.99, image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500" },
    { id: "102", title: "Estructuras de Datos con Python", description: "Domina listas, diccionarios y colecciones orientadas a la optimización de procesos informáticos.", category: "Python", price: 34.99, image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500" },
    { id: "103", title: "Informática Básica y Sistemas", description: "Conoce el hardware, periféricos internos y el funcionamiento esencial de redes de computadoras.", category: "Informática", price: 19.99, image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=500" },
    { id: "104", title: "Ofimática Profesional para Estudiantes", description: "Aprende a procesar reportes complejos y hojas de datos lógicas de manera interactiva.", category: "Informática", price: 24.99, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500" }
];

let carritoMatricula = [];
let filtroCategoria = 'Todos';
let sesionUsuario = null;

// AL CARGAR EL DOCUMENTO COMIENZA EL RENDERIZADO
document.addEventListener("DOMContentLoaded", () => {
    actualizarVistasCursos();
    construirFiltrosCategorias();
    verificarSesionActiva();
});

// CONTROL DE SECCIONES (SPA)
function switchSection(sectionId) {
    const secciones = ['inicio', 'cursos', 'nosotros', 'contacto'];
    secciones.forEach(sec => {
        document.getElementById(`sec-${sec}`).classList.add('hidden');
        document.getElementById(`nav-${sec}`).classList.remove('text-white', 'bg-slate-900');
        document.getElementById(`nav-${sec}`).classList.add('text-slate-400');
    });

    document.getElementById(`sec-${sectionId}`).classList.remove('hidden');
    document.getElementById(`nav-${sectionId}`).classList.remove('text-slate-400');
    document.getElementById(`nav-${sectionId}`).classList.add('text-white', 'bg-slate-900');
    
    // Scrollear al inicio de forma elegante
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// CONSTRUCCIÓN E INYECCIÓN DE TARJETAS
function actualizarVistasCursos() {
    const gridInicio = document.getElementById('featured-grid');
    const gridCursos = document.getElementById('main-courses-grid');
    
    gridInicio.innerHTML = '';
    gridCursos.innerHTML = '';

    // Renderizar Cursos Destacados en Inicio (Primeros 3)
    cursosDB.slice(0, 3).forEach(curso => {
        gridInicio.appendChild(crearNodoTarjeta(curso, false));
    });

    // Renderizar con Filtro en Catálogo Completo
    let filtrados = cursosDB.filter(c => filtroCategoria === 'Todos' || c.category === filtroCategoria);
    
    if(filtrados.length === 0) {
        gridCursos.innerHTML = `<div class="text-slate-500 text-xs p-8 col-span-full text-center">No hay programas en esta sección todavía.</div>`;
    } else {
        filtrados.forEach(curso => {
            gridCursos.appendChild(crearNodoTarjeta(curso, true));
        });
    }
}

// FACTORÍA DE TARJETAS CON ANIMACIONES SOBRESALIENTES (pop-card)
function crearNodoTarjeta(curso, conControlesAdmin) {
    const art = document.createElement('article');
    art.className = 'bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden flex flex-col justify-between group pop-card shadow-lg';
    
    const fallbackImg = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500';
    const finalImg = curso.image || fallbackImg;

    let botonesAccion = `
        <button onclick="añadirACesta('${curso.id}')" class="h-8 px-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all pop-button shadow-md">
            Compra
        </button>
    `;

    if(conControlesAdmin) {
        botonesAccion = `
            <div class="flex items-center gap-1.5">
                <button onclick="cargarEditorForm('${curso.id}')" class="p-2 bg-slate-800 hover:bg-slate-750 text-indigo-400 rounded-xl text-xs transition-colors" title="Editar">
                    <i class="fa-solid fa-marker"></i>
                </button>
                <button onclick="eliminarCurso('${curso.id}')" class="p-2 bg-slate-800 hover:bg-rose-950/30 text-rose-400 rounded-xl text-xs transition-colors" title="Borrar">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
                <button onclick="añadirACesta('${curso.id}')" class="h-8 px-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all pop-button shadow-md">
                    Compra
                </button>
            </div>
        `;
    }

    art.innerHTML = `
        <div>
            <div class="relative aspect-video bg-slate-950 overflow-hidden">
                <img src="${finalImg}" alt="${curso.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                <span class="absolute top-2.5 left-2.5 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-indigo-400 backdrop-blur">${curso.category}</span>
            </div>
            <div class="p-5 space-y-2">
                <h3 class="font-bold text-sm text-white line-clamp-1 group-hover:text-indigo-400 transition-colors">${curso.title}</h3>
                <p class="text-slate-400 text-xs line-clamp-2 leading-relaxed">${curso.description}</p>
            </div>
        </div>
        <div class="p-5 pt-0 mt-2 flex items-center justify-between border-t border-slate-950 bg-slate-950/10">
            <span class="text-sm font-black text-cyan-400">$${parseFloat(curso.price).toFixed(2)} USD</span>
            ${botonesAccion}
        </div>
    `;
    return art;
}

// PANEL DE CONTROL DE FILTROS LÚDICOS
function construirFiltrosCategorias() {
    const container = document.getElementById('filter-container');
    const cats = ['Todos', 'Python', 'Informática'];
    container.innerHTML = '';

    cats.forEach(c => {
        const btn = document.createElement('button');
        btn.className = `w-full text-left px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${filtroCategoria === c ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10' : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}`;
        btn.innerText = c;
        btn.onclick = () => {
            filtroCategoria = c;
            construirFiltrosCategorias();
            actualizarVistasCursos();
        };
        container.appendChild(btn);
    });
}

// ALTAS Y MODIFICACIONES DE CURSOS
function handleCursoSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('field-id').value;
    const nuevoCurso = {
        title: document.getElementById('field-title').value,
        description: document.getElementById('field-description').value,
        category: document.getElementById('field-category').value,
        price: parseFloat(document.getElementById('field-price').value) || 0,
        image: document.getElementById('field-image').value
    };

    if(id) {
        // Ejecución de Modificación
        const idx = cursosDB.findIndex(c => c.id === id);
        if(idx !== -1) {
            cursosDB[idx] = { id, ...nuevoCurso };
            alert("¡Programa educativo actualizado correctamente!");
        }
    } else {
        // Ejecución de Registro Nuevo
        nuevoCurso.id = Date.now().toString();
        cursosDB.push(nuevoCurso);
        alert("¡Nuevo curso guardado dinámicamente!");
    }

    toggleCursoModal(false);
    actualizarVistasCursos();
}

function cargarEditorForm(id) {
    const curso = cursosDB.find(c => c.id === id);
    if(!curso) return;

    document.getElementById('field-id').value = curso.id;
    document.getElementById('field-title').value = curso.title;
    document.getElementById('field-description').value = curso.description;
    document.getElementById('field-category').value = curso.category;
    document.getElementById('field-price').value = curso.price;
    document.getElementById('field-image').value = curso.image;

    toggleCursoModal(true);
}

function eliminarCurso(id) {
    if(confirm("¿Remover permanentemente este curso de la grilla interactiva?")) {
        cursosDB = cursosDB.filter(c => c.id !== id);
        actualizarVistasCursos();
    }
}

// LOGICA INTERACTIVA DE LA CANASTA (CARRITO)
function añadirACesta(id) {
    const buscado = cursosDB.find(c => c.id === id);
    if(!buscado) return;
    
    carritoMatricula.push(buscado);
    actualizarCarritoUI();
    
    // Alerta interactiva suave
    alert(`"${buscado.title}" se sumó a tus compras.`);
}

function actualizarCarritoUI() {
    document.getElementById('cart-badge').innerText = carritoMatricula.length;
    const box = document.getElementById('cart-items-box');
    box.innerHTML = '';

    let totalAcumulado = 0;

    carritoMatricula.forEach((curso, index) => {
        totalAcumulado += curso.price;
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-850 text-xs pop-card';
        row.innerHTML = `
            <div class="truncate max-w-[160px]">
                <span class="font-bold text-white block truncate">${curso.title}</span>
                <span class="text-[10px] text-indigo-400">${curso.category}</span>
            </div>
            <div class="flex items-center gap-3">
                <span class="font-black text-cyan-400">$${curso.price.toFixed(2)}</span>
                <button onclick="removerDeCesta(${index})" class="text-rose-400 hover:text-rose-300 pop-button"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;
        box.appendChild(row);
    });

    document.getElementById('cart-total-value').innerText = `$${totalAcumulado.toFixed(2)} USD`;
}

function removerDeCesta(index) {
    carritoMatricula.splice(index, 1);
    actualizarCarritoUI();
}

function executeCheckout() {
    if(carritoMatricula.length === 0) return alert("Tu cesta de compra está vacía.");
    alert("🚀 ¡Procesamiento de Matrícula Exitoso! Tus accesos estudiantiles han sido generados.");
    carritoMatricula = [];
    actualizarCarritoUI();
    toggleCartDrawer(false);
}

// CONTROL DE MODALES (APERTURA Y CIERRE)
function toggleCursoModal(show) {
    const m = document.getElementById('curso-modal');
    if(show) {
        m.classList.remove('hidden');
        m.classList.add('flex');
    } else {
        m.classList.add('hidden');
        m.classList.remove('flex');
        document.getElementById('curso-form').reset();
        document.getElementById('field-id').value = '';
    }
}

function toggleAuthModal(show) {
    const m = document.getElementById('auth-modal');
    show ? m.classList.replace('hidden', 'flex') : m.classList.replace('flex', 'hidden');
}

function toggleCartDrawer(show) {
    const d = document.getElementById('cart-drawer');
    show ? d.classList.remove('hidden') : d.classList.add('hidden');
}

// ===== INICIO DE SESIÓN CON SUPABASE =====
async function handleAuthSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    const msg = document.getElementById('auth-msg');

    msg.textContent = "Validando...";
    msg.className = "text-center text-[11px] font-bold text-slate-400";

    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

    if (error) {
        msg.textContent = error.message;
        msg.className = "text-center text-[11px] font-bold text-rose-400";
        return;
    }

    sesionUsuario = data.user;
    pintarUsuarioLogueado(data.user.email);
    toggleAuthModal(false);
}

// ===== REGISTRO DE USUARIO NUEVO =====
async function handleRegisterSubmit() {
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    const msg = document.getElementById('auth-msg');

    if (!email || !password) {
        msg.textContent = "Completa correo y contraseña primero.";
        msg.className = "text-center text-[11px] font-bold text-rose-400";
        return;
    }

    msg.textContent = "Creando cuenta...";
    msg.className = "text-center text-[11px] font-bold text-slate-400";

    const { data, error } = await supabaseClient.auth.signUp({ email, password });

    if (error) {
        msg.textContent = error.message;
        msg.className = "text-center text-[11px] font-bold text-rose-400";
        return;
    }

    msg.textContent = "¡Cuenta creada! Ya puedes iniciar sesión.";
    msg.className = "text-center text-[11px] font-bold text-emerald-400";
}

// ===== CERRAR SESIÓN =====
async function cerrarSesion() {
    await supabaseClient.auth.signOut();
    sesionUsuario = null;
    document.getElementById('auth-state-container').innerHTML = `
        <button onclick="toggleAuthModal(true)" class="h-9 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/20 pop-button">
            Ingresar
        </button>
    `;
}

// ===== PINTAR ESTADO LOGUEADO EN EL HEADER =====
function pintarUsuarioLogueado(mail) {
    document.getElementById('auth-state-container').innerHTML = `
        <div class="flex items-center gap-2 text-xs bg-slate-900 border border-slate-800 py-1.5 px-3 rounded-xl">
            <span class="text-slate-300 max-w-[100px] truncate font-bold"><i class="fa-solid fa-user-graduate text-indigo-400 mr-1"></i>${mail}</span>
            <button onclick="cerrarSesion()" class="text-rose-400 font-bold hover:underline ml-1">Salir</button>
        </div>
    `;
}

// ===== REVISAR SI YA HAY SESIÓN ACTIVA AL CARGAR LA PÁGINA =====
async function verificarSesionActiva() {
    const { data } = await supabaseClient.auth.getSession();
    if (data.session) {
        sesionUsuario = data.session.user;
        pintarUsuarioLogueado(data.session.user.email);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    alert("¡Mensaje estudiantil enviado de forma exitosa! Nos comunicaremos al correo provisto.");
    e.target.reset();
}