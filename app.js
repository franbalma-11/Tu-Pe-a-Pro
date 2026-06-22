// --- BASE DE DATOS (CON TUS LINKS EXTERNOS) ---
const catalogoBandas = [
    { id: 1, nombre: "Los Manseros Santiagueños", estilo: "Tradicional", precio: 1500000, img: "https://www.fundacionkonex.org/custom/web/data/imagenes/repositorio/2025/08/14/19807/20250814020938338d91d84fbe6b057ccc4afcaa784eed.jpg" },
    { id: 2, nombre: "Soledad Pastorutti", estilo: "Pop Folklórico", precio: 3500000, img: "https://www.fundacionkonex.org/custom/web/data/imagenes/repositorio/2025/08/11/19804/20250811081936063ea503baf46188f5a980d2ce27be9e.jpg" },
    { id: 3, nombre: "El Chaqueño Palavecino", estilo: "Tradicional", precio: 2800000, img: "https://www.clarin.com/2024/06/20/uJrm_bwnL_2000x1500__1.jpg" },
    { id: 4, nombre: "Raly Barrionuevo", estilo: "Tradicional", precio: 1800000, img: "https://yt3.googleusercontent.com/oL0gAo40DP9okIWhkxCgsSFhx3cVEuPBN-4D9rLdxGtOIdfAZ4VAgkKzf4taBhBIkOBOSg2eHA=s900-c-k-c0x00ffffff-no-rj" },
    { id: 5, nombre: "Los Alonsitos", estilo: "Chamamé", precio: 1200000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUkoVluqz4DajWRQgFeCwK9SaH8rPHb7HBRy5RhR0V0sjkVQTqqpsg2tc&s=10" },
    { id: 6, nombre: "Los Carabajal", estilo: "Tradicional", precio: 1400000, img: "https://cdnvos.lavoz.com.ar/sites/default/files/styles/width_1072/public/agenda/loscarabajal1_1663701709.jpg" },
    { id: 7, nombre: "Los Nocheros", estilo: "Pop Folklórico", precio: 2200000, img: "https://www.cmtv.com.ar/imagenes_artistas/181.webp" },
    { id: 8, nombre: "Dúo Coplanacu", estilo: "Tradicional", precio: 1400000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcCk0sa28ZunFBExFktT-7-DHuBPMkNE9jLVxfuITEDTdWbBH6mIreDZfh&s=10" },
    { id: 9, nombre: "Campedrinos", estilo: "Tradicional", precio: 1100000, img: "https://yt3.googleusercontent.com/sg7d7Lafx-zC35Zc42CVxoDXwDrVpS10m16sq-teg5Rdhg2zuBj-AC6rq0W8_rJNc3oc7ev_VQ=s900-c-k-c0x00ffffff-no-rj" },
    { id: 10, nombre: "Canto 4", estilo: "Tradicional", precio: 1050000, img: "https://www.canto4.com/img/Foto_canto_4_2025.png" },
    { id: 11, nombre: "Ahyre", estilo: "Pop Folklórico", precio: 1600000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPs-ypzL9fHjhThfuXLOaHay-Gr0QYxheo7c9PH-P7WAfXEmzRm90W8PNZ&s=10" },
    { id: 12, nombre: "Los Tekis", estilo: "Tradicional", precio: 2500000, img: "https://www.sala-apolo.com/uploads/media/default/0001/06/thumb_5467_default_wide.jpeg" },
    { id: 13, nombre: "Los del Portezuelo", estilo: "Pop Folklórico", precio: 900000, img: "https://www.folkloreclub.com.ar/database/notas/imagen/4511/portezuelo.jpg" }
];

let carrito = [];
let multiplicador = 1.0;
let reproductor = document.getElementById('musica-fondo');
let btnMusica = document.getElementById('btn-musica');

// --- LÓGICA DE MÚSICA Y ENTRADA ---
function toggleMusica() {
    if (reproductor.paused) {
        reproductor.play();
        btnMusica.innerText = "⏸ Música";
    } else {
        reproductor.pause();
        btnMusica.innerText = "🎵 Música";
    }
}

function entrarApp() {
    // Al hacer clic en continuar, pasamos a la app principal
    document.getElementById('pantalla-bienvenida').style.display = 'none';
    document.getElementById('app-principal').style.display = 'block';
    
    // Le damos play a la música (esto soluciona el bloqueo del navegador porque fue gatillado por un clic tuyo)
    reproductor.volume = 0.4; 
    let promesaAudio = reproductor.play();
    
    if (promesaAudio !== undefined) {
        promesaAudio.catch(error => {
            console.log("Audio bloqueado. Usar el botón de la barra de navegación.");
            btnMusica.innerText = "🎵 Música";
        });
    }

    mostrarCatalogo(catalogoBandas);
}

// --- LÓGICA DE ECOMMERCE ---
function actualizarPrecios() {
    multiplicador = parseFloat(document.getElementById('tipo-escenario').value);
    carrito = []; 
    actualizarVistaCarrito();
    filtrarCatalogo();
}

function filtrarCatalogo() {
    const filtro = document.getElementById('filtro-genero').value;
    if (filtro === "Todos") {
        mostrarCatalogo(catalogoBandas);
    } else {
        const filtrados = catalogoBandas.filter(banda => banda.estilo === filtro);
        mostrarCatalogo(filtrados);
    }
}

function mostrarCatalogo(arregloBandas) {
    const contenedor = document.getElementById('contenedor-bandas');
    contenedor.innerHTML = "";

    arregloBandas.forEach(banda => {
        let precioFinal = banda.precio * multiplicador;
        let estaEnCarrito = carrito.find(item => item.id === banda.id);
        
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta');
        
        tarjeta.innerHTML = `
            <img src="${banda.img}" class="tarjeta-img" alt="${banda.nombre}">
            <div class="tarjeta-info">
                <span class="etiqueta">${banda.estilo}</span>
                <h3>${banda.nombre}</h3>
                <p class="precio">$${precioFinal.toLocaleString('es-AR')}</p>
                <button class="btn-contratar ${estaEnCarrito ? 'btn-agregado' : ''}" 
                        onclick="agregarAlCarrito(${banda.id}, ${precioFinal}, this)">
                    ${estaEnCarrito ? 'RESERVA CONFIRMADA' : 'CONTRATAR FECHA'}
                </button>
            </div>
        `;
        contenedor.appendChild(tarjeta);
    });
}

function agregarAlCarrito(id, precioCobrado, btnElement) {
    carrito.push({ id_banda: id, precio: precioCobrado });
    btnElement.innerText = "RESERVA CONFIRMADA";
    btnElement.classList.add("btn-agregado");
    actualizarVistaCarrito();
}

function actualizarVistaCarrito() {
    let total = 0;
    carrito.forEach(item => total += item.precio);
    document.getElementById('cantidad-carrito').innerText = carrito.length;
    document.getElementById('total-carrito').innerText = `$${total.toLocaleString('es-AR')}`;
}