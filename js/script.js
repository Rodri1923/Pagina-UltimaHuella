/* ==========================================================
   BASE DE DATOS DE ESPECIES
   ========================================================== */
const especies = [
  {
    nombre: "Tigre de Sumatra",
    nombreCientifico: "Panthera tigris sumatrae",
    descripcion: "Es la subespecie de tigre mas pequeña y oscura que queda. Sobrevive en parches aislados de selva densa en Indonesia, acorralado por la industria del aceite de palma.",
    region: "Isla de Sumatra",
    poblacion: "≈ 400 individuos",
    estado: "EN PELIGRO CRITICO",
    barras: 5,
    fondo: "assets/backgrounds/fondo-tigre.jpeg",
    colores: { principal: "#FF6A00", resplandor: "rgba(255, 106, 0, 0.25)" }
  },
  {
    nombre: "Ballena Azul",
    nombreCientifico: "Balaenoptera musculus",
    descripcion: "El animal mas grande que haya existido en la Tierra. Su recuperacion es lenta debido a colisiones con barcos comerciales y el cambio climatico.",
    region: "Oceanos Globales",
    poblacion: "≈ 15.000 individuos",
    estado: "EN PELIGRO",
    barras: 4,
    fondo: "assets/backgrounds/fondo-ballena.jpeg",
    colores: { principal: "#00D2FF", resplandor: "rgba(0, 210, 255, 0.2)" }
  },
  {
    nombre: "Rinoceronte de Java",
    nombreCientifico: "Rhinoceros sondaicus",
    descripcion: "El mamifero terrestre mas raro del mundo. No queda ninguno en cautiverio. Los ultimos ejemplares viven protegidos en un unico parque nacional.",
    region: "Java (Indonesia)",
    poblacion: "≈ 18 individuos",
    estado: "EN PELIGRO CRITICO",
    barras: 5,
    fondo: "assets/backgrounds/fondo-rinoceronte.jpeg",
    colores: { principal: "#C4A482", resplandor: "rgba(196, 164, 130, 0.15)" }
  },
  {
    nombre: "Orangután de Borneo",
    nombreCientifico: "Pongo pygmaeus",
    descripcion: "Un pariente increiblemente inteligente. Este sabio guardian observa desde su rama como su ecosistema es fragmentado por la deforestacion.",
    region: "Isla de Borneo",
    poblacion: "≈ 55.000 individuos",
    estado: "EN PELIGRO CRITICO",
    barras: 5,
    fondo: "assets/backgrounds/fondo-orangutan.jpeg",
    colores: { principal: "#E67E22", resplandor: "rgba(230, 126, 34, 0.2)" }
  },
  {
    nombre: "Águila Arpía",
    nombreCientifico: "Harpia harpyja",
    descripcion: "Una de las aves rapaces mas imponentes. Su vuelo frontal es majestuoso pero sufre gravemente por la fragmentacion y tala de los bosques.",
    region: "Centro y Sudamerica",
    poblacion: "≈ 50.000 individuos",
    estado: "VULNERABLE",
    barras: 3,
    fondo: "assets/backgrounds/fondo-aguila.jpeg",
    colores: { principal: "#BDC3C7", resplandor: "rgba(189, 195, 199, 0.15)" }
  }
];

let especieActual = 0;
let animando = false;

const heroFondoActual = document.querySelector(".hero__fondo--actual");
const heroContenidoTexto = document.querySelector(".hero__contenido-texto");
const sliderAnterior = document.querySelector("#slider-anterior");
const sliderSiguiente = document.querySelector("#slider-siguiente");
const menuEspecies = document.querySelector("#menu-especies");
const listaTarjetas = document.querySelectorAll(".hero__tarjeta-animal");

function actualizarBranding(especie) {
  const root = document.documentElement;
  root.style.setProperty('--color-branding', especie.colores.principal);
  root.style.setProperty('--color-branding-resplandor', especie.colores.resplandor);
}

function inicializarMenuOpciones() {
  menuEspecies.innerHTML = "";
  especies.forEach((especie, index) => {
    const span = document.createElement("span");
    span.className = "opcion__animal";
    span.textContent = especie.nombre.replace(" de Sumatra", "").replace(" Azul", "").replace(" de Java", "").replace(" de Borneo", "").replace(" Arpía", "");
    span.dataset.index = index;
    span.addEventListener("click", () => {
      if (index !== especieActual && !animando) {
        ejecutarTransicionDirecta(index);
      }
    });
    menuEspecies.appendChild(span);
  });
}

/* AUTOMATIZACIÓN DEL CÁLCULO TRIDIMENSIONAL DEL PARALAJE */
function actualizarPosicionTarjetas() {
  listaTarjetas.forEach((tarjeta) => {
    const tarjetaIndex = parseInt(tarjeta.dataset.index);
    
    // Limpiamos cualquier asignación previa
    tarjeta.classList.remove("pos-centro", "pos-derecha-1", "pos-derecha-2", "pos-izquierda-1", "pos-izquierda-2");

    // Calculamos la distancia relativa circular de cada tarjeta frente al centro
    let distancia = tarjetaIndex - especieActual;
    
    // Ajuste circular para bucle infinito
    if (distancia > 2) distancia -= especies.length;
    if (distancia < -2) distancia += especies.length;

    // Asignamos la clase matemática correspondiente según su distancia
    if (distancia === 0) {
      tarjeta.classList.add("pos-centro");
    } else if (distancia === 1) {
      tarjeta.classList.add("pos-derecha-1");
    } else if (distancia === 2) {
      tarjeta.classList.add("pos-derecha-2");
    } else if (distancia === -1) {
      tarjeta.classList.add("pos-izquierda-1");
    } else if (distancia === -2) {
      tarjeta.classList.add("pos-izquierda-2");
    }
  });
}

function actualizarContenido(especie) {
  heroContenidoTexto.querySelector("h1").textContent = especie.nombre;
  heroContenidoTexto.querySelector(".hero__nombre-cientifico").textContent = especie.nombreCientifico;
  heroContenidoTexto.querySelector(".hero__descripcion").textContent = especie.descripcion;
  
  const valoresDato = heroContenidoTexto.querySelectorAll(".hero__dato-valor");
  if (valoresDato.length >= 2) {
    valoresDato[0].textContent = especie.region;
    valoresDato[1].textContent = especie.poblacion;
  }
  
  heroContenidoTexto.querySelector(".hero__estado-categoria").textContent = especie.estado;

  const barras = heroContenidoTexto.querySelectorAll(".estado__barra");
  barras.forEach((barra, index) => {
    index < especie.barras ? barra.classList.add("activo") : barra.classList.remove("activo");
  });

  heroFondoActual.style.backgroundImage = `url("${especie.fondo}")`;

  actualizarBranding(especie);

  /* SINCRONIZAR LOS DOTS */
  const dots = document.querySelectorAll("#indicador-dots .dot");
  dots.forEach((dot, index) => {
    index === especieActual ? dot.classList.add("activo") : dot.classList.remove("activo");
  });

  /* SINCRONIZAR LA BARRA INFERIOR */
  const opciones = menuEspecies.querySelectorAll(".opcion__animal");
  opciones.forEach((opcion, index) => {
    index === especieActual ? opcion.classList.add("activa") : opcion.classList.remove("activa");
  });

  /* DISPARAR MOVIMIENTO DE PARALAJE EN LAS TARJETAS */
  actualizarPosicionTarjetas();
}

function ejecutarTransicionDirecta(nuevoIndex) {
  animando = true;
  heroContenidoTexto.classList.add("ocultar-texto");

  especieActual = nuevoIndex;
  const nuevaEspecie = especies[especieActual];

  // Las tarjetas cambian de posición de inmediato gracias a CSS transition
  actualizarPosicionTarjetas();

  setTimeout(() => {
    actualizarContenido(nuevaEspecie);
    heroContenidoTexto.classList.remove("ocultar-texto");
    animando = false;
  }, 400);
}

function cambiarEspecie(direccion) {
  if (animando) return;
  const siguienteIndex = (especieActual + direccion + especies.length) % especies.length;
  ejecutarTransicionDirecta(siguienteIndex);
}

sliderAnterior.addEventListener("click", () => cambiarEspecie(-1));
sliderSiguiente.addEventListener("click", () => cambiarEspecie(1));

/* ARRANQUE SEGURO CON ÍNDICE [0] */
inicializarMenuOpciones();
actualizarContenido(especies[0]);
