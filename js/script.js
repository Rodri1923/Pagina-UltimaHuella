const especies = [
  {
    nombre: "Tigre de Sumatra",
    nombreCientifico: "Panthera tigris sumatrae",
    descripcion: "Es la subespecie de tigre mas pequeña y oscura que queda. Sobrevive en parches aislados de selva densa en Indonesia, acorralado por la industria del aceite de palma.",
    region: "Isla de Sumatra",
    poblacion: "≈ 400 individuos",
    tendencia: { clase: "decreciendo", icono: "↓", texto: "Decreciendo" },
    estado: "EN PELIGRO CRITICO",
    nivelEstado: 5,
    fondo: "assets/backgrounds/fondo-tigre.jpeg",
    colores: { principal: "#FF6A00", resplandor: "rgba(255, 106, 0, 0.25)" }
  },
  {
    nombre: "Ballena Azul",
    nombreCientifico: "Balaenoptera musculus",
    descripcion: "El animal mas grande que haya existido en la Tierra. Su recuperacion es lenta debido a colisiones con barcos comerciales y el cambio climatico.",
    region: "Oceanos Globales",
    poblacion: "≈ 15.000 individuos",
    tendencia: { clase: "estable", icono: "→", texto: "Estable" },
    estado: "EN PELIGRO",
    nivelEstado: 4,
    fondo: "assets/backgrounds/fondo-ballena.jpeg",
    colores: { principal: "#00D2FF", resplandor: "rgba(0, 210, 255, 0.2)" }
  },
  {
    nombre: "Rinoceronte de Java",
    nombreCientifico: "Rhinoceros sondaicus",
    descripcion: "El mamifero terrestre mas raro del mundo. No queda ninguno en cautiverio. Los ultimos ejemplares viven protegidos en un unico parque nacional.",
    region: "Java (Indonesia)",
    poblacion: "≈ 18 individuos",
    tendencia: { clase: "estable", icono: "→", texto: "Estable" },
    estado: "EN PELIGRO CRITICO",
    nivelEstado: 5,
    fondo: "assets/backgrounds/fondo-rinoceronte.jpeg",
    colores: { principal: "#C4A482", resplandor: "rgba(196, 164, 130, 0.15)" }
  },
  {
    nombre: "Orangután de Borneo",
    nombreCientifico: "Pongo pygmaeus",
    descripcion: "Un pariente increiblemente inteligente. Este sabio guardian observa desde su rama como su ecosistema es fragmentado por la deforestacion.",
    region: "Isla de Borneo",
    poblacion: "≈ 55.000 individuos",
    tendencia: { clase: "decreciendo", icono: "↓", texto: "Decreciendo" },
    estado: "EN PELIGRO CRITICO",
    nivelEstado: 5,
    fondo: "assets/backgrounds/fondo-orangutan.jpeg",
    colores: { principal: "#E67E22", resplandor: "rgba(230, 126, 34, 0.2)" }
  },
  {
    nombre: "Águila Arpía",
    nombreCientifico: "Harpia harpyja",
    descripcion: "Una de las aves rapaces mas imponentes. Su vuelo frontal es majestuoso pero sufre gravemente por la fragmentacion y tala de los bosques.",
    region: "Centro y Sudamerica",
    poblacion: "≈ 50.000 individuos",
    tendencia: { clase: "decreciendo", icono: "↓", texto: "Decreciendo" },
    estado: "VULNERABLE",
    nivelEstado: 3,
    fondo: "assets/backgrounds/fondo-aguila.jpeg",
    colores: { principal: "#BDC3C7", resplandor: "rgba(189, 195, 199, 0.15)" }
  }
];

let especieActual = 0;
let animando = false;

const heroFondoActual = document.querySelector(".hero__fondo--actual");
const pistaTexto = document.querySelector("#pista-texto");
const sliderAnterior = document.querySelector("#slider-anterior");
const sliderSiguiente = document.querySelector("#slider-siguiente");
const menuEspecies = document.querySelector("#menu-especies");
const listaTarjetas = document.querySelectorAll(".hero__tarjeta-animal");
const indicadorMovil = document.querySelector("#indicador-movil");

function actualizarBranding(especie) {
  const root = document.documentElement;
  root.style.setProperty('--color-branding', especie.colores.principal);
  root.style.setProperty('--color-branding-resplandor', especie.colores.resplandor);
}

function moverIndicador() {
  const opcionActiva = menuEspecies.querySelector(".opcion__animal.activa");
  if (opcionActiva && indicadorMovil) {
    indicadorMovil.style.left = `${opcionActiva.offsetLeft}px`;
    indicadorMovil.style.width = `${opcionActiva.offsetWidth}px`;
  }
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

function actualizarPosicionTarjetas() {
  listaTarjetas.forEach((tarjeta) => {
    const tarjetaIndex = parseInt(tarjeta.dataset.index);
    tarjeta.classList.remove("pos-centro", "pos-derecha-1", "pos-derecha-2", "pos-izquierda-1", "pos-izquierda-2");

    let distancia = tarjetaIndex - especieActual;
    if (distancia > 2) distancia -= especies.length;
    if (distancia < -2) distancia += especies.length;

    if (distancia === 0) tarjeta.classList.add("pos-centro");
    else if (distancia === 1) tarjeta.classList.add("pos-derecha-1");
    else if (distancia === 2) tarjeta.classList.add("pos-derecha-2");
    else if (distancia === -1) tarjeta.classList.add("pos-izquierda-1");
    else if (distancia === -2) tarjeta.classList.add("pos-izquierda-2");
  });
}

function actualizarDatosEnBloque(bloque, especie) {
  const h1 = bloque.querySelector("h1");
  h1.textContent = especie.nombre;
  h1.style.color = especie.colores.principal;
  
  bloque.querySelector(".hero__nombre-cientifico").textContent = especie.nombreCientifico;
  bloque.querySelector(".hero__descripcion").textContent = especie.descripcion;
  
  const vals = bloque.querySelectorAll(".hero__dato-valor");
  if (vals.length >= 2) {
    vals[0].textContent = especie.region;
    vals[1].textContent = especie.poblacion;
  }

  const contenedorTendencia = bloque.querySelector(".hero__tendencia-poblacion");
  if (contenedorTendencia) {
    contenedorTendencia.className = `hero__tendencia-poblacion ${especie.tendencia.clase}`;
    contenedorTendencia.innerHTML = `<span class="tendencia__icono">${especie.tendencia.icono}</span> <span class="tendencia__texto">${especie.tendencia.texto}</span>`;
  }
  
  bloque.querySelector(".hero__estado-categoria").textContent = especie.estado;

  const bars = bloque.querySelectorAll(".estado__barra");
  bars.forEach((b, i) => {
    b.className = `estado__barra nivel-${i}`;
    if (i <= especie.nivelEstado) {
      b.classList.add("activo");
    }
  });
}

function sincronizarBarraYDots() {
  const opciones = menuEspecies.querySelectorAll(".opcion__animal");
  opciones.forEach((op, i) => {
    i === especieActual ? op.classList.add("activa") : op.classList.remove("activa");
  });
  moverIndicador();
}

function ejecutarTransicionDirecta(nuevoIndex) {
  if (animando) return;
  animando = true;

  const direccion = nuevoIndex > especieActual ? "adelante" : "atras";
  const nuevaEspecie = especies[nuevoIndex];

  const contenidoViejo = pistaTexto.querySelector(".hero__contenido-texto");
  const contenidoNuevo = contenidoViejo.cloneNode(true);

  actualizarDatosEnBloque(contenidoNuevo, nuevaEspecie);

  if (direccion === "adelante") {
    pistaTexto.appendChild(contenidoNuevo); 
    pistaTexto.style.transition = "none";
    pistaTexto.style.transform = "translateX(0)";
    setTimeout(() => {
      pistaTexto.style.transition = "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)";
      pistaTexto.style.transform = "translateX(-50%)"; 
    }, 20);
  } else {
    pistaTexto.insertBefore(contenidoNuevo, contenidoViejo); 
    pistaTexto.style.transition = "none";
    pistaTexto.style.transform = "translateX(-50%)";
    setTimeout(() => {
      pistaTexto.style.transition = "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)";
      pistaTexto.style.transform = "translateX(0)"; 
    }, 20);
  }

  especieActual = nuevoIndex;
  heroFondoActual.style.backgroundImage = `url("${nuevaEspecie.fondo}")`;
  actualizarBranding(nuevaEspecie);
  actualizarPosicionTarjetas();
  sincronizarBarraYDots(); 

  setTimeout(() => {
    pistaTexto.removeChild(contenidoViejo);
    pistaTexto.style.transition = "none";
    pistaTexto.style.transform = "translateX(0)";
    animando = false;
  }, 620);
}

function cambiarEspecie(direccion) {
  if (animando) return;
  const siguienteIndex = (especieActual + direccion + especies.length) % especies.length;
  ejecutarTransicionDirecta(siguienteIndex);
}

sliderAnterior.addEventListener("click", () => cambiarEspecie(-1));
sliderSiguiente.addEventListener("click", () => cambiarEspecie(1));

inicializarMenuOpciones();
actualizarDatosEnBloque(pistaTexto.querySelector(".hero__contenido-texto"), especies[especieActual]);
heroFondoActual.style.backgroundImage = `url("${especies[especieActual].fondo}")`;
actualizarBranding(especies[especieActual]);
sincronizarBarraYDots();
actualizarPosicionTarjetas();

window.addEventListener('load', () => {
    setTimeout(moverIndicador, 100);
});