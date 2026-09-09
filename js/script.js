document.addEventListener('DOMContentLoaded', () => {

    // =================================================================== */
    // 1. DATOS DE LAS ESPECIES (Hero y Carrusel con color dinámico)
    // =================================================================== */
    const especies = [
        {
            nombre: "Tigre de Sumatra",
            cientifico: "Panthera tigris sondaica",
            region: "Sumatra, Indonesia",
            poblacion: "Menos de 400 individuos maduros",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            estadoTexto: "En Peligro Crítico",
            nivelEstado: 6,
            descripcion: "Ágil, sigiloso y solitario, el tigre de Sumatra es un depredador perfectamente adaptado a la selva. La deforestación, la caza furtiva y la pérdida de presas reducen cada vez más su territorio.",
            fondo: "assets/backgrounds/fondo-tigre.jpeg",
            color: "#E85D04",
            enlaceRedList: "https://www.iucnredlist.org/species/15955/214862019"
        },
        {
            nombre: "Ballena Azul",
            cientifico: "Balaenoptera musculus",
            region: "Océanos Globales",
            poblacion: "Aprox. 5,000 - 15,000",
            tendencia: "creciendo",
            tendenciaTexto: "Creciendo lentamente",
            estadoTexto: "En Peligro",
            nivelEstado: 5,
            descripcion: "Gigante de los océanos, la ballena azul se alimenta filtrando diminutos organismos del agua. Tras sobrevivir a la caza industrial, hoy enfrenta colisiones con barcos, contaminación acústica y cambios en la disponibilidad de alimento.",
            fondo: "assets/backgrounds/fondo-ballena.jpeg",
            color: "#00A8FF",
            enlaceRedList: "https://www.iucnredlist.org/species/2477/156923585"
        },
        {
            nombre: "Rinoceronte Blanco",
            cientifico: "Rhinoceros sondaicus",
            region: "Ujung Kulon, Java",
            poblacion: "10,080",
            tendencia: "estable",
            tendenciaTexto: "Estable (crítico)",
            estadoTexto: "En Peligro Crítico",
            nivelEstado: 5,
            descripcion: "El mamífero grande más amenazado del planeta. Toda su población mundial sobrevive en un único parque nacional cercado por volcanes.",
            fondo: "assets/backgrounds/fondo-rinoceronte.jpeg",
            color: "#fad179",
            enlaceRedList: "https://www.iucnredlist.org/species/4185/45813880"
        },
        {
            nombre: "Orangután de Borneo",
            cientifico: "Pongo pygmaeus",
            region: "Borneo, Sudeste Asiático",
            poblacion: "Aprox. 104.700",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            estadoTexto: "En Peligro Crítico",
            nivelEstado: 6,
            descripcion: "Inteligente, solitario y perfectamente adaptado a la vida en los árboles, el orangután de Borneo depende de bosques que desaparecen a gran velocidad. La tala, la agricultura y la caza reducen su hábitat y fragmentan sus poblaciones.",
            fondo: "assets/backgrounds/fondo-orangutan.jpeg",
            color: "#2ECC71",
            enlaceRedList: "https://www.iucnredlist.org/species/17975/123809220"
        },
        {
            nombre: "Águila Harpía",
            cientifico: "Harpia harpyja",
            region: "América Central y del Sur",
            poblacion: "Aprox. 100,000-250,000",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            estadoTexto: "Casi Amenazado",
            nivelEstado: 2,
            descripcion: "Depredador dominante de las selvas tropicales, el águila harpía necesita grandes extensiones de bosque para cazar y reproducirse. La deforestación y la fragmentación del hábitat reducen sus territorios y pueden impedir que sus crías sobrevivan.",
            fondo: "assets/backgrounds/fondo-aguila.jpeg",
            color: "#F1C40F",
            enlaceRedList: "https://www.iucnredlist.org/species/22695998/197957213"
        }
    ];

    let indiceActual = 0;
    const totalEspecies = especies.length;

    // Elementos del DOM del Hero
    const heroFondo = document.querySelector('.hero__fondo');
    const pistaTexto = document.getElementById('pista-texto');
    const menuEspecies = document.getElementById('menu-especies');
    const indicadorMovil = document.getElementById('indicador-movil');
    const botonAnterior = document.getElementById('slider-anterior');
    const botonSiguiente = document.getElementById('slider-siguiente');
    const tarjetas = document.querySelectorAll('.hero__tarjeta-animal');

    // =================================================================== */
    // 2. INICIALIZAR EL MENU DE ESPECIES (HERO) Y ASIGNAR EVENTOS
    // =================================================================== */
    function inicializarMenu() {
        if (!menuEspecies) return;
        menuEspecies.innerHTML = '';
        especies.forEach((esp, index) => {
            const span = document.createElement('span');
            span.classList.add('opcion__animal');
            if (index === indiceActual) span.classList.add('activa');
            span.textContent = esp.nombre.split(' ')[0];
            span.addEventListener('click', () => cambiarEspecie(index));
            menuEspecies.appendChild(span);
        });
        actualizarIndicadorMovil();
    }

    // =================================================================== */
    // 3. ACTUALIZAR EL INDICADOR MOVIL DEL MENU DE ESPECIES (HERO)
    // =================================================================== */
    function actualizarIndicadorMovil() {
        if (!indicadorMovil || !menuEspecies) return;
        const opciones = menuEspecies.querySelectorAll('.opcion__animal');
        if (opciones.length === 0) return;
        const opcionActiva = opciones[indiceActual];
        
        indicadorMovil.style.width = `${opcionActiva.offsetWidth}px`;
        indicadorMovil.style.left = `${opcionActiva.offsetLeft}px`;
    }

    // =================================================================== */
    // 4. CAMBIAR LA ESPECIE ACTIVA EN EL HERO Y ACTUALIZAR EL ESTADO DEL CARRUSEL
    // =================================================================== */
    function cambiarEspecie(nuevoIndice) {
        indiceActual = nuevoIndice;
        const esp = especies[indiceActual];

        const root = document.documentElement;
        root.style.setProperty('--color-branding', esp.color);
        root.style.setProperty('--color-branding-resplandor', hexToRGBA(esp.color, 0.2));

        if (menuEspecies) {
            const opciones = menuEspecies.querySelectorAll('.opcion__animal');
            opciones.forEach((op, idx) => {
                if (idx === indiceActual) {
                    op.classList.add('activa');
                } else {
                    op.classList.remove('activa');
                }
            });
            actualizarIndicadorMovil();
        }

        if (heroFondo) {
            heroFondo.style.backgroundImage = `url('${esp.fondo}')`;
        }

        if (pistaTexto) {
            pistaTexto.innerHTML = `
                <div class="hero__contenido-texto">
                    <span class="hero__nombre-cientifico">${esp.cientifico}</span>
                    <h1>${esp.nombre}</h1>
                    <p class="hero__descripcion">${esp.descripcion}</p>
                    
                    <div class="hero__datos">
                        <div class="hero__dato">
                            <span class="hero__dato-etiqueta">REGION</span>
                            <span class="hero__dato-valor">${esp.region}</span>
                        </div>
                        <div class="hero__dato">
                            <span class="hero__dato-etiqueta">POBLACION</span>
                            <span class="hero__dato-valor">${esp.poblacion}</span>
                            <span class="hero__tendencia-poblacion ${esp.tendencia}">
                                <span class="tendencia__icono">&rarr;</span> <span class="tendencia__texto">${esp.tendenciaTexto}</span>
                            </span>
                        </div>
                    </div>

                    <div class="hero__estado-fila">
                        <div class="hero__estado">
                            <span class="hero__estado-etiqueta">ESTADO DE CONSERVACION (UICN)</span>
                            <div class="hero__estado-barras">
                                <span class="estado__barra nivel-0 ${esp.nivelEstado >= 0 ? 'activo' : ''}"></span>
                                <span class="estado__barra nivel-1 ${esp.nivelEstado >= 1 ? 'activo' : ''}"></span>
                                <span class="estado__barra nivel-2 ${esp.nivelEstado >= 2 ? 'activo' : ''}"></span>
                                <span class="estado__barra nivel-3 ${esp.nivelEstado >= 3 ? 'activo' : ''}"></span>
                                <span class="estado__barra nivel-4 ${esp.nivelEstado >= 4 ? 'activo' : ''}"></span>
                                <span class="estado__barra nivel-5 ${esp.nivelEstado >= 5 ? 'activo' : ''}"></span>
                                <span class="estado__barra nivel-6 ${esp.nivelEstado >= 6 ? 'activo' : ''}"></span>
                                <span class="estado__barra nivel-7 ${esp.nivelEstado >= 7 ? 'activo' : ''}"></span>
                                <span class="estado__barra nivel-8 ${esp.nivelEstado >= 8 ? 'activo' : ''}"></span>
                            </div>
                            <span class="hero__estado-categoria">${esp.estadoTexto}</span>
                        </div>
                    </div>
                </div>
            `;
        }

        tarjetas.forEach((tarjeta) => {
            const tarjetaIndex = parseInt(tarjeta.getAttribute('data-index'));
            tarjeta.className = 'hero__tarjeta-animal';

            // distancia de esta tarjeta respecto a la activa, pero "en circulo":
            // si el resultado se pasa de +2/-2 le sumo o resto totalEspecies para
            // que las tarjetas del final tambien puedan aparecer pegadas a las del principio
            let diferencia = tarjetaIndex - indiceActual;

            if (diferencia > 2) diferencia -= totalEspecies;
            if (diferencia < -2) diferencia += totalEspecies;

            if (diferencia === 0) {
                tarjeta.classList.add('pos-centro');
            } else if (diferencia === 1) {
                tarjeta.classList.add('pos-derecha-1');
            } else if (diferencia === 2 || diferencia === -(totalEspecies - 2)) {
                tarjeta.classList.add('pos-derecha-2');
            } else if (diferencia === -1) {
                tarjeta.classList.add('pos-izquierda-1');
            } else if (diferencia === -2 || diferencia === (totalEspecies - 2)) {
                tarjeta.classList.add('pos-izquierda-2');
            }

            const botonAccion = tarjeta.querySelector('.tarjeta__boton-accion');
            if (botonAccion) {
                const datosEsp = especies[tarjetaIndex];
                if (datosEsp && datosEsp.enlaceRedList) {
                    botonAccion.onclick = () => {
                        window.open(datosEsp.enlaceRedList, '_blank');
                    };
                }
            }
        });
    }

    function hexToRGBA(hex, alpha) {
        let c = hex.replace('#', '');
        if (c.length === 3) {
            c = c.split('').map(x => x + x).join('');
        }
        const num = parseInt(c, 16);
        return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
    }

    // =================================================================== */
    // 5. ASIGNAR EVENTOS A LOS BOTONES DE NAVEGACION DEL CARRUSEL (HERO)
    // =================================================================== */
    if (botonSiguiente) {
        botonSiguiente.addEventListener('click', () => {
            let siguiente = (indiceActual + 1) % totalEspecies;
            cambiarEspecie(siguiente);
        });
    }

    if (botonAnterior) {
        botonAnterior.addEventListener('click', () => {
            let anterior = (indiceActual - 1 + totalEspecies) % totalEspecies;
            cambiarEspecie(anterior);
        });
    }

    inicializarMenu();
    cambiarEspecie(0);


    // =================================================================== */
    // 6. OBSERVER PARA REVELAR LA SECCION DE CRISIS AL SCROLL
    // =================================================================== */
    const seccionCrisis = document.querySelector('.seccion-crisis');
    
    if (seccionCrisis) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        observer.observe(seccionCrisis);
    }


    // =================================================================== */
    // 7. CARRUSEL DE ESPECIES EN CRISIS (SLIDER HORIZONTAL)
    // =================================================================== */
    const especiesCrisis = [
        {
            nombre: "Elefante de Sumatra",
            poblacion: "≈ 2,400 - 2,800",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            descripcion: "Aislado en pequeños fragmentos de bosque, pierde sus rutas de desplazamiento por la expansión de plantaciones industriales.",
            imagen: "assets/imagenes/crisis/elefante_sumatra.jpg"
        },
        {
            nombre: "Vaquita Marina",
            poblacion: "≤ 10",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            descripcion: "El cetáceo más amenazado del mundo agoniza atrapado en redes de pesca ilegal destinadas a la captura de <a href=\"https://es.wikipedia.org/wiki/Totoaba_macdonaldi\" target=\"_blank\" style=\"text-decoration: underline; color: inherit;\">totoaba</a>.",
            imagen: "assets/imagenes/crisis/vaquita_marina.jpg"
        },
        {
            nombre: "Gorila de Montaña",
            poblacion: "> 1.000",
            tendencia: "creciendo",
            tendenciaTexto: "Creciendo",
            descripcion: "Una historia de recuperación: su población crece gracias a la conservación, aunque sigue amenazado por conflictos y enfermedades.",
            imagen: "assets/imagenes/crisis/gorila.jpg", claseImg: "posicion-gorila"
        },
        {
            nombre: "Tortuga Baula",
            poblacion: "≈ 20.000 – 30.000",
            tendencia: "decreciendo",
            tendenciaTexto: "En declive",
            descripcion: "La mayor de las tortugas marinas enfrenta la pérdida de playas de anidación, la pesca incidental y la contaminación por plásticos.",
            imagen: "assets/imagenes/crisis/tortuga_baula.jpg"
        },
        {
            nombre: "Rinoceronte Negro",
            poblacion: "≈ 6.800",
            tendencia: "creciendo",
            tendenciaTexto: "Creciendo",
            descripcion: "Su población vuelve a crecer, pero la caza furtiva y el comercio ilegal de sus cuernos todavía amenazan su recuperación.",
            imagen: "assets/imagenes/crisis/rino_negro.jpg"
        },
        {
            nombre: "Leopardo de las Nieves",
            poblacion: "≈ 7.400 – 8.000",
            tendencia: "estable",
            tendenciaTexto: "Estable",
            descripcion: "Dueño de enormes territorios montañosos, pierde hábitat y presas mientras el cambio climático transforma su ecosistema.",
            imagen: "assets/imagenes/crisis/leopardo_nieves.jpg"
        },
        {
            nombre: "Pangolín de Sunda",
            poblacion: "Sin estimación fiable",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            descripcion: "Uno de los mamíferos más traficados del mundo, perseguido por el comercio ilegal de sus escamas y su carne.",
            imagen: "assets/imagenes/crisis/pangolin.jpg"
        },
        {
            nombre: "Axolote Mexicano",
            poblacion: "< 1.000",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            descripcion: "Confinado a los canales de Xochimilco, sobrevive entre aguas contaminadas y un hábitat cada vez más reducido.",
            imagen: "assets/imagenes/crisis/axolote.jpg", claseImg: "posicion-axolote"
        },
        {
            nombre: "Oso Polar",
            poblacion: "≈ 22.000 – 31.000",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            descripcion: "Depende del hielo marino para cazar; su desaparición obliga a recorrer distancias cada vez mayores en busca de alimento.",
            imagen: "assets/imagenes/crisis/oso_polar.jpg",
            claseImg: "posicion-oso"
        },
        {
            nombre: "Panda Rojo",
            poblacion: "< 10.000",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            descripcion: "Aislado en bosques montañosos del Himalaya, pierde su hábitat por la deforestación y la fragmentación del bosque.",
            imagen: "assets/imagenes/crisis/panda_rojo.jpg"
        }
    ];

    const trackCrisis = document.getElementById('crisis-track');
    const btnPrevCrisis = document.getElementById('crisis-prev');
    const btnNextCrisis = document.getElementById('crisis-next');

    if (trackCrisis) {
        trackCrisis.innerHTML = especiesCrisis.map(esp => `
            <div class="especie-tarjeta-mini">
                <div class="especie-tarjeta-mini__img">
                    <img src="${esp.imagen}" alt="${esp.nombre}" class="${esp.claseImg || ''}">
                </div>
                <div class="especie-tarjeta-mini__contenido">
                    <h4>${esp.nombre}</h4>
                    <p>${esp.descripcion}</p>
                    <div class="tarjeta-mini__meta">
                        <span class="tarjeta-mini__poblacion">Población: ${esp.poblacion}</span>
                        <span class="hero__tendencia-poblacion ${esp.tendencia}">
                            <span class="tendencia__texto">(${esp.tendenciaTexto})</span>
                        </span>
                    </div>
                </div>
            </div>
        `).join('');

        let desplazamientoActual = 0;

        const calcularDesplazamiento = () => {
            const tarjetaEl = trackCrisis.querySelector('.especie-tarjeta-mini');
            if (!tarjetaEl) return 0;
            return tarjetaEl.offsetWidth + 20;
        };

        if (btnNextCrisis && btnPrevCrisis) {
            btnNextCrisis.addEventListener('click', () => {
                const anchoPaso = calcularDesplazamiento();
                const maxDesplazamiento = trackCrisis.scrollWidth - trackCrisis.parentElement.offsetWidth;
                desplazamientoActual += anchoPaso * 2;
                if (desplazamientoActual > maxDesplazamiento) {
                    desplazamientoActual = maxDesplazamiento;
                }
                trackCrisis.style.transform = `translateX(-${desplazamientoActual}px)`;
            });

            btnPrevCrisis.addEventListener('click', () => {
                const anchoPaso = calcularDesplazamiento();
                desplazamientoActual -= anchoPaso * 2;
                if (desplazamientoActual < 0) {
                    desplazamientoActual = 0;
                }
                trackCrisis.style.transform = `translateX(-${desplazamientoActual}px)`;
            });
        }
    }


    // =================================================================== */
    // 8. FUNCION PARA REVELAR LA IMAGEN DE LA TARJETA BLUREADA EN CRISIS
    // =================================================================== */
    window.revelarImagen = function() {
        const tarjetaBlureada = document.querySelector('.crisis__tarjeta-foto--blureada');
        if (tarjetaBlureada) {
            tarjetaBlureada.classList.add('revelada');
        }
    };


// =================================================================== */
    // 9. ACTUALIZAR EL MENU DE NAVEGACION SEGUN LA SECCION VISIBLE EN PANTALLA
    // =================================================================== */
    const seccionesPrincipales = document.querySelectorAll('main[id], section[id]');
    const enlacesMenu = document.querySelectorAll('.header__capsula-menu .navegacion__enlace');

    if (seccionesPrincipales.length > 0 && enlacesMenu.length > 0) {
        const observerMenu = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Solo actuamos sobre la sección que está cruzando el umbral de visibilidad
                if (entry.isIntersecting) {
                    const idActual = entry.target.getAttribute('id');
                    
                    enlacesMenu.forEach(enlace => {
                        const href = enlace.getAttribute('href').replace('#', '');
                        if (href === idActual) {
                            enlace.classList.add('activo');
                        } else {
                            enlace.classList.remove('activo');
                        }
                    });
                }
            });
        }, { 
            // Margen ajustado para crear una "franja de lectura" central muy precisa en la pantalla
            rootMargin: "-20% 0px -60% 0px",
            threshold: 0 
        });

        seccionesPrincipales.forEach(seccion => observerMenu.observe(seccion));
    }


    // =================================================================== */
    // 10. INYECCION DINAMICA DE ESPECIES URUGUAYAS EN COLLAGE
    // =================================================================== */
    // "area" es la posicion de cada tarjeta dentro de la grilla del collage (columna/fila
    // inicio y fin, ver .collage-uruguay en el css) y "tamano" define que clase de tamaño
    // usa esa tarjeta (grande, ancha, alta o mediana). "posicion" es opcional y ajusta el
    // encuadre de la foto (object-position) cuando el recorte por defecto no queda bien.
    const especiesUruguay = [
    {
        nombre: "Margay",
        poblacion: "Sin estimación fiable",
        tendencia: "decreciendo",
        tendenciaTexto: "Decreciendo",
        descripcion: "Leopardus wiedii - Pequeño felino arborícola afectado por la pérdida y fragmentación de los montes nativos.",
        imagen: "assets/imagenes/uruguay/margay.jpg",
        tamano: "grande",
        area: "1 / 1 / 3 / 3",
        posicion: "center 17%"
    },

    {
        nombre: "Venado de Campo",
        poblacion: "Sin estimación fiable",
        tendencia: "creciendo",
        tendenciaTexto: "Creciendo",
        descripcion: "Ozotoceros bezoarticus - Especie característica de los pastizales naturales uruguayos, protegida en poblaciones y áreas cada vez más reducidas.",
        imagen: "assets/imagenes/uruguay/venado_campo.jpg",
        tamano: "ancha",
        area: "1 / 3 / 2 / 5",
        posicion: "center 20%"
    },

    {
        nombre: "Lobito de Río",
        poblacion: "Sin estimación fiable",
        tendencia: "estable",
        tendenciaTexto: "Estable",
        descripcion: "Lontra longicaudis - Mustélido asociado a ríos, arroyos y humedales, afectado por la alteración de los cursos de agua y sus márgenes.",
        imagen: "assets/imagenes/uruguay/lobito_rio.jpg",
        tamano: "alta",
        area: "1 / 5 / 3 / 6"
    },

    {
        nombre: "Gato de Pajonal",
        poblacion: "Sin estimación fiable",
        tendencia: "decreciendo",
        tendenciaTexto: "Decreciendo",
        descripcion: "Leopardus munoai - Pequeño felino asociado a ambientes abiertos y pastizales, afectado por la transformación y fragmentación de su hábitat.",
        imagen: "assets/imagenes/uruguay/gato_pajonal.jpg",
        tamano: "ancha",
        area: "2 / 3 / 3 / 5"
    },

    {
        nombre: "Cardenal Amarillo",
        poblacion: "Sin estimación fiable",
        tendencia: "decreciendo",
        tendenciaTexto: "Decreciendo",
        descripcion: "Gubernatrix cristata - Ave nativa de los pastizales, gravemente afectada por la pérdida de hábitat y la captura para el tráfico ilegal.",
        imagen: "assets/imagenes/uruguay/cardenal_amarillo.jpg",
        tamano: "alta",
        area: "3 / 1 / 5 / 2",
        posicion: "center 30%"
    },

    {
        nombre: "Sapito de Darwin",
        poblacion: "Sin estimación fiable",
        tendencia: "decreciendo",
        tendenciaTexto: "Decreciendo",
        descripcion: "Melanophryniscus montevidensis - Anfibio costero, sensible a la pérdida de dunas y humedales.",
        imagen: "assets/imagenes/uruguay/sapito_darwin.jpeg",
        tamano: "mediana",
        area: "3 / 2 / 4 / 3"
    },

    {
        nombre: "Coendú",
        poblacion: "Sin estimación fiable",
        tendencia: "estable",
        tendenciaTexto: "Estable",
        descripcion: "Sphiggurus spinosus - Roedor arborícola nocturno de los montes nativos.",
        imagen: "assets/imagenes/uruguay/coendu.jpg",
        tamano: "mediana",
        area: "3 / 3 / 4 / 4",
        posicion: "center 20%"
    },

    {
        nombre: "Guazubirá",
        poblacion: "Sin estimación fiable",
        tendencia: "decreciendo",
        tendenciaTexto: "Decreciendo",
        descripcion: "Mazama gouazoubira — Afectado por la pérdida de cobertura vegetal.",
        imagen: "assets/imagenes/uruguay/guazubira.jpg",
        tamano: "mediana",
        area: "3 / 4 / 4 / 5",
        posicion: "center 25%"
    },

    {
        nombre: "Zorro Gris",
        poblacion: "Sin estimación fiable",
        tendencia: "estable",
        tendenciaTexto: "Estable",
        descripcion: "Lycalopex gymnocercus - Cánido nativo de pastizales, matorrales y áreas rurales.",
        imagen: "assets/imagenes/uruguay/zorro_gris.jpg",
        tamano: "mediana",
        area: "3 / 5 / 4 / 6",
        posicion: "center 30%"
    },

    {
        nombre: "Mano Pelada",
        poblacion: "Sin estimación fiable",
        tendencia: "estable",
        tendenciaTexto: "Estable",
        descripcion: "Procyon cancrivorus - Mamífero de ambientes húmedos y montes ribereños.",
        imagen: "assets/imagenes/uruguay/mano_pelada.png",
        tamano: "mediana",
        area: "4 / 2 / 5 / 3",
        posicion: "center 25%"
    },

    {
        nombre: "Carpincho",
        poblacion: "Sin estimación fiable",
        tendencia: "estable",
        tendenciaTexto: "Estable",
        descripcion: "Hydrochoerus hydrochaeris - Gran roedor de humedales y lagunas.",
        imagen: "assets/imagenes/uruguay/carpincho.jpg",
        tamano: "mediana",
        area: "4 / 3 / 5 / 4",
        posicion: "center 25%"
    },

    {
        nombre: "Tatú de Rabo Molle",
        poblacion: "Sin estimación fiable",
        tendencia: "decreciendo",
        tendenciaTexto: "Decreciendo",
        descripcion: "Cabassous tatouay - Armadillo ligado a la conservación de suelos.",
        imagen: "assets/imagenes/uruguay/tatu_rabo_molle.jpg",
        tamano: "mediana",
        area: "4 / 4 / 5 / 5",
        posicion: "center 30%"
    },

    {
        nombre: "Coatí",
        poblacion: "Sin estimación fiable",
        tendencia: "estable",
        tendenciaTexto: "Estable",
        descripcion: "Nasua nasua - Mamífero omnívoro de monte, asociado a árboles.",
        imagen: "assets/imagenes/uruguay/coati.jpg",
        tamano: "mediana",
        area: "4 / 5 / 5 / 6",
        posicion: "center 25%"
    }
];


const contenedorUruguay = document.getElementById('collage-uruguay');

if (contenedorUruguay) {
    contenedorUruguay.innerHTML = especiesUruguay.map(esp => `
        <div
            class="tarjeta-collage tarjeta-collage--${esp.tamano}"
            style="grid-area: ${esp.area};"
        >

            <div class="tarjeta-collage__img">
                <img
                    src="${esp.imagen}"
                    alt="${esp.nombre}"
                    style="object-position: ${esp.posicion || 'center'};"
                >
            </div>

            <div class="tarjeta-collage__contenido">

                <h4>${esp.nombre}</h4>

                <p>${esp.descripcion}</p>

                <div class="tarjeta-mini__meta">

                    <span class="tarjeta-mini__poblacion">
                        Población: ${esp.poblacion}
                    </span>

                    <span class="hero__tendencia-poblacion ${esp.tendencia}">
                        <span class="tendencia__texto">
                            (${esp.tendenciaTexto})
                        </span>
                    </span>

                </div>

            </div>
        </div>
    `).join('');
}


    // =================================================================== */
    // 11. ANIMACION DEL SATELITE EN LA SECCION DE INNOVACION AL SCROLL
    // =================================================================== */
    const sateliteVisual = document.getElementById('satelite-visual');
    const seccionInnovacion = document.getElementById('tecnologia');

    if (sateliteVisual && seccionInnovacion) {
        const mediaQueryReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        if (!mediaQueryReducedMotion.matches) {
            window.addEventListener('scroll', () => {
                const rect = seccionInnovacion.getBoundingClientRect();
                const ventanaAlto = window.innerHeight;

                if (rect.top <= ventanaAlto && rect.bottom >= 0) {
                    const progreso = (ventanaAlto - rect.top) / (ventanaAlto + rect.height);
                    const desplazamientoY = (progreso - 0.5) * 40;
                    const rotacion = (progreso - 0.5) * 6;

                    sateliteVisual.style.transform = `translateY(${desplazamientoY}px) rotate(${rotacion}deg)`;
                }
            }, { passive: true });
        }
    }

});