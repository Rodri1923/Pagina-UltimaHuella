document.addEventListener('DOMContentLoaded', () => {

    // =================================================================== */
    // 1. DATOS DE LAS ESPECIES (Hero y Carrusel)
    // =================================================================== */
    const especies = [
        {
            nombre: "Tigre de Sumatra",
            cientifico: "Panthera tigris sondaica",
            region: "Sumatra, Indonesia",
            poblacion: "Aprox. 400 - 600",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            estadoTexto: "En Peligro Crítico",
            nivelEstado: 5,
            descripcion: "La subespecie de tigre más pequeña, acorralada por la deforestación masiva y la caza furtiva implacable en los bosques tropicales.",
            fondo: "assets/backgrounds/fondo-tigre.jpeg",
            color: "#FF6A00" // Naranja característico
        },
        {
            nombre: "Ballena Azul",
            cientifico: "Balaenoptera musculus",
            region: "Océanos Globales",
            poblacion: "Aprox. 10,000 - 25,000",
            tendencia: "creciendo",
            tendenciaTexto: "Creciendo lentamente",
            estadoTexto: "En Peligro",
            nivelEstado: 3,
            descripcion: "El animal más grande que jamás ha vivido en la Tierra. Aunque la caza comercial cesó, enfrenta amenazas modernas como colisiones con barcos y ruido submarino.",
            fondo: "assets/backgrounds/fondo-ballena.jpeg",
            color: "#00A8FF" // Azul marino/celeste
        },
        {
            nombre: "Rinoceronte de Java",
            cientifico: "Rhinoceros sondaicus",
            region: "Ujung Kulon, Java",
            poblacion: "Aprox. 75 - 80",
            tendencia: "estable",
            tendenciaTexto: "Estable (crítico)",
            estadoTexto: "En Peligro Crítico",
            nivelEstado: 5,
            descripcion: "El mamífero grande más amenazado del planeta. Toda su población mundial sobrevive en un único parque nacional cercado por volcanes.",
            fondo: "assets/backgrounds/fondo-rinoceronte.jpeg",
            color: "#2ECC71" // Verde selva
        },
        {
            nombre: "Orangután de Borneo",
            cientifico: "Pongo pygmaeus",
            region: "Borneo, Sudeste Asiático",
            poblacion: "Aprox. 100,000",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            estadoTexto: "En Peligro Crítico",
            nivelEstado: 5,
            descripcion: "Primate de gran inteligencia cuya selva nativa es talada de forma sistemática para la agroindustria y la producción masiva de aceite de palma.",
            fondo: "assets/backgrounds/fondo-orangutan.jpeg",
            color: "#E67E22" // Naranja tierra/marrón
        },
        {
            nombre: "Águila Harpía",
            cientifico: "Harpia harpyja",
            region: "América Central y del Sur",
            poblacion: "Desconocida (Baja)",
            tendencia: "decreciendo",
            tendenciaTexto: "Decreciendo",
            estadoTexto: "Casi Amenazado",
            nivelEstado: 2,
            descripcion: "Una de las águilas más grandes y poderosas del mundo. Requiere vastas extensiones de selva virgen intacta para poder cazar y anidar.",
            fondo: "assets/backgrounds/fondo-aguila.jpeg",
            color: "#F1C40F" // Amarillo/dorado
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
    // 2. CONSTRUCCIÓN INICIAL DEL MENÚ DE ESPECIES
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
    // 3. ACTUALIZAR POSICIÓN DEL INDICADOR MÓVIL EN LA BARRA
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
    // 4. CAMBIAR DE ESPECIE (LÓGICA PRINCIPAL Y CAMBIO DE COLOR DINÁMICO)
    // =================================================================== */
    function cambiarEspecie(nuevoIndice) {
        indiceActual = nuevoIndice;
        const esp = especies[indiceActual];

        // Cambiar la variable de color en el documento (raíz)
        const root = document.documentElement;
        root.style.setProperty('--color-branding', esp.color);
        // Crear un color translúcido para los resplandores basado en el color actual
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
        });
    }

    // Función auxiliar para convertir colores HEX a RGBA (para los efectos de resplandor)
    function hexToRGBA(hex, alpha) {
        let c = hex.replace('#', '');
        if (c.length === 3) {
            c = c.split('').map(x => x + x).join('');
        }
        const num = parseInt(c, 16);
        return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
    }

    // =================================================================== */
    // 5. EVENTOS DE NAVEGACIÓN (Botones anterior y siguiente)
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
    // 6. OBSERVER PARA ANIMACIÓN DE LA SECCIÓN CRISIS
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
    // 7. OBSERVER PARA ACTUALIZAR EL MENÚ ACTIVO SEGÚN EL SCROLL
    // =================================================================== */
    const secciones = document.querySelectorAll('.seccion-observada, main, section');
    const enlacesMenu = document.querySelectorAll('.header__capsula-menu .navegacion__enlace');

    if (secciones.length > 0 && enlacesMenu.length > 0) {
        const observerMenu = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const idActual = entry.target.getAttribute('id');
                    
                    enlacesMenu.forEach(enlace => {
                        enlace.classList.remove('activo');
                        const href = enlace.getAttribute('href').replace('#', '');
                        if (href === idActual) {
                            enlace.classList.add('activo');
                        }
                    });
                }
            });
        }, { 
            threshold: 0.2,
            rootMargin: "0px 0px -40% 0px"
        });

        secciones.forEach(seccion => observerMenu.observe(seccion));
    }

});