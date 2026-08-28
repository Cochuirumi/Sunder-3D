const inventario = [
    // FIGURAS EN STOCK (Aparecen en el inicio)
    { 
        id: 101, 
        nombre: "monkey king", 
        categoria: "stock", 
        precio: 560.00, 
        imagenes: [
            "mk_1.jpeg",
            "mk_2.jpeg",
        ],
        descripcion: "editable",
        tamaño: "32 cm",
        material: "Resina + PLA+"
    },
    { 
        id: 102, 
        nombre: "queen of pein", 
        categoria: "stock", 
        precio: 1500.00, 
        imagenes: [
            "qop_1.jpeg",
            "qop_2.jpeg",
            "qop_3.jpeg"
        ],
        descripcion: "editable.",
        tamaño: "55 cm",
        material: "resina"
    },
    { 
        id: 103, 
        nombre: "lion chibi", 
        categoria: "stock", 
        precio: 120.00, 
        imagenes: [
            "lion_1.jpeg"
        ],
        descripcion: "editable",
        tamaño: "11 cm",
        material: "Resina"
    },
    { 
        id: 104, 
        nombre: "inmortal", 
        categoria: "stock", 
        precio: 25.00, 
        imagenes: [
            "inmortal.jpeg",
        ],
        descripcion: ".",
        tamaño: "5 cm",
        material: "Resina"
    },

    // CATEGORÍA: FIGURAS ÉPICAS
    { 
        id: 1, 
        nombre: "monkey king", 
        categoria: "epicas", 
        precio: 560.00, 
        imagenes: [
            "mk_1.jpeg",
            "mk_2.jpeg",
            "mk_3.jpeg",
            "mk_4.jpeg"
        ],
        descripcion: "descripcion",
        tamaño: "32 cm ",
        material: "Resina "
    },
    { 
        id: 2, 
        nombre: "drow ranger", 
        categoria: "epicas", 
        precio: 580.00, 
        imagenes: [
            "dr_1.jpeg",
            "dr_2.jpeg",
            "dr_3.jpeg",
            "dr_4.jpeg"
        ],
        descripcion: "editable",
        tamaño: "30 cm",
        material: "Resina + Base en PLA"
    },
    { 
        id: 34,
        nombre: "abadon", 
        categoria: "epicas", 
        precio: 580.00, 
        imagenes: ["abadon_1.jpeg",
            "abadon_2.jpeg",
            "abadon_3.jpeg",
            "abadon_4.jpeg"
        ],
        descripcion: "editable",
        tamaño: "25 cm",
        material: "Resina"
    },
    { 
        id: 32,
        nombre: "anti mage", 
        categoria: "epicas", 
        precio: 580.00, 
        imagenes: ["anti_mage_1.jpeg",
            "anti_mage_2.jpeg",
            "anti_mage_3.jpeg",
            "anti_mage_4.jpeg"
        ],
        descripcion: "editable",
        tamaño: "30 cm",
        material: "Resina"
    },
    { 
        id: 33,
        nombre: "alche", 
        categoria: "epicas", 
        precio: 580.00, 
        imagenes: ["al_1.jpeg",
            "al_2.jpeg",
            "al_3.jpeg",
            "al_4.jpeg"
            
        ],
        descripcion: "editable",
        tamaño: "30 cm",
        material: "Resina"
    },


    // CATEGORÍA: CHIBIS
    { 
        id: 3, 
        nombre: "Pudge Chibi", 
        categoria: "chibis", 
        precio: 120.00, 
        imagenes: [
            "pudge_1.jpeg",
            "pudge_2.jpeg",
            "pudge_3.jpeg",
            "pudge_4.jpeg"
        ],
        descripcion: "descripcion",
        tamaño: "11 cm",
        material: "RESINA"
    },
    { 
        id: 4, 
        nombre: "Lion chibi", 
        categoria: "chibis", 
        precio: 120.00, 
        imagenes: [
            "lion_1.jpeg"
        ],
        descripcion: "descripcion",
        tamaño: "11 cm",
        material: "RESINA"
    },
    { 
        id: 28,
        nombre: "drow ranger chibi", 
        categoria: "chibis", 
        precio: 120.00, 
        imagenes: ["drowchibi_1.jpeg"],
        descripcion: "chibis finos",
        tamaño: "11 cm",
        material: "Resina"
    },
    { 
        id: 29,
        nombre: "largo chibi", 
        categoria: "chibis", 
        precio: 120.00, 
        imagenes: ["largochibi_1.jpeg"],
        descripcion: "chibis finos",
        tamaño: "11 cm",
        material: "Resina"
    },{ 
        id: 30,
        nombre: "monkey king chibi", 
        categoria: "chibis", 
        precio: 120.00, 
        imagenes: ["mkchibi_1.jpeg"],
        descripcion: "chibis finos",
        tamaño: "11 cm",
        material: "Resina"
    },{ 
        id: 31,
        nombre: "queen of pein chibi", 
        categoria: "chibis", 
        precio: 120.00, 
        imagenes: ["qopchibi_1.jpeg"],
        descripcion: "chibis finos",
        tamaño: "11 cm",
        material: "Resina"
    },

    // CATEGORÍA: WAIFUS
    { 
        id: 5, 
        nombre: "queen of pein", 
        categoria: "waifus", 
        precio: 1500.00, 
        imagenes: [
            "qop_1.jpeg",
            "qop_2.jpeg",
            "qop_3.jpeg",
            "qop_4.jpeg",
        ],
        descripcion: "descricio",
        tamaño: "55 cm",
        material: "Resina "
    },
    { 
        id: 6, 
        nombre: "marci", 
        categoria: "waifus", 
        precio: 550.00, 
        imagenes: [
            "marci_1.jpeg",
            "marci_2.jpeg",
            "marci_3.jpeg",
            "marci_4.jpeg"
        ],
        descripcion: "descripcion",
        tamaño: "28 cm",
        material: "Resina"
    },

    // CATEGORÍA: LLAVEROS
    { 
        id: 7, 
        nombre: "Llavero inmortal", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: [
            "inmortal.jpeg"
        ],
        descripcion: "llavero de medalla inmortal top 100.",
        tamaño: "5 cm",
        material: "resina"
    },
    { 
        id: 8, 
        nombre: "Llavero sapo abanico", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: [
            "abanico.jpeg"
        ],
        descripcion: "sapito adorable",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 9,
        nombre: "Llavero sapo con pistola", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["psitola.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 10, 
        nombre: "Llavero sapo torero", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["torero.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 11,
        nombre: "Llavero sapo navideño", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["navideño.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 12,
        nombre: "Llavero sapo con acordeon", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["acordeon.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 13,
        nombre: "Llavero sapo con campanillas", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["campanillas.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 14,
        nombre: "Llavero sapito", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["campanillas_2.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 15,
        nombre: "Llavero sapito", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["collar.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 16,
        nombre: "Llavero flautin", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["flautin.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 17,
        nombre: "Llavero sapo lloron", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["lloron.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 18,
        nombre: "Llavero sapo con oro", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["oro.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 19,
        nombre: "Llavero sapo con platillos", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["platillos.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 20,
        nombre: "Llavero sin calibracion", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["sincalibrar.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 21,
        nombre: "Llavero heraldo", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["heraldo.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 22,
        nombre: "Llavero guardian", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["guardian.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 23,
        nombre: "Llavero cruzado", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["cruzado.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 24,
        nombre: "Llavero arconte", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["arconte.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 25,
        nombre: "Llavero leyenda", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["leyenda.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 26,
        nombre: "Llavero ancestral", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["ancestral.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    { 
        id: 27,
        nombre: "Llavero divino", 
        categoria: "llaveros", 
        precio: 25.00, 
        imagenes: ["divino.jpeg"],
        descripcion: "Llavero resistente con argolla reforzada.",
        tamaño: "5 cm",
        material: "Resina"
    },
    
];

let carrito = [];
let productoActualModal = null;

document.addEventListener('DOMContentLoaded', () => {
    cargarStockInicial();

    // Detección de scroll para el logo
    window.addEventListener('scroll', () => {
        const logo = document.getElementById('dynamic-logo');
        const homeView = document.getElementById('home-view');

        if (window.scrollY > 90 || homeView.style.display === 'none') {
            logo.classList.add('shrunk');
        } else {
            logo.classList.remove('shrunk');
        }
    });
});

// Cargar stock en la página principal
function cargarStockInicial() {
    const stockContainer = document.getElementById('stock-grid');
    stockContainer.innerHTML = '';
    
    const stockItems = inventario.filter(p => p.categoria === 'stock');
    stockItems.forEach(p => {
        stockContainer.innerHTML += crearCardHTML(p);
    });
}

// Plantilla de la tarjeta de producto (Hacer clic en la tarjeta abre el detalle)
function crearCardHTML(p) {
    const primeraImg = p.imagenes && p.imagenes.length > 0 ? p.imagenes[0] : '';
    return `
        <div class="product-card" onclick="abrirDetalleModal(${p.id})">
            <div class="product-img-box">
                <img src="${primeraImg}" alt="${p.nombre}">
            </div>
            <h4 class="product-name">${p.nombre}</h4>
            <p class="product-price">S/ ${p.precio.toFixed(2)}</p>
            <button class="btn-add" onclick="event.stopPropagation(); agregarAlCarrito(${p.id})">
                Agregar al Carrito
            </button>
        </div>
    `;
}

// --- MODAL DE DETALLES DEL PRODUCTO ---
function abrirDetalleModal(id) {
    const prod = inventario.find(p => p.id === id);
    if (!prod) return;

    productoActualModal = prod;

    // Llenar datos de texto
    document.getElementById('detail-title').innerText = prod.nombre;
    document.getElementById('detail-price').innerText = `S/ ${prod.precio.toFixed(2)}`;
    document.getElementById('detail-description').innerText = prod.descripcion || "Figura impresa en 3D con acabados de alta calidad.";
    document.getElementById('detail-size').innerText = prod.tamaño || "Medida estándar";
    document.getElementById('detail-material').innerText = prod.material || "PLA Premium / Resina";

    // Cargar fotos y miniaturas
    const mainImg = document.getElementById('detail-main-img');
    const thumbRow = document.getElementById('detail-thumbnails');
    thumbRow.innerHTML = '';

    if (prod.imagenes && prod.imagenes.length > 0) {
        mainImg.src = prod.imagenes[0];

        // Si hay más de 1 imagen, creamos las miniaturas
        if (prod.imagenes.length > 1) {
            prod.imagenes.forEach((imgUrl, index) => {
                const thumb = document.createElement('img');
                thumb.src = imgUrl;
                thumb.classList.add('thumb-img');
                if (index === 0) thumb.classList.add('active');

                thumb.onclick = () => {
                    mainImg.src = imgUrl;
                    document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
                    thumb.classList.add('active');
                };
                thumbRow.appendChild(thumb);
            });
            thumbRow.style.display = 'flex';
        } else {
            thumbRow.style.display = 'none';
        }
    }

    // Botón de agregar dentro del modal
    const addBtn = document.getElementById('detail-add-btn');
    addBtn.onclick = () => {
        agregarAlCarrito(prod.id);
        cerrarDetalleModal();
    };

    document.getElementById('product-detail-modal').style.display = 'block';
}

function cerrarDetalleModal() {
    document.getElementById('product-detail-modal').style.display = 'none';
    productoActualModal = null;
}

// --- NAVEGACIÓN DE CATEGORÍAS ---
function abrirPantallaCategoria(catSlug, catNombre) {
    document.getElementById('home-view').style.display = 'none';
    const catView = document.getElementById('category-view');
    catView.classList.remove('hidden-view');
    catView.style.display = 'block';

    document.getElementById('dynamic-logo').classList.add('shrunk');
    document.getElementById('cat-view-title').innerText = catNombre.toUpperCase();

    const productosCat = inventario.filter(p => p.categoria === catSlug);
    const grid = document.getElementById('category-products-grid');
    grid.innerHTML = '';
    productosCat.forEach(p => {
        grid.innerHTML += crearCardHTML(p);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function volverAlInicio() {
    document.getElementById('category-view').style.display = 'none';
    const homeView = document.getElementById('home-view');
    homeView.style.display = 'block';
    
    if (window.scrollY < 90) {
        document.getElementById('dynamic-logo').classList.remove('shrunk');
    }
}

// --- CARRITO ---
function agregarAlCarrito(id) {
    const item = inventario.find(p => p.id === id);
    if (item) {
        carrito.push(item);
        actualizarCarrito();
    }
}

function actualizarCarrito() {
    document.getElementById('cart-count').innerText = carrito.length;
    const lista = document.getElementById('cart-items');
    lista.innerHTML = '';

    let total = 0;
    carrito.forEach(p => {
        total += p.precio;
        lista.innerHTML += `
            <li>
                <span>${p.nombre}</span>
                <span>S/ ${p.precio.toFixed(2)}</span>
            </li>
        `;
    });

    document.getElementById('cart-total').innerText = total.toFixed(2);
}

function toggleCartModal() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = (modal.style.display === 'block') ? 'none' : 'block';
}

function enviarPedidoWhatsApp() {
    if (carrito.length === 0) return alert("Tu carrito está vacío.");

    let mensaje = "¡Hola Sunder 3D! Deseo hacer el siguiente pedido:\n\n";
    carrito.forEach((p, i) => {
        mensaje += `${i + 1}. ${p.nombre} - S/ ${p.precio.toFixed(2)}\n`;
    });

    const total = document.getElementById('cart-total').innerText;
    mensaje += `\n*Total a pagar:* S/ ${total}`;

    const telefono = "51928570482"; // Reemplaza con tu número real
    window.open(`https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`, '_blank');
}