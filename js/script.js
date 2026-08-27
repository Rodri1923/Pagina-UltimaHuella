/* ==========================================================
   BASE DE DATOS DE ESPECIES CON BRANDING DEDICADO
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
    imagen: "assets/imagenes/tigre.png",
    fondo: "assets/backgrounds/fondo-tigre.jpeg",
    colores: {
      principal: "#FFA500", /* Los 3 detalles adoptan este tono naranja elástico */
      resplandor: "rgba(255, 165, 0, 0.25)"
    }
  },
  {
    nombre: "Ballena Azul",
    nombreCientifico: "Balaenoptera musculus",
    descripcion: "El animal mas grande que haya existido en la Tierra. Su recuperacion es lenta debido a colisiones con barcos comerciales y el cambio climatico.",
    region: "Oceanos Globales",
    poblacion: "≈ 15.000 individuos",
    estado: "EN PELIGRO",
    barras: 4,
    imagen: "assets/imagenes/ballena.png",
    fondo: "assets/backgrounds/fondo-ballena.jpeg",
    colores: {
      principal: "#00D2FF", /* Los 3 detalles adoptan este tono cian agua */
      resplandor: "rgba(0, 210, 255, 0.2)"
    }
  },
  {
    nombre: "Rinoceronte de Java",
    nombreCientifico: "Rhinoceros sondaicus",
    descripcion: "El mamifero terrestre mas raro del mundo. No queda ninguno en cautiverio. Los ultimos ejemplares viven protegidos en un unico parque nacional.",
    region: "Java (Indonesia)",
    poblacion: "≈ 18 individuos",
    estado: "EN PELIGRO CRITICO",
    barras: 5,
    imagen: "assets/imagenes/rinoceronte.png",
    fondo: "assets/backgrounds/fondo-rinoceronte.jpeg",
    colores: {
      principal: "#C4A482", /* Los 3 detalles adoptan este tono tierra */
      resplandor: "rgba(196, 164, 130, 0.15)"
    }
  },
  {
    nombre: "Orangután de Borneo",
    nombreCientifico: "Pongo pygmaeus",
    descripcion: "Un pariente increiblemente inteligente. Este sabio guardian observa desde su rama como su ecosistema es fragmentado por la deforestacion.",
    region: "Isla de Borneo",
    poblacion: "≈ 55.000 individuos",
    estado: "EN PELIGRO CRITICO",
    barras: 5,
    imagen: "assets/imagenes/orangutan.png",
    fondo: "assets/backgrounds/fondo-orangutan.jpeg",
    colores: {
      principal: "#E67E22", /* Los 3 detalles adoptan este tono terracota */
      resplandor: "rgba(230, 126, 34, 0.2)"
    }
  },
  {
    nombre: "Águila Arpía",
    nombreCientifico: "Harpia harpyja",
    descripcion: "Una de las aves rapaces mas imponentes. Su vuelo frontal es majestuoso pero sufre gravemente por la fragmentacion y tala de los bosques.",
    region: "Centro y Sudamerica",
    poblacion: "≈ 50.000 individuos",
    estado: "VULNERABLE",
    barras: 3,
    imagen: "assets/imagenes/aguila.png",
    fondo: "assets/backgrounds/fondo-aguila.jpeg",
    colores: {
      principal: "#BDC3C7", /* Los 3 detalles adoptan este tono plata */
      resplandor: "rgba(189, 195, 199, 0.15)"
    }
  }
];

let especieActual = 0;
let animando = false;

const heroFondoActual = document.querySelector(".hero__fondo--actual");
const heroContenidoTexto = document.querySelector(".hero__contenido-texto");
const heroAnimal = document.querySelector(".hero__animal");
const heroAnimalImagen = document.querySelector(".hero__animal img");
const sliderAnterior = document.querySelector("#slider-anterior");
const sliderSiguiente = document.querySelector("#slider-siguiente");
const menuEspecies = document.querySelector("#menu-especies");

/* ENVIAR LOS COLORES DE LOS 3 DETALLES AL CSS */
function actualizarBranding(especie) {
  const root = document.documentElement;
  root.style.setProperty('--color-branding', especie.colores.principal);
  root.style.setProperty('--color-branding-resplandor', especie.colores.resplandor);
}

/* CONSTRUIR LA BARRA DE SELECCIÓN CLICABLE UNA SOLA VEZ */
function inicializarMenuOpciones() {
  menuEspecies.innerHTML = "";
  especies.forEach((especie, index) => {
    const span = document.createElement("span");
    span.className = "opcion__animal";
    span.textContent = especie.nombre.split(" ")[0]; // Simplifica el nombre largo para que quepa bien en la barra
    span.dataset.index = index;
    
    // Al hacer clic, viaja directamente al animal seleccionado con transición smooth
    span.addEventListener("click", () => {
      if (index !== especieActual) {
        ejecutarTransicionDirecta(index);
      }
    });
    menuEspecies.appendChild(span);
  });
}

function actualizarContenido(especie) {
  /* REFRESCAR TEXTOS */
  heroContenidoTexto.querySelector("h1").textContent = especie.nombre;
  heroContenidoTexto.querySelector(".hero__nombre-cientifico").textContent = especie.nombreCientifico;
  heroContenidoTexto.querySelector(".hero__descripcion").textContent = especie.descripcion;
  
  const valoresDato = heroContenidoTexto.querySelectorAll(".hero__dato-valor");
  if (valoresDato.length >= 2) {
    valoresDato.textContent = especie.region;
    valoresDato.textContent = especie.poblacion;
  }
  
  heroContenidoTexto.querySelector(".hero__estado-categoria").textContent = especie.estado;

  /* REFRESCAR BARRAS DE ESTADO */
  const barras = heroContenidoTexto.querySelectorAll(".estado__barra");
  barras.forEach((barra, index) => {
    if (index < especie.barras) {
      barra.classList.add("activo");
    } else {
      barra.classList.remove("activo");
    }
  });

  /* REFRESCAR IMÁGENES */
  heroAnimalImagen.src = especie.imagen;
  heroAnimalImagen.alt = especie.nombre;
  heroFondoActual.style.backgroundImage = `url("${especie.fondo}")`;

  actualizarBranding(especie);

  /* ACTUALIZAR INDICADOR DE PÁGINAS (DOTS) */
  const dots = document.querySelectorAll("#indicador-dots .dot");
  dots.forEach((dot, index) => {
    index === especieActual ? dot.classList.add("activo") : dot.classList.remove("activo");
  });

  /* ACTUALIZAR LA OPCIÓN ACTIVA EN LA BARRA DE SELECCIÓN */
  const opciones = menuEspecies.querySelectorAll(".opcion__animal");
  opciones.forEach((opcion, index) => {
    index === especieActual ? opcion.classList.add("activa") : opcion.classList.remove("activa");
  });

  /* CONTROL DE LA CLASE DINÁMICA INDEPENDIENTE */
  heroAnimal.className = "hero__animal";
  const claseUnica = "animal-" + especie.nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-');
  heroAnimal.classList.add(claseUnica);
}

/* LÓGICA CORE DE TRANSICIÓN SUAVE (SMOOTH MOTIONS) */
function ejecutarTransicionDirecta(nuevoIndex) {
  if (animando) return;
  animando = true;

  heroContenidoTexto.classList.add("ocultar-texto");
  heroAnimal.classList.add("ocultar-animal");

  especieActual = nuevoIndex;
  const nuevaEspecie = especies[especieActual];

  setTimeout(() => {
    actualizarContenido(nuevaEspecie);
    heroContenidoTexto.classList.remove("ocultar-texto");
    heroAnimal.classList.remove("ocultar-animal");
    animando = false;
  }, 400);
}

function cambiarEspecie(direccion) {
  const siguienteIndex = (especieActual + direccion + especies.length) % especies.length;
  ejecutarTransicionDirecta(siguienteIndex);
}

/* LISTENERS */
sliderAnterior.addEventListener("click", () => cambiarEspecie(-1));
sliderSiguiente.addEventListener("click", () => cambiarEspecie(1));

/* INICIALIZACIÓN */
inicializarMenuOpciones();
actualizarContenido(especies[especieActual]);
