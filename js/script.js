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
      principal: "#FF6A00",      /* Naranja fuego para tipografía */
      secundario: "#FFD700"      /* Oro para las barras activas */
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
      principal: "#00D2FF",      /* Cian agua */
      secundario: "#0078FF"      /* Azul oceánico */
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
      principal: "#C4A482",      /* Ocre tierra */
      secundario: "#8B5A2B"      /* Marrón robusto */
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
      principal: "#E67E22",      /* Terracota */
      secundario: "#F39C12"      /* Ámbar */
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
      principal: "#BDC3C7",      /* Plata tormenta */
      secundario: "#95A5A6"      /* Gris plomo */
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

/* CONFIGURAR EL COMPORTAMIENTO DE MARCA */
function actualizarBranding(especie) {
  const root = document.documentElement;
  root.style.setProperty('--color-principal', especie.colores.principal);
  root.style.setProperty('--color-secundario', especie.colores.secundario);
}

function actualizarContenido(especie) {
  heroContenidoTexto.querySelector("h1").textContent = especie.nombre;
  heroContenidoTexto.querySelector(".hero__nombre-cientifico").textContent = especie.nombreCientifico;
  heroContenidoTexto.querySelector(".hero__descripcion").textContent = especie.descripcion;
  
  const valoresDato = heroContenidoTexto.querySelectorAll(".hero__dato-valor");
  if (valoresDato.length >= 2) {
    valoresDato.textContent = especie.region;
    valoresDato.textContent = especie.poblacion;
  }
  
  heroContenidoTexto.querySelector(".hero__estado-categoria").textContent = especie.estado;

  const barras = heroContenidoTexto.querySelectorAll(".estado__barra");
  barras.forEach((barra, index) => {
    if (index < especie.barras) {
      barra.classList.add("activo");
    } else {
      barra.classList.remove("activo");
    }
  });

  heroAnimalImagen.src = especie.imagen;
  heroAnimalImagen.alt = especie.nombre;
  heroFondoActual.style.backgroundImage = `url("${especie.fondo}")`;

  actualizarBranding(especie);

  /* ASIGNAR CLASE INDEPENDIENTE LIMPIANDO LAS ANTERIORES */
  heroAnimal.className = "hero__animal";
  const claseUnica = "animal-" + especie.nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-');
  heroAnimal.classList.add(claseUnica);
}

function cambiarEspecie(direccion) {
  if (animando) return;
  animando = true;

  /* TRANSICIONES DEL DESLIZAMIENTO */
  heroContenidoTexto.classList.add("ocultar-texto");
  heroAnimal.classList.add("ocultar-animal");

  especieActual += direccion;
  if (especieActual >= especies.length) especieActual = 0;
  if (especieActual < 0) especieActual = especies.length - 1;

  const nuevaEspecie = especies[especieActual];

  setTimeout(() => {
    actualizarContenido(nuevaEspecie);

    heroContenidoTexto.classList.remove("ocultar-texto");
    heroAnimal.classList.remove("ocultar-animal");

    animando = false;
  }, 400);
}

sliderAnterior.addEventListener("click", () => cambiarEspecie(-1));
sliderSiguiente.addEventListener("click", () => cambiarEspecie(1));

/* INICIALIZACIÓN */
actualizarContenido(especies[especieActual]);
