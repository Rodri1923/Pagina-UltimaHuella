// =================================================================== */
// DICCIONARIO DE TRADUCCIONES (ES / EN / PT-BR)
// =================================================================== */
// Cada clave se corresponde con un atributo data-i18n en el index.html.
// Las claves anidadas se escriben en el html separadas por puntos,
// por ejemplo data-i18n="crisis.marina.titulo" busca traducciones.es.crisis.marina.titulo
const traducciones = {

    es: {
        general: {
            h1Oculto: "Última Huella — Biodiversidad amenazada y crisis de los ecosistemas"
        },
        nav: {
            inicio: "Inicio",
            crisis: "Crisis",
            uruguay: "Uruguay",
            tecnologia: "Tecnología",
            reflexion: "Reflexión"
        },
        hero: {
            tarjeta0: "Una máquina de cazar: puede cargar una presa de hasta el doble de su peso y subirla a un árbol.",
            tarjeta1: "El animal más grande que jamás existió: su corazón puede pesar tanto como un automóvil.",
            tarjeta2: "Alimentándose solo de pasto, puede superar las 2 toneladas y correr a más de 40 km/h.",
            tarjeta3: "Comparte cerca del 97 % de su ADN con nosotros y puede usar herramientas para conseguir alimento.",
            tarjeta4: "Con garras de hasta 10 cm, puede atrapar monos y perezosos entre las copas de la selva."
        },
        crisis: {
            subtitulo: "CRISIS GLOBAL Y EQUILIBRIO NATURAL",
            titulo: "Cuando los ecosistemas comienzan a cambiar",
            destacado: "El planeta se encuentra en un momento de transformación profunda donde la actividad humana está alterando los hábitats naturales a una velocidad sin precedentes. Hoy en día, miles de especies enfrentan desafíos críticos para su supervivencia debido a la presión constante sobre sus hogares.",
            intro: 'Para comprender la magnitud de esta transformación respaldada por evaluaciones globales como las de la plataforma <a href="https://www.ipbes.net/global-assessment" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">IPBES</a>, podemos observar de cerca a algunas de las especies más vulnerables del mundo:',
            marina: {
                titulo: "El latido oculto: Océanos bajo presión",
                p1: 'Los cambios actuales no ocurren solo en tierra firme; los océanos resienten profundamente las variaciones del entorno. El <a href="https://www.noaa.gov/education/resource-collections/ocean-coastal-topics/ocean-carbon" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">fitoplancton oceánico</a>, un conjunto de organismos microscópicos invisibles a simple vista, cumple un rol fundamental al generar más de la mitad del oxígeno que respiramos y regular el carbono global. Sin embargo, el aumento de la temperatura marina altera su distribución natural.',
                p2: 'De forma paralela, los <a href="https://coralreefwatch.noaa.gov/" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">arrecifes de coral</a> experimentan un desgaste generalizado debido al estrés térmico sostenido, afectando los refugios donde habita una cuarta parte de la vida marina y debilitando la protección natural de las costas.',
                leyenda: "Blanqueamiento de corales provocado por el aumento de la temperatura del océano, impulsado por las emisiones globales de gases de efecto invernadero."
            },
            dato1: "del área mundial de arrecifes de coral experimentó estrés térmico asociado al blanqueamiento entre 2023 y 2025.",
            dato2: 'del oxígeno producido en la Tierra proviene del océano, principalmente gracias a organismos fotosintéticos como el <span class="texto-branding">fitoplancton</span>.',
            dato3: "de especies podrían enfrentar la extinción, muchas de ellas durante las próximas décadas si no se intensifican las medidas de conservación.",
            impacto: {
                titulo: "La huella directa: Destrucción y furtivismo",
                texto: 'Más allá de los cambios climáticos a gran escala, los ecosistemas sufren la presión directa de actividades humanas desreguladas. La intervención sobre el terreno y la presencia de <span class="texto-branding">cazadores furtivos</span> en áreas protegidas fragmentan la biodiversidad y ponen en riesgo constante a la fauna nativa.'
            },
            foto1: {
                leyenda: "Fauna silvestre intentando sobrevivir a los incendios forestales, agravados en muchas regiones por la sequía y el cambio climático."
            },
            foto2: {
                aviso: "Contenido sensible / Caza furtiva",
                boton: "Mostrar imagen",
                leyenda: "Consecuencias de la caza furtiva impulsada por el tráfico ilegal de fauna y la demanda internacional de especies y sus derivados."
            },
            causas: {
                titulo: "Las mayores amenazas y el factor climático",
                p1: "La crisis de biodiversidad no responde a una única causa. La transformación de bosques, pastizales y humedales para la producción agropecuaria, la sobreexplotación de especies y recursos naturales, la contaminación, las especies invasoras y la expansión de las actividades humanas reducen y fragmentan los hábitats donde la vida silvestre puede sobrevivir.",
                p2: 'Sobre estas presiones se superpone el <span class="texto-branding">calentamiento global</span>, que actúa como un acelerador transversal. El aumento de las temperaturas, los cambios en las precipitaciones, el desplazamiento de las estaciones y una mayor frecuencia e intensidad de determinados fenómenos extremos alteran las condiciones ambientales de las que dependen los ecosistemas. Para muchas especies, el problema no es solo la pérdida de un territorio, sino que las condiciones de ese territorio dejan de ser adecuadas.',
                p3: "Cuando estas amenazas se combinan, sus efectos pueden multiplicarse. Un bosque fragmentado tiene menos capacidad para sostener poblaciones saludables; una especie sometida a caza o pérdida de hábitat dispone de menos margen para enfrentar cambios climáticos; y un ecosistema degradado pierde parte de su capacidad natural para recuperarse."
            },
            puente: "Esta transformación ambiental no conoce fronteras. ¿De qué manera repercute esta situación a nivel local en un territorio de campos, humedales y costas como Uruguay?"
        },
        uruguay: {
            subtitulo: "BIODIVERSIDAD AMENAZADA",
            titulo: "El latido oculto de los montes y pastizales uruguayos",
            p1: 'Detrás de la aparente calma de los paisajes rurales de Uruguay, <span class="texto-branding">la fauna nativa enfrenta una presión creciente</span> debido a la transformación del territorio, la pérdida de hábitat y la fragmentación de los ecosistemas. La conservación de estos ambientes forma parte de las políticas ambientales impulsadas por el <a href="https://www.gub.uy/ministerio-ambiente/" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">Ministerio de Ambiente</a>.',
            p2: 'El <strong>monte indígena, los humedales costeros y los pastizales naturales</strong> albergan una diversidad de especies adaptadas a las condiciones particulares del territorio uruguayo. Sin embargo, la transformación de estos ambientes puede reducir el espacio disponible para la fauna y aislar poblaciones que antes estaban conectadas.',
            p3: 'Frente a este escenario, distintas iniciativas buscan proteger los ecosistemas y promover una convivencia más sostenible entre las actividades humanas y la biodiversidad. Entre ellas se encuentra el trabajo de organizaciones como <a href="https://www.vidasilvestre.org.uy/" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">Vida Silvestre Uruguay</a>. Proteger estos ambientes no significa únicamente conservar especies individuales: también implica mantener los procesos ecológicos que sostienen la vida y el equilibrio de los ecosistemas.',
            subtitulo2: "CONTEXTO LOCAL",
            titulo2: "Nuestra fauna en riesgo",
            p4: "La transformación ambiental también ejerce una presión creciente sobre los ecosistemas nativos del territorio uruguayo, afectando pastizales, humedales, montes y las especies que dependen de ellos."
        },
        tecnologia: {
            subtitulo: "INNOVACIÓN",
            titulo: "Tecnología y Monitoreo",
            intro: "La conservación moderna amplifica nuestra mirada sobre el planeta, permitiendo observar lo imperceptible y anticipar la pérdida de los ecosistemas.",
            b1: {
                caption: "Monitoreo de biomasas y deforestación a escala global.",
                etapa: "01 / Territorio",
                titulo: "Observación desde el espacio",
                texto: "Los satélites y sensores remotos permiten vigilar cambios masivos en grandes extensiones de territorio, detectando la fragmentación de bosques, la pérdida de cobertura vegetal y las alteraciones en los biomas antes de que el daño sea irreversible."
            },
            b2: {
                etapa: "02 / Ecosistema",
                titulo: "Cámaras trampa",
                texto: "Ojos silenciosos en la profundidad de la selva. Permiten registrar la presencia, comportamiento y salud de especies esquivas las 24 horas del día sin alterar su rutina ni requerir la presencia humana constante.",
                caption: "Registro continuo en áreas silvestres protegidas."
            },
            b3: {
                caption: 'Clasificación automatizada de millones de registros visuales mediante plataformas como <a href="https://www.wildlifeinsights.org/" target="_blank" rel="noopener">Wildlife Insights</a> y <a href="https://research.google/blog/where-wild-things-roam-identifying-wildlife-with-speciesnet/" target="_blank" rel="noopener">SpeciesNet</a>.',
                etapa: "03 / Datos",
                titulo: "Inteligencia artificial aplicada",
                texto: "Ante millones de fotografías capturadas, los algoritmos de reconocimiento de patrones procesan y clasifican especies en segundos. Esto transforma volúmenes masivos de datos crudos en información útil para los planes de conservación."
            },
            b4: {
                etapa: "04 / Genética",
                titulo: "ADN ambiental (eDNA)",
                texto: 'Los organismos dejan rastros invisibles de su paso: fragmentos de piel, moco o excreta en el agua, el suelo o el aire. El análisis de ADN ambiental permite detectar la presencia de especies ultra-esquivas o acuáticas sin necesidad de observarlas ni capturarlas directamente, basándose en directrices de la <a href="https://iucn.org/resources/issues-brief/environmental-dna" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">UICN</a>.',
                caption: "Detección de biodiversidad a partir de muestras mínimas de entorno."
            },
            b5: {
                caption: "Telemetría satelital para comprender corredores biológicos.",
                etapa: "05 / Movimiento",
                titulo: "Seguimiento y telemetría",
                texto: "Los collares GPS y sensores de alta precisión permiten conocer las rutas migratorias y los patrones de desplazamiento de animales amenazados, ayudando a mitigar conflictos con zonas urbanas y diseñar corredores protegidos eficaces."
            },
            cierre1: "Cada especie deja una huella.",
            cierre2: "Nuestra tarea es aprender a encontrarla antes de que desaparezca."
        },
        willa: {
            subtitulo: "CASO DE ESTUDIO",
            titulo: "El rescate genético y el legado de Willa",
            bajada: "La historia del hurón de patas negras (<em>Mustela nigripes</em>) demuestra cómo la biotecnología moderna puede reescribir el margen de supervivencia de una especie al borde del colapso.",
            cita: '"Una célula preservada durante décadas volvió a formar parte del futuro de una especie."',
            linea0: "Muere <strong>Willa</strong>. Antes de su deceso, sus tejidos fueron preservados de forma criogénica y almacenados en el <em>Frozen Zoo</em>.",
            linea1: 'Nace <strong>Elizabeth Ann</strong>, el primer hurón de patas negras clonado a partir del material genético de Willa, impulsado por organizaciones como <a href="https://reviverestore.org/projects/black-footed-ferret/" target="_blank" rel="noopener">Revive & Restore</a> y el <a href="https://www.fws.gov/press-release/2024-04/innovative-cloning-advancements-black-footed-ferret-conservation" target="_blank" rel="noopener">U.S. Fish & Wildlife Service</a>.',
            linea2: "Nacen <strong>Antonia</strong> y <strong>Noreen</strong>, nuevas descendientes clonadas que amplían la base de diversidad genética viable.",
            linea3: "Antonia alcanza la madurez y se reproduce exitosamente, dando origen a nuevas crías en un entorno controlado.",
            linea4: 'Continúan naciendo nuevas camadas, confirmando que la recuperación genética ya forma parte activa de los programas de reproducción institucionalizados del <a href="https://www.nationalzoo.si.edu/news/new-kits-born-black-footed-ferret-cloning-research" target="_blank" rel="noopener">Smithsonian National Zoo</a>.',
            nota: "<strong>Nota técnica:</strong> La clonación no se plantea como una solución mágica ni como un reemplazo de la conservación de hábitats; su verdadero valor radica en recuperar diversidad genética que de otro modo se habría perdido irremediablemente fuera de la población moderna."
        },
        personas: {
            frase: '"PERO LA TECNOLOGÍA NO TRABAJA SOLA."',
            caption: "Trabajo de campo en áreas protegidas.",
            p1: "Una cámara trampa necesita a alguien que la instale en medio de la espesura; una muestra de eDNA requiere ser recolectada bajo estrictos protocolos; un algoritmo precisa validación empírica y los datos geográficos exigen criterio ecológico.",
            p2: "La tecnología amplifica nuestras capacidades de observación, pero jamás sustituye el conocimiento profundo del territorio, la sensibilidad científica ni el compromiso humano."
        },
        reflexion: {
            subtitulo: "REFLEXIÓN",
            titulo: "Todo deja una huella.",
            destacado: "Cada decisión que tomamos modifica algo. A veces de manera casi invisible. A veces a una escala que tarda años en hacerse evidente.",
            texto: "La forma en que consumimos, nos desplazamos, utilizamos los recursos y nos relacionamos con nuestro entorno no ocurre de manera aislada. Son millones de decisiones que, juntas, terminan definiendo el mundo que habitamos.",
            caminos: {
                titulo: "Dos caminos.",
                subt: "Ambos tienen consecuencias.",
                badgeElegir: "PODEMOS ELEGIR",
                badgeIgnorar: "PODEMOS SEGUIR IGNORANDO",
                elegir: [
                    "Reducir lo que consumimos innecesariamente.",
                    "Reutilizar antes de reemplazar.",
                    "Elegir productos duraderos.",
                    "Reducir y gestionar correctamente nuestros residuos.",
                    "Informarnos sobre el impacto de nuestras decisiones.",
                    "Respetar los espacios naturales y la fauna.",
                    "Apoyar iniciativas de conservación.",
                    "Compartir información confiable."
                ],
                ignorar: [
                    "Comprar y descartar sin pensar.",
                    "Tratar los recursos como infinitos.",
                    "Considerar que la basura desaparece al tirarla.",
                    "Ignorar el origen de lo que consumimos.",
                    "Ver la conservación como responsabilidad de otros.",
                    "Intervenir o molestar a la fauna silvestre.",
                    "Permanecer indiferentes ante el problema."
                ]
            },
            accion: {
                titulo: "No podemos hacerlo todo.",
                destacado: "Pero todos podemos hacer algo.",
                texto: "Una persona no puede resolver por sí sola la crisis de biodiversidad ni el cambio climático, pero cada elección cotidiana forma parte de un comportamiento colectivo que transforma la realidad."
            },
            grupos: {
                casa: { etapa: "EN CASA", items: ["Reducir desperdicios.", "Reutilizar.", "Consumir menos recursos.", "Gestionar correctamente los residuos."] },
                elegir: { etapa: "AL ELEGIR", items: ["Comprar menos y mejor.", "Preferir productos duraderos.", "Considerar el origen y el impacto de lo que compramos."] },
                entorno: { etapa: "EN NUESTRO ENTORNO", items: ["Respetar áreas naturales.", "No alimentar ni molestar animales silvestres.", "Participar en iniciativas locales.", "Compartir información confiable."] },
                sociedad: { etapa: "COMO SOCIEDAD", items: ["Apoyar proyectos de conservación.", "Valorar la investigación científica.", "Exigir políticas ambientales responsables.", "Educar y transmitir conocimiento."] }
            },
            fraseCentral: "“Una acción individual puede parecer insignificante. Millones de acciones dejan de serlo.”",
            contexto: {
                titulo: "Esto es solo una pequeña parte.",
                p1: "La desaparición de especies no ocurre de manera aislada.",
                p2: "La pérdida y fragmentación de hábitats, el cambio climático, la contaminación, la sobreexplotación de recursos, las especies invasoras y muchas otras presiones actúan simultáneamente sobre los ecosistemas. Esta página no puede contar toda esa historia. Lo que viste acá es apenas una pequeña ventana hacia un problema mucho más grande.",
                destacado: "Pero entender una parte también puede ser el comienzo de hacer algo."
            },
            escalas: ["ESPECIES", "HÁBITATS", "ECOSISTEMAS", "CLIMA", "SOCIEDAD", "NUESTRAS DECISIONES"],
            cierre: {
                perspectiva: "PERSPECTIVA",
                titulo: "Todavía estamos a tiempo.",
                p1: "No todas las especies pueden ser salvadas. No todos los ecosistemas pueden ser restaurados. Y no podemos deshacer todo el impacto que ya hemos causado.",
                destacado: "Pero todavía podemos decidir qué huella dejamos a partir de ahora.",
                puntos: ["Cada especie que protegemos.", "Cada hábitat que conservamos.", "Cada decisión más consciente.", "Cada persona que aprende y actúa.", "Todo suma."],
                pregunta: "¿Qué huella vas a dejar?"
            }
        },
        footer: {
            marca: "Última Huella",
            descripcion: "Un recorrido visual y documental por la biodiversidad amenazada, la crisis de los ecosistemas y el impacto de nuestras decisiones.",
            autor: "Desarrollado por <strong>Rodrigo</strong>",
            navegacion: "Navegación",
            proyectoTitulo: "Proyecto 2026",
            proyectoTexto: 'Sitio web desarrollado en el marco del curso <strong>"Yo Puedo Programar"</strong> (Edición 2026) de <strong>DESEM Junior Achievement</strong>, financiado e impulsado gracias al apoyo de <strong>Scotiabank</strong>.',
            copy: "&copy; 2026 Última Huella. Todos los derechos reservados. Datos de conservación basados en la UICN."
        }
    },

    en: {
        general: {
            h1Oculto: "Última Huella — Threatened biodiversity and the ecosystem crisis"
        },
        nav: {
            inicio: "Home",
            crisis: "Crisis",
            uruguay: "Uruguay",
            tecnologia: "Technology",
            reflexion: "Reflection"
        },
        hero: {
            tarjeta0: "A hunting machine: it can carry prey up to twice its own weight and haul it up a tree.",
            tarjeta1: "The largest animal that has ever existed: its heart alone can weigh as much as a car.",
            tarjeta2: "Feeding on grass alone, it can weigh over 2 tonnes and run faster than 40 km/h.",
            tarjeta3: "It shares about 97% of its DNA with us and can use tools to get food.",
            tarjeta4: "With talons up to 10 cm long, it can snatch monkeys and sloths from the treetops."
        },
        crisis: {
            subtitulo: "GLOBAL CRISIS AND NATURAL BALANCE",
            titulo: "When ecosystems begin to change",
            destacado: "The planet is going through a period of deep transformation, as human activity alters natural habitats at an unprecedented pace. Today, thousands of species face critical challenges to their survival due to the constant pressure on their homes.",
            intro: 'To understand the scale of this transformation — backed by global assessments such as those from the <a href="https://www.ipbes.net/global-assessment" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">IPBES</a> platform — we can take a closer look at some of the world\'s most vulnerable species:',
            marina: {
                titulo: "The hidden heartbeat: Oceans under pressure",
                p1: 'Current changes aren\'t happening only on land; oceans are deeply affected by shifts in the environment too. <a href="https://www.noaa.gov/education/resource-collections/ocean-coastal-topics/ocean-carbon" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">Ocean phytoplankton</a>, a group of microscopic organisms invisible to the naked eye, plays a key role in generating more than half of the oxygen we breathe and regulating global carbon. However, rising ocean temperatures are altering its natural distribution.',
                p2: 'At the same time, <a href="https://coralreefwatch.noaa.gov/" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">coral reefs</a> are experiencing widespread deterioration due to sustained heat stress, damaging the shelters that house a quarter of all marine life and weakening the natural protection of coastlines.',
                leyenda: "Coral bleaching caused by rising ocean temperatures, driven by global greenhouse gas emissions."
            },
            dato1: "of the world's coral reef area experienced heat stress linked to bleaching between 2023 and 2025.",
            dato2: 'of the oxygen produced on Earth comes from the ocean, mostly thanks to photosynthetic organisms like <span class="texto-branding">phytoplankton</span>.',
            dato3: "of species could face extinction, many of them within the coming decades if conservation efforts aren't stepped up.",
            impacto: {
                titulo: "The direct footprint: Destruction and poaching",
                texto: 'Beyond large-scale climate change, ecosystems also suffer the direct pressure of unregulated human activity. Land intervention and the presence of <span class="texto-branding">poachers</span> in protected areas fragment biodiversity and put native wildlife at constant risk.'
            },
            foto1: {
                leyenda: "Wildlife trying to survive forest fires, made worse in many regions by drought and climate change."
            },
            foto2: {
                aviso: "Sensitive content / Poaching",
                boton: "Show image",
                leyenda: "Consequences of poaching driven by illegal wildlife trafficking and international demand for species and their by-products."
            },
            causas: {
                titulo: "The biggest threats and the climate factor",
                p1: "The biodiversity crisis doesn't stem from a single cause. The conversion of forests, grasslands and wetlands for farming, the overexploitation of species and natural resources, pollution, invasive species and the expansion of human activity all shrink and fragment the habitats where wildlife can survive.",
                p2: 'On top of these pressures comes <span class="texto-branding">global warming</span>, which acts as a cross-cutting accelerator. Rising temperatures, shifting rainfall patterns, changing seasons and a higher frequency and intensity of certain extreme weather events alter the environmental conditions ecosystems depend on. For many species, the problem isn\'t just losing territory — it\'s that the conditions of that territory stop being suitable.',
                p3: "When these threats combine, their effects can multiply. A fragmented forest has less capacity to sustain healthy populations; a species under hunting pressure or habitat loss has less room to cope with climate change; and a degraded ecosystem loses part of its natural ability to recover."
            },
            puente: "This environmental transformation knows no borders. How does this situation play out locally, in a landscape of grasslands, wetlands and coastlines like Uruguay's?"
        },
        uruguay: {
            subtitulo: "THREATENED BIODIVERSITY",
            titulo: "The hidden heartbeat of Uruguay's woodlands and grasslands",
            p1: 'Behind the apparent calm of Uruguay\'s rural landscapes, <span class="texto-branding">native wildlife faces growing pressure</span> from land-use change, habitat loss and ecosystem fragmentation. Conserving these environments is part of the environmental policies driven by the <a href="https://www.gub.uy/ministerio-ambiente/" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">Ministry of Environment</a>.',
            p2: 'The <strong>native woodland, coastal wetlands and natural grasslands</strong> are home to a diversity of species adapted to the particular conditions of Uruguay\'s territory. However, the transformation of these environments can shrink the space available to wildlife and isolate populations that used to be connected.',
            p3: 'Faced with this scenario, several initiatives are working to protect ecosystems and promote a more sustainable coexistence between human activity and biodiversity. Among them is the work of organizations like <a href="https://www.vidasilvestre.org.uy/" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">Vida Silvestre Uruguay</a>. Protecting these environments isn\'t just about conserving individual species — it also means maintaining the ecological processes that sustain life and the balance of ecosystems.',
            subtitulo2: "LOCAL CONTEXT",
            titulo2: "Our wildlife at risk",
            p4: "Environmental change is also placing growing pressure on Uruguay's native ecosystems, affecting grasslands, wetlands, woodlands and the species that depend on them."
        },
        tecnologia: {
            subtitulo: "INNOVATION",
            titulo: "Technology and Monitoring",
            intro: "Modern conservation extends our view of the planet, letting us observe the imperceptible and anticipate ecosystem loss.",
            b1: {
                caption: "Monitoring biomass and deforestation on a global scale.",
                etapa: "01 / Territory",
                titulo: "Observation from space",
                texto: "Satellites and remote sensors make it possible to monitor large-scale changes across vast stretches of territory, detecting forest fragmentation, loss of vegetation cover and shifts in biomes before the damage becomes irreversible."
            },
            b2: {
                etapa: "02 / Ecosystem",
                titulo: "Camera traps",
                texto: "Silent eyes deep in the jungle. They record the presence, behavior and health of elusive species around the clock, without disturbing their routine or requiring a constant human presence.",
                caption: "Continuous monitoring in protected wilderness areas."
            },
            b3: {
                caption: 'Automated classification of millions of visual records using platforms such as <a href="https://www.wildlifeinsights.org/" target="_blank" rel="noopener">Wildlife Insights</a> and <a href="https://research.google/blog/where-wild-things-roam-identifying-wildlife-with-speciesnet/" target="_blank" rel="noopener">SpeciesNet</a>.',
                etapa: "03 / Data",
                titulo: "Applied artificial intelligence",
                texto: "Faced with millions of captured photographs, pattern-recognition algorithms process and classify species in seconds. This turns massive volumes of raw data into information conservation programs can actually use."
            },
            b4: {
                etapa: "04 / Genetics",
                titulo: "Environmental DNA (eDNA)",
                texto: 'Organisms leave invisible traces wherever they go: fragments of skin, mucus or waste in water, soil or air. Environmental DNA analysis can detect the presence of extremely elusive or aquatic species without ever having to observe or capture them directly, following guidelines from the <a href="https://iucn.org/resources/issues-brief/environmental-dna" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">IUCN</a>.',
                caption: "Detecting biodiversity from tiny environmental samples."
            },
            b5: {
                caption: "Satellite telemetry to understand biological corridors.",
                etapa: "05 / Movement",
                titulo: "Tracking and telemetry",
                texto: "GPS collars and high-precision sensors reveal the migratory routes and movement patterns of threatened animals, helping to ease conflicts with urban areas and design effective protected corridors."
            },
            cierre1: "Every species leaves a footprint.",
            cierre2: "Our job is to learn to find it before it disappears."
        },
        willa: {
            subtitulo: "CASE STUDY",
            titulo: "The genetic rescue and Willa's legacy",
            bajada: "The story of the black-footed ferret (<em>Mustela nigripes</em>) shows how modern biotechnology can rewrite the survival odds of a species on the brink of collapse.",
            cita: '"A cell preserved for decades became part of a species\' future once again."',
            linea0: "<strong>Willa</strong> dies. Before her death, her tissue was cryogenically preserved and stored in the <em>Frozen Zoo</em>.",
            linea1: '<strong>Elizabeth Ann</strong> is born, the first black-footed ferret cloned from Willa\'s genetic material, driven by organizations such as <a href="https://reviverestore.org/projects/black-footed-ferret/" target="_blank" rel="noopener">Revive & Restore</a> and the <a href="https://www.fws.gov/press-release/2024-04/innovative-cloning-advancements-black-footed-ferret-conservation" target="_blank" rel="noopener">U.S. Fish & Wildlife Service</a>.',
            linea2: "<strong>Antonia</strong> and <strong>Noreen</strong> are born, new cloned descendants that expand the viable genetic diversity base.",
            linea3: "Antonia reaches maturity and successfully reproduces, giving birth to new offspring in a controlled environment.",
            linea4: 'New litters keep being born, confirming that genetic recovery is now an active part of the institutionalized breeding programs at the <a href="https://www.nationalzoo.si.edu/news/new-kits-born-black-footed-ferret-cloning-research" target="_blank" rel="noopener">Smithsonian National Zoo</a>.',
            nota: '<strong>Technical note:</strong> Cloning isn\'t presented as a magic solution or a replacement for habitat conservation; its real value lies in recovering genetic diversity that would otherwise have been irretrievably lost to the modern population.'
        },
        personas: {
            frase: '"BUT TECHNOLOGY DOESN\'T WORK ALONE."',
            caption: "Fieldwork in protected areas.",
            p1: "A camera trap needs someone to install it deep in the undergrowth; an eDNA sample has to be collected under strict protocols; an algorithm needs empirical validation, and geographic data requires ecological judgment.",
            p2: "Technology amplifies our ability to observe, but it never replaces deep knowledge of the land, scientific judgment or human commitment."
        },
        reflexion: {
            subtitulo: "REFLECTION",
            titulo: "Everything leaves a footprint.",
            destacado: "Every decision we make changes something. Sometimes almost invisibly. Sometimes on a scale that takes years to become evident.",
            texto: "The way we consume, get around, use resources and relate to our surroundings doesn't happen in isolation. It's millions of decisions that, together, end up shaping the world we live in.",
            caminos: {
                titulo: "Two paths.",
                subt: "Both have consequences.",
                badgeElegir: "WE CAN CHOOSE TO",
                badgeIgnorar: "WE CAN KEEP IGNORING",
                elegir: [
                    "Cut back on what we consume unnecessarily.",
                    "Reuse before replacing.",
                    "Choose products that last.",
                    "Reduce and properly manage our waste.",
                    "Learn about the impact of our decisions.",
                    "Respect natural spaces and wildlife.",
                    "Support conservation initiatives.",
                    "Share reliable information."
                ],
                ignorar: [
                    "Buy and throw away without thinking.",
                    "Treat resources as if they were endless.",
                    "Assume trash disappears once we throw it out.",
                    "Ignore where what we consume comes from.",
                    "See conservation as someone else's responsibility.",
                    "Interfere with or disturb wildlife.",
                    "Stay indifferent to the problem."
                ]
            },
            accion: {
                titulo: "We can't do it all.",
                destacado: "But we can all do something.",
                texto: "No single person can solve the biodiversity crisis or climate change alone, but every everyday choice is part of a collective behavior that shapes reality."
            },
            grupos: {
                casa: { etapa: "AT HOME", items: ["Cut down on waste.", "Reuse.", "Use fewer resources.", "Manage waste properly."] },
                elegir: { etapa: "WHEN CHOOSING", items: ["Buy less, and buy better.", "Favor products built to last.", "Consider the origin and impact of what we buy."] },
                entorno: { etapa: "IN OUR SURROUNDINGS", items: ["Respect natural areas.", "Don't feed or disturb wild animals.", "Get involved in local initiatives.", "Share reliable information."] },
                sociedad: { etapa: "AS A SOCIETY", items: ["Support conservation projects.", "Value scientific research.", "Demand responsible environmental policies.", "Educate and pass on knowledge."] }
            },
            fraseCentral: '"A single action can seem insignificant. Millions of actions stop being so."',
            contexto: {
                titulo: "This is only a small part of it.",
                p1: "Species don't disappear in isolation.",
                p2: "Habitat loss and fragmentation, climate change, pollution, overexploitation of resources, invasive species and many other pressures act on ecosystems at the same time. This page can't tell that whole story. What you've seen here is just a small window into a much bigger problem.",
                destacado: "But understanding a part of it can also be the start of doing something about it."
            },
            escalas: ["SPECIES", "HABITATS", "ECOSYSTEMS", "CLIMATE", "SOCIETY", "OUR DECISIONS"],
            cierre: {
                perspectiva: "PERSPECTIVE",
                titulo: "There's still time.",
                p1: "Not every species can be saved. Not every ecosystem can be restored. And we can't undo all the impact we've already caused.",
                destacado: "But we can still decide what footprint we leave from now on.",
                puntos: ["Every species we protect.", "Every habitat we preserve.", "Every more mindful decision.", "Every person who learns and acts.", "It all adds up."],
                pregunta: "What footprint will you leave?"
            }
        },
        footer: {
            marca: "Última Huella",
            descripcion: "A visual, documentary-style journey through threatened biodiversity, the ecosystem crisis and the impact of our decisions.",
            autor: "Developed by <strong>Rodrigo</strong>",
            navegacion: "Navigation",
            proyectoTitulo: "2026 Project",
            proyectoTexto: 'Website developed as part of the <strong>"Yo Puedo Programar"</strong> course (2026 Edition) by <strong>DESEM Junior Achievement</strong>, funded and supported by <strong>Scotiabank</strong>.',
            copy: "&copy; 2026 Última Huella. All rights reserved. Conservation data based on the IUCN."
        }
    },

    pt: {
        general: {
            h1Oculto: "Última Huella — Biodiversidade ameaçada e a crise dos ecossistemas"
        },
        nav: {
            inicio: "Início",
            crisis: "Crise",
            uruguay: "Uruguai",
            tecnologia: "Tecnologia",
            reflexion: "Reflexão"
        },
        hero: {
            tarjeta0: "Uma máquina de caçar: consegue carregar uma presa até o dobro do seu peso e subi-la numa árvore.",
            tarjeta1: "O maior animal que já existiu: seu coração pode pesar tanto quanto um automóvel.",
            tarjeta2: "Alimentando-se só de capim, pode superar as 2 toneladas e correr a mais de 40 km/h.",
            tarjeta3: "Compartilha cerca de 97% do seu DNA conosco e consegue usar ferramentas para obter alimento.",
            tarjeta4: "Com garras de até 10 cm, consegue capturar macacos e preguiças entre as copas da selva."
        },
        crisis: {
            subtitulo: "CRISE GLOBAL E EQUILÍBRIO NATURAL",
            titulo: "Quando os ecossistemas começam a mudar",
            destacado: "O planeta atravessa um momento de transformação profunda, no qual a atividade humana está alterando os habitats naturais numa velocidade sem precedentes. Hoje, milhares de espécies enfrentam desafios críticos para sua sobrevivência devido à pressão constante sobre seus lares.",
            intro: 'Para entender a magnitude dessa transformação, respaldada por avaliações globais como as da plataforma <a href="https://www.ipbes.net/global-assessment" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">IPBES</a>, podemos observar de perto algumas das espécies mais vulneráveis do mundo:',
            marina: {
                titulo: "O batimento oculto: Oceanos sob pressão",
                p1: 'As mudanças atuais não ocorrem só em terra firme; os oceanos também sentem profundamente as variações do ambiente. O <a href="https://www.noaa.gov/education/resource-collections/ocean-coastal-topics/ocean-carbon" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">fitoplâncton oceânico</a>, um conjunto de organismos microscópicos invisíveis a olho nu, cumpre um papel fundamental ao gerar mais da metade do oxigênio que respiramos e regular o carbono global. No entanto, o aumento da temperatura marinha altera sua distribuição natural.',
                p2: 'Paralelamente, os <a href="https://coralreefwatch.noaa.gov/" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">recifes de coral</a> sofrem um desgaste generalizado devido ao estresse térmico sustentado, afetando os refúgios onde vive um quarto da vida marinha e enfraquecendo a proteção natural das costas.',
                leyenda: "Branqueamento de corais provocado pelo aumento da temperatura do oceano, impulsionado pelas emissões globais de gases de efeito estufa."
            },
            dato1: "da área mundial de recifes de coral sofreu estresse térmico associado ao branqueamento entre 2023 e 2025.",
            dato2: 'do oxigênio produzido na Terra vem do oceano, principalmente graças a organismos fotossintéticos como o <span class="texto-branding">fitoplâncton</span>.',
            dato3: "de espécies podem enfrentar a extinção, muitas delas nas próximas décadas, caso as medidas de conservação não sejam intensificadas.",
            impacto: {
                titulo: "A pegada direta: Destruição e caça furtiva",
                texto: 'Além das mudanças climáticas em grande escala, os ecossistemas sofrem a pressão direta de atividades humanas desreguladas. A intervenção sobre o território e a presença de <span class="texto-branding">caçadores furtivos</span> em áreas protegidas fragmentam a biodiversidade e colocam a fauna nativa em risco constante.'
            },
            foto1: {
                leyenda: "Fauna silvestre tentando sobreviver a incêndios florestais, agravados em muitas regiões pela seca e pelas mudanças climáticas."
            },
            foto2: {
                aviso: "Conteúdo sensível / Caça furtiva",
                boton: "Mostrar imagem",
                leyenda: "Consequências da caça furtiva impulsionada pelo tráfico ilegal de fauna e pela demanda internacional por espécies e seus derivados."
            },
            causas: {
                titulo: "As maiores ameaças e o fator climático",
                p1: "A crise da biodiversidade não tem uma única causa. A transformação de florestas, campos e áreas úmidas para a produção agropecuária, a superexploração de espécies e recursos naturais, a poluição, as espécies invasoras e a expansão das atividades humanas reduzem e fragmentam os habitats onde a vida selvagem pode sobreviver.",
                p2: 'Sobre essas pressões se soma o <span class="texto-branding">aquecimento global</span>, que age como um acelerador transversal. O aumento das temperaturas, as mudanças nas chuvas, o deslocamento das estações e uma maior frequência e intensidade de certos fenômenos extremos alteram as condições ambientais das quais os ecossistemas dependem. Para muitas espécies, o problema não é só a perda de um território, mas sim que as condições desse território deixam de ser adequadas.',
                p3: "Quando essas ameaças se combinam, seus efeitos podem se multiplicar. Uma floresta fragmentada tem menos capacidade de sustentar populações saudáveis; uma espécie sujeita à caça ou à perda de habitat tem menos margem para enfrentar mudanças climáticas; e um ecossistema degradado perde parte da sua capacidade natural de se recuperar."
            },
            puente: "Essa transformação ambiental não conhece fronteiras. De que forma essa situação repercute a nível local num território de campos, áreas úmidas e costas como o Uruguai?"
        },
        uruguay: {
            subtitulo: "BIODIVERSIDADE AMEAÇADA",
            titulo: "O batimento oculto das matas e campos uruguaios",
            p1: 'Por trás da aparente calma das paisagens rurais do Uruguai, <span class="texto-branding">a fauna nativa enfrenta uma pressão crescente</span> devido à transformação do território, à perda de habitat e à fragmentação dos ecossistemas. A conservação desses ambientes faz parte das políticas ambientais impulsionadas pelo <a href="https://www.gub.uy/ministerio-ambiente/" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">Ministério de Ambiente</a>.',
            p2: 'A <strong>mata nativa, as áreas úmidas costeiras e os campos naturais</strong> abrigam uma diversidade de espécies adaptadas às condições particulares do território uruguaio. No entanto, a transformação desses ambientes pode reduzir o espaço disponível para a fauna e isolar populações que antes estavam conectadas.',
            p3: 'Diante desse cenário, diferentes iniciativas buscam proteger os ecossistemas e promover uma convivência mais sustentável entre as atividades humanas e a biodiversidade. Entre elas está o trabalho de organizações como a <a href="https://www.vidasilvestre.org.uy/" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">Vida Silvestre Uruguay</a>. Proteger esses ambientes não significa apenas conservar espécies individuais: também implica manter os processos ecológicos que sustentam a vida e o equilíbrio dos ecossistemas.',
            subtitulo2: "CONTEXTO LOCAL",
            titulo2: "Nossa fauna em risco",
            p4: "A transformação ambiental também exerce uma pressão crescente sobre os ecossistemas nativos do território uruguaio, afetando campos, áreas úmidas, matas e as espécies que dependem deles."
        },
        tecnologia: {
            subtitulo: "INOVAÇÃO",
            titulo: "Tecnologia e Monitoramento",
            intro: "A conservação moderna amplia nosso olhar sobre o planeta, permitindo observar o imperceptível e antecipar a perda dos ecossistemas.",
            b1: {
                caption: "Monitoramento de biomassa e desmatamento em escala global.",
                etapa: "01 / Território",
                titulo: "Observação a partir do espaço",
                texto: "Satélites e sensores remotos permitem vigiar mudanças em massa em grandes extensões de território, detectando a fragmentação de florestas, a perda de cobertura vegetal e as alterações nos biomas antes que o dano seja irreversível."
            },
            b2: {
                etapa: "02 / Ecossistema",
                titulo: "Armadilhas fotográficas",
                texto: "Olhos silenciosos nas profundezas da selva. Permitem registrar a presença, o comportamento e a saúde de espécies esquivas 24 horas por dia, sem alterar sua rotina nem exigir presença humana constante.",
                caption: "Registro contínuo em áreas silvestres protegidas."
            },
            b3: {
                caption: 'Classificação automatizada de milhões de registros visuais por meio de plataformas como <a href="https://www.wildlifeinsights.org/" target="_blank" rel="noopener">Wildlife Insights</a> e <a href="https://research.google/blog/where-wild-things-roam-identifying-wildlife-with-speciesnet/" target="_blank" rel="noopener">SpeciesNet</a>.',
                etapa: "03 / Dados",
                titulo: "Inteligência artificial aplicada",
                texto: "Diante de milhões de fotografias capturadas, algoritmos de reconhecimento de padrões processam e classificam espécies em segundos. Isso transforma volumes massivos de dados brutos em informação útil para os planos de conservação."
            },
            b4: {
                etapa: "04 / Genética",
                titulo: "DNA ambiental (eDNA)",
                texto: 'Os organismos deixam rastros invisíveis de sua passagem: fragmentos de pele, muco ou excreta na água, no solo ou no ar. A análise de DNA ambiental permite detectar a presença de espécies ultra-esquivas ou aquáticas sem a necessidade de observá-las ou capturá-las diretamente, seguindo diretrizes da <a href="https://iucn.org/resources/issues-brief/environmental-dna" target="_blank" rel="noopener noreferrer" class="texto-branding" style="text-decoration: underline;">UICN</a>.',
                caption: "Detecção de biodiversidade a partir de amostras mínimas do ambiente."
            },
            b5: {
                caption: "Telemetria por satélite para compreender corredores biológicos.",
                etapa: "05 / Movimento",
                titulo: "Rastreamento e telemetria",
                texto: "Coleiras GPS e sensores de alta precisão permitem conhecer as rotas migratórias e os padrões de deslocamento de animais ameaçados, ajudando a reduzir conflitos com zonas urbanas e a projetar corredores protegidos eficazes."
            },
            cierre1: "Cada espécie deixa uma marca.",
            cierre2: "Nossa tarefa é aprender a encontrá-la antes que desapareça."
        },
        willa: {
            subtitulo: "ESTUDO DE CASO",
            titulo: "O resgate genético e o legado de Willa",
            bajada: "A história da doninha-de-pé-preto (<em>Mustela nigripes</em>) mostra como a biotecnologia moderna pode reescrever a margem de sobrevivência de uma espécie à beira do colapso.",
            cita: '"Uma célula preservada por décadas voltou a fazer parte do futuro de uma espécie."',
            linea0: "Morre <strong>Willa</strong>. Antes de sua morte, seus tecidos foram preservados de forma criogênica e armazenados no <em>Frozen Zoo</em>.",
            linea1: 'Nasce <strong>Elizabeth Ann</strong>, a primeira doninha-de-pé-preto clonada a partir do material genético de Willa, com o apoio de organizações como a <a href="https://reviverestore.org/projects/black-footed-ferret/" target="_blank" rel="noopener">Revive & Restore</a> e o <a href="https://www.fws.gov/press-release/2024-04/innovative-cloning-advancements-black-footed-ferret-conservation" target="_blank" rel="noopener">U.S. Fish & Wildlife Service</a>.',
            linea2: "Nascem <strong>Antonia</strong> e <strong>Noreen</strong>, novas descendentes clonadas que ampliam a base de diversidade genética viável.",
            linea3: "Antonia atinge a maturidade e se reproduz com sucesso, dando origem a novos filhotes em um ambiente controlado.",
            linea4: 'Novas ninhadas continuam nascendo, confirmando que a recuperação genética já faz parte ativa dos programas de reprodução institucionalizados do <a href="https://www.nationalzoo.si.edu/news/new-kits-born-black-footed-ferret-cloning-research" target="_blank" rel="noopener">Smithsonian National Zoo</a>.',
            nota: "<strong>Nota técnica:</strong> A clonagem não é apresentada como uma solução mágica nem como um substituto da conservação de habitats; seu verdadeiro valor está em recuperar diversidade genética que, de outra forma, teria se perdido irremediavelmente para a população atual."
        },
        personas: {
            frase: '"MAS A TECNOLOGIA NÃO TRABALHA SOZINHA."',
            caption: "Trabalho de campo em áreas protegidas.",
            p1: "Uma armadilha fotográfica precisa de alguém que a instale em meio à mata fechada; uma amostra de eDNA precisa ser coletada sob protocolos rigorosos; um algoritmo precisa de validação empírica e os dados geográficos exigem critério ecológico.",
            p2: "A tecnologia amplia nossa capacidade de observação, mas jamais substitui o conhecimento profundo do território, a sensibilidade científica nem o compromisso humano."
        },
        reflexion: {
            subtitulo: "REFLEXÃO",
            titulo: "Tudo deixa uma marca.",
            destacado: "Cada decisão que tomamos modifica algo. Às vezes de forma quase invisível. Às vezes numa escala que leva anos para se tornar evidente.",
            texto: "A forma como consumimos, nos deslocamos, usamos os recursos e nos relacionamos com o nosso entorno não acontece de forma isolada. São milhões de decisões que, juntas, acabam definindo o mundo em que vivemos.",
            caminos: {
                titulo: "Dois caminhos.",
                subt: "Os dois têm consequências.",
                badgeElegir: "PODEMOS ESCOLHER",
                badgeIgnorar: "PODEMOS CONTINUAR IGNORANDO",
                elegir: [
                    "Reduzir o que consumimos sem necessidade.",
                    "Reutilizar antes de substituir.",
                    "Escolher produtos duráveis.",
                    "Reduzir e gerenciar corretamente nossos resíduos.",
                    "Nos informar sobre o impacto das nossas decisões.",
                    "Respeitar os espaços naturais e a fauna.",
                    "Apoiar iniciativas de conservação.",
                    "Compartilhar informação confiável."
                ],
                ignorar: [
                    "Comprar e descartar sem pensar.",
                    "Tratar os recursos como se fossem infinitos.",
                    "Achar que o lixo desaparece quando o jogamos fora.",
                    "Ignorar a origem do que consumimos.",
                    "Ver a conservação como responsabilidade de outros.",
                    "Interferir ou incomodar a fauna silvestre.",
                    "Permanecer indiferentes diante do problema."
                ]
            },
            accion: {
                titulo: "Não podemos fazer tudo.",
                destacado: "Mas todos podemos fazer algo.",
                texto: "Uma pessoa sozinha não pode resolver a crise da biodiversidade nem as mudanças climáticas, mas cada escolha cotidiana faz parte de um comportamento coletivo que transforma a realidade."
            },
            grupos: {
                casa: { etapa: "EM CASA", items: ["Reduzir desperdícios.", "Reutilizar.", "Consumir menos recursos.", "Gerenciar corretamente os resíduos."] },
                elegir: { etapa: "AO ESCOLHER", items: ["Comprar menos e melhor.", "Preferir produtos duráveis.", "Considerar a origem e o impacto do que compramos."] },
                entorno: { etapa: "NO NOSSO ENTORNO", items: ["Respeitar áreas naturais.", "Não alimentar nem incomodar animais silvestres.", "Participar de iniciativas locais.", "Compartilhar informação confiável."] },
                sociedad: { etapa: "COMO SOCIEDADE", items: ["Apoiar projetos de conservação.", "Valorizar a pesquisa científica.", "Exigir políticas ambientais responsáveis.", "Educar e transmitir conhecimento."] }
            },
            fraseCentral: '"Uma ação individual pode parecer insignificante. Milhões de ações deixam de ser."',
            contexto: {
                titulo: "Isto é apenas uma pequena parte.",
                p1: "O desaparecimento de espécies não acontece de forma isolada.",
                p2: "A perda e fragmentação de habitats, as mudanças climáticas, a poluição, a superexploração de recursos, as espécies invasoras e muitas outras pressões atuam simultaneamente sobre os ecossistemas. Esta página não pode contar toda essa história. O que você viu aqui é apenas uma pequena janela para um problema muito maior.",
                destacado: "Mas entender uma parte também pode ser o começo de fazer algo."
            },
            escalas: ["ESPÉCIES", "HABITATS", "ECOSSISTEMAS", "CLIMA", "SOCIEDADE", "NOSSAS DECISÕES"],
            cierre: {
                perspectiva: "PERSPECTIVA",
                titulo: "Ainda estamos a tempo.",
                p1: "Nem todas as espécies podem ser salvas. Nem todos os ecossistemas podem ser restaurados. E não podemos desfazer todo o impacto que já causamos.",
                destacado: "Mas ainda podemos decidir que marca deixamos a partir de agora.",
                puntos: ["Cada espécie que protegemos.", "Cada habitat que conservamos.", "Cada decisão mais consciente.", "Cada pessoa que aprende e age.", "Tudo soma."],
                pregunta: "Que marca você vai deixar?"
            }
        },
        footer: {
            marca: "Última Huella",
            descripcion: "Um percurso visual e documental pela biodiversidade ameaçada, pela crise dos ecossistemas e pelo impacto das nossas decisões.",
            autor: "Desenvolvido por <strong>Rodrigo</strong>",
            navegacion: "Navegação",
            proyectoTitulo: "Projeto 2026",
            proyectoTexto: 'Site desenvolvido no âmbito do curso <strong>"Yo Puedo Programar"</strong> (Edição 2026) da <strong>DESEM Junior Achievement</strong>, financiado e apoiado pelo <strong>Scotiabank</strong>.',
            copy: "&copy; 2026 Última Huella. Todos os direitos reservados. Dados de conservação baseados na UICN."
        }
    }
};


document.addEventListener('DOMContentLoaded', () => {

    // =================================================================== */
    // 0. PREFERENCIAS GUARDADAS: TEMA E IDIOMA
    // =================================================================== */
    // El tema ya se aplica antes en un script chiquito dentro del <head> (para que no
    // haya flash del tema oscuro por defecto). Aca solo leemos el estado actual y
    // dejamos todo listo para que el boton de tema y el selector de idioma funcionen.
    let temaActual = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    let idiomaActual = 'es';
    try {
        const idiomaGuardado = localStorage.getItem('ultimahuella-idioma');
        if (idiomaGuardado && traducciones[idiomaGuardado]) {
            idiomaActual = idiomaGuardado;
        }
    } catch (e) {
        // si el navegador bloquea localStorage (modo privado, etc.) seguimos en español
    }

    function aplicarTema(tema) {
        temaActual = tema;
        if (tema === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        try { localStorage.setItem('ultimahuella-tema', tema); } catch (e) {}
    }

    function alternarTema() {
        aplicarTema(temaActual === 'light' ? 'dark' : 'light');
    }

    const botonTema = document.getElementById('boton-tema');
    if (botonTema) {
        botonTema.addEventListener('click', alternarTema);
    }

    // =================================================================== */
    // 0.1 TRADUCCION DE TEXTOS ESTATICOS (data-i18n en el html)
    // =================================================================== */
    // El diccionario "traducciones" viene de js/i18n.js, que se carga antes que este archivo
    function buscarTraduccion(clave) {
        const partes = clave.split('.');
        let actual = traducciones[idiomaActual];
        for (const parte of partes) {
            if (actual == null) return null;
            actual = actual[parte];
        }
        return actual;
    }

    function aplicarTraduccionesEstaticas() {
        document.querySelectorAll('[data-i18n]').forEach((elemento) => {
            const clave = elemento.getAttribute('data-i18n');
            const valor = buscarTraduccion(clave);
            if (typeof valor === 'string') {
                elemento.innerHTML = valor;
            }
        });
    }

    // Devuelve el texto en el idioma actual para un campo traducible tipo { es, en, pt }.
    // Si el campo no es un objeto (ej: el nombre científico, que es igual en todos lados) lo devuelve tal cual.
    function t(campo) {
        if (campo && typeof campo === 'object') {
            return campo[idiomaActual] || campo.es;
        }
        return campo;
    }

    const selectorIdioma = document.getElementById('selector-idioma');

    function cambiarIdioma(nuevoIdioma) {
        if (!traducciones[nuevoIdioma]) return;
        idiomaActual = nuevoIdioma;
        document.documentElement.lang = nuevoIdioma;
        try { localStorage.setItem('ultimahuella-idioma', nuevoIdioma); } catch (e) {}

        if (selectorIdioma) {
            selectorIdioma.querySelectorAll('.idioma__boton').forEach((boton) => {
                boton.classList.toggle('activo', boton.dataset.idioma === nuevoIdioma);
            });
        }

        aplicarTraduccionesEstaticas();
        cambiarEspecie(indiceActual);   // vuelve a pintar el texto del hero en el nuevo idioma
        renderizarCrisisSlider();
        renderizarCollageUruguay();
    }

    if (selectorIdioma) {
        selectorIdioma.querySelectorAll('.idioma__boton').forEach((boton) => {
            boton.addEventListener('click', () => cambiarIdioma(boton.dataset.idioma));
        });
    }


    // =================================================================== */
    // 1. DATOS DE LAS ESPECIES (Hero y Carrusel con color dinámico)
    // =================================================================== */
    const especies = [
        {
            nombre: { es: "Tigre de Sumatra", en: "Sumatran Tiger", pt: "Tigre-de-sumatra" },
            cientifico: "Panthera tigris sondaica",
            region: { es: "Sumatra, Indonesia", en: "Sumatra, Indonesia", pt: "Sumatra, Indonésia" },
            poblacion: { es: "Menos de 400 individuos maduros", en: "Fewer than 400 mature individuals", pt: "Menos de 400 indivíduos adultos" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
            estadoTexto: { es: "En Peligro Crítico", en: "Critically Endangered", pt: "Criticamente Ameaçado" },
            nivelEstado: 6,
            descripcion: {
                es: "Ágil, sigiloso y solitario, el tigre de Sumatra es un depredador perfectamente adaptado a la selva. La deforestación, la caza furtiva y la pérdida de presas reducen cada vez más su territorio.",
                en: "Agile, stealthy and solitary, the Sumatran tiger is a predator perfectly suited to the rainforest. Deforestation, poaching and the loss of prey are steadily shrinking its territory.",
                pt: "Ágil, discreto e solitário, o tigre-de-sumatra é um predador perfeitamente adaptado à selva. O desmatamento, a caça furtiva e a perda de presas reduzem cada vez mais o seu território."
            },
            fondo: "assets/backgrounds/fondo-tigre.jpeg",
            color: "#E85D04",
            enlaceRedList: "https://www.iucnredlist.org/species/15955/214862019"
        },
        {
            nombre: { es: "Ballena Azul", en: "Blue Whale", pt: "Baleia-azul" },
            cientifico: "Balaenoptera musculus",
            region: { es: "Océanos Globales", en: "Global Oceans", pt: "Oceanos globais" },
            poblacion: { es: "Aprox. 5,000 - 15,000", en: "Approx. 5,000–15,000", pt: "Aprox. 5.000 – 15.000" },
            tendencia: "creciendo",
            tendenciaTexto: { es: "Creciendo lentamente", en: "Slowly increasing", pt: "Crescendo lentamente" },
            estadoTexto: { es: "En Peligro", en: "Endangered", pt: "Em Perigo" },
            nivelEstado: 5,
            descripcion: {
                es: "Gigante de los océanos, la ballena azul se alimenta filtrando diminutos organismos del agua. Tras sobrevivir a la caza industrial, hoy enfrenta colisiones con barcos, contaminación acústica y cambios en la disponibilidad de alimento.",
                en: "A giant of the oceans, the blue whale feeds by filtering tiny organisms out of the water. Having survived industrial whaling, it now faces ship strikes, noise pollution and changes in food availability.",
                pt: "Gigante dos oceanos, a baleia-azul se alimenta filtrando organismos minúsculos da água. Depois de sobreviver à caça industrial, hoje enfrenta colisões com embarcações, poluição sonora e mudanças na disponibilidade de alimento."
            },
            fondo: "assets/backgrounds/fondo-ballena.jpeg",
            color: "#00A8FF",
            enlaceRedList: "https://www.iucnredlist.org/species/2477/156923585"
        },
        {
            nombre: { es: "Rinoceronte Blanco", en: "White Rhino", pt: "Rinoceronte-branco" },
            cientifico: "Rhinoceros sondaicus",
            region: { es: "Ujung Kulon, Java", en: "Ujung Kulon, Java", pt: "Ujung Kulon, Java" },
            poblacion: { es: "10,080", en: "10,080", pt: "10.080" },
            tendencia: "estable",
            tendenciaTexto: { es: "Estable (crítico)", en: "Stable (critical)", pt: "Estável (crítico)" },
            estadoTexto: { es: "En Peligro Crítico", en: "Critically Endangered", pt: "Criticamente Ameaçado" },
            nivelEstado: 5,
            descripcion: {
                es: "El mamífero grande más amenazado del planeta. Toda su población mundial sobrevive en un único parque nacional cercado por volcanes.",
                en: "The most threatened large mammal on the planet. Its entire world population survives in a single national park ringed by volcanoes.",
                pt: "O maior mamífero mais ameaçado do planeta. Toda a sua população mundial sobrevive em um único parque nacional cercado por vulcões."
            },
            fondo: "assets/backgrounds/fondo-rinoceronte.jpeg",
            color: "#fad179",
            enlaceRedList: "https://www.iucnredlist.org/species/4185/45813880"
        },
        {
            nombre: { es: "Orangután de Borneo", en: "Bornean Orangutan", pt: "Orangotango-de-bornéu" },
            cientifico: "Pongo pygmaeus",
            region: { es: "Borneo, Sudeste Asiático", en: "Borneo, Southeast Asia", pt: "Bornéu, Sudeste Asiático" },
            poblacion: { es: "Aprox. 104.700", en: "Approx. 104,700", pt: "Aprox. 104.700" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
            estadoTexto: { es: "En Peligro Crítico", en: "Critically Endangered", pt: "Criticamente Ameaçado" },
            nivelEstado: 6,
            descripcion: {
                es: "Inteligente, solitario y perfectamente adaptado a la vida en los árboles, el orangután de Borneo depende de bosques que desaparecen a gran velocidad. La tala, la agricultura y la caza reducen su hábitat y fragmentan sus poblaciones.",
                en: "Intelligent, solitary and perfectly adapted to life in the trees, the Bornean orangutan depends on forests that are disappearing at an alarming rate. Logging, agriculture and hunting shrink its habitat and fragment its populations.",
                pt: "Inteligente, solitário e perfeitamente adaptado à vida nas árvores, o orangotango-de-bornéu depende de florestas que desaparecem em alta velocidade. O desmatamento, a agricultura e a caça reduzem seu habitat e fragmentam suas populações."
            },
            fondo: "assets/backgrounds/fondo-orangutan.jpeg",
            color: "#2ECC71",
            enlaceRedList: "https://www.iucnredlist.org/species/17975/123809220"
        },
        {
            nombre: { es: "Águila Harpía", en: "Harpy Eagle", pt: "Harpia" },
            cientifico: "Harpia harpyja",
            region: { es: "América Central y del Sur", en: "Central and South America", pt: "América Central e do Sul" },
            poblacion: { es: "Aprox. 100,000-250,000", en: "Approx. 100,000–250,000", pt: "Aprox. 100.000 – 250.000" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
            estadoTexto: { es: "Casi Amenazado", en: "Near Threatened", pt: "Quase Ameaçada" },
            nivelEstado: 2,
            descripcion: {
                es: "Depredador dominante de las selvas tropicales, el águila harpía necesita grandes extensiones de bosque para cazar y reproducirse. La deforestación y la fragmentación del hábitat reducen sus territorios y pueden impedir que sus crías sobrevivan.",
                en: "The dominant predator of tropical rainforests, the harpy eagle needs vast stretches of forest to hunt and breed. Deforestation and habitat fragmentation shrink its territory and can keep its chicks from surviving.",
                pt: "Predador dominante das florestas tropicais, a harpia precisa de grandes extensões de mata para caçar e se reproduzir. O desmatamento e a fragmentação do habitat reduzem seus territórios e podem impedir que seus filhotes sobrevivam."
            },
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
            span.textContent = t(esp.nombre).split(' ')[0];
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

        // el menu de especies se vuelve a armar porque los nombres cambian de idioma
        inicializarMenu();

        if (heroFondo) {
            heroFondo.style.backgroundImage = `url('${esp.fondo}')`;
        }

        if (pistaTexto) {
            pistaTexto.innerHTML = `
                <div class="hero__contenido-texto">
                    <span class="hero__nombre-cientifico">${esp.cientifico}</span>
                    <h1>${t(esp.nombre)}</h1>
                    <p class="hero__descripcion">${t(esp.descripcion)}</p>

                    <div class="hero__datos">
                        <div class="hero__dato">
                            <span class="hero__dato-etiqueta">REGION</span>
                            <span class="hero__dato-valor">${t(esp.region)}</span>
                        </div>
                        <div class="hero__dato">
                            <span class="hero__dato-etiqueta">POBLACION</span>
                            <span class="hero__dato-valor">${t(esp.poblacion)}</span>
                            <span class="hero__tendencia-poblacion ${esp.tendencia}">
                                <span class="tendencia__icono">&rarr;</span> <span class="tendencia__texto">${t(esp.tendenciaTexto)}</span>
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
                            <span class="hero__estado-categoria">${t(esp.estadoTexto)}</span>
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
            nombre: { es: "Elefante de Sumatra", en: "Sumatran Elephant", pt: "Elefante-de-sumatra" },
            poblacion: { es: "≈ 2,400 - 2,800", en: "≈ 2,400–2,800", pt: "≈ 2.400 – 2.800" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
            descripcion: {
                es: "Aislado en pequeños fragmentos de bosque, pierde sus rutas de desplazamiento por la expansión de plantaciones industriales.",
                en: "Isolated in small forest fragments, it's losing its migratory routes to the expansion of industrial plantations.",
                pt: "Isolado em pequenos fragmentos de floresta, perde suas rotas de deslocamento com a expansão das plantações industriais."
            },
            imagen: "assets/imagenes/crisis/elefante_sumatra.jpg"
        },
        {
            nombre: { es: "Vaquita Marina", en: "Vaquita", pt: "Vaquita" },
            poblacion: { es: "≤ 10", en: "≤ 10", pt: "≤ 10" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
            descripcion: {
                es: "El cetáceo más amenazado del mundo agoniza atrapado en redes de pesca ilegal destinadas a la captura de <a href=\"https://es.wikipedia.org/wiki/Totoaba_macdonaldi\" target=\"_blank\" style=\"text-decoration: underline; color: inherit;\">totoaba</a>.",
                en: "The world's most endangered cetacean is dying out, trapped in illegal fishing nets set to catch <a href=\"https://es.wikipedia.org/wiki/Totoaba_macdonaldi\" target=\"_blank\" style=\"text-decoration: underline; color: inherit;\">totoaba</a>.",
                pt: "O cetáceo mais ameaçado do mundo agoniza preso em redes de pesca ilegal destinadas à captura da <a href=\"https://es.wikipedia.org/wiki/Totoaba_macdonaldi\" target=\"_blank\" style=\"text-decoration: underline; color: inherit;\">totoaba</a>."
            },
            imagen: "assets/imagenes/crisis/vaquita_marina.jpg"
        },
        {
            nombre: { es: "Gorila de Montaña", en: "Mountain Gorilla", pt: "Gorila-da-montanha" },
            poblacion: { es: "> 1.000", en: "> 1,000", pt: "> 1.000" },
            tendencia: "creciendo",
            tendenciaTexto: { es: "Creciendo", en: "Increasing", pt: "Crescendo" },
            descripcion: {
                es: "Una historia de recuperación: su población crece gracias a la conservación, aunque sigue amenazado por conflictos y enfermedades.",
                en: "A recovery story: its population is growing thanks to conservation efforts, though it remains threatened by conflict and disease.",
                pt: "Uma história de recuperação: sua população cresce graças à conservação, embora ainda seja ameaçada por conflitos e doenças."
            },
            imagen: "assets/imagenes/crisis/gorila.jpg", claseImg: "posicion-gorila"
        },
        {
            nombre: { es: "Tortuga Baula", en: "Leatherback Turtle", pt: "Tartaruga-de-couro" },
            poblacion: { es: "≈ 20.000 – 30.000", en: "≈ 20,000–30,000", pt: "≈ 20.000 – 30.000" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "En declive", en: "Declining", pt: "Em declínio" },
            descripcion: {
                es: "La mayor de las tortugas marinas enfrenta la pérdida de playas de anidación, la pesca incidental y la contaminación por plásticos.",
                en: "The largest of all sea turtles faces the loss of nesting beaches, bycatch and plastic pollution.",
                pt: "A maior das tartarugas marinhas enfrenta a perda de praias de desova, a pesca incidental e a poluição por plástico."
            },
            imagen: "assets/imagenes/crisis/tortuga_baula.jpg"
        },
        {
            nombre: { es: "Rinoceronte Negro", en: "Black Rhino", pt: "Rinoceronte-negro" },
            poblacion: { es: "≈ 6.800", en: "≈ 6,800", pt: "≈ 6.800" },
            tendencia: "creciendo",
            tendenciaTexto: { es: "Creciendo", en: "Increasing", pt: "Crescendo" },
            descripcion: {
                es: "Su población vuelve a crecer, pero la caza furtiva y el comercio ilegal de sus cuernos todavía amenazan su recuperación.",
                en: "Its population is growing again, but poaching and the illegal trade in its horn still threaten its recovery.",
                pt: "Sua população volta a crescer, mas a caça furtiva e o comércio ilegal de seus chifres ainda ameaçam sua recuperação."
            },
            imagen: "assets/imagenes/crisis/rino_negro.jpg"
        },
        {
            nombre: { es: "Leopardo de las Nieves", en: "Snow Leopard", pt: "Leopardo-das-neves" },
            poblacion: { es: "≈ 7.400 – 8.000", en: "≈ 7,400–8,000", pt: "≈ 7.400 – 8.000" },
            tendencia: "estable",
            tendenciaTexto: { es: "Estable", en: "Stable", pt: "Estável" },
            descripcion: {
                es: "Dueño de enormes territorios montañosos, pierde hábitat y presas mientras el cambio climático transforma su ecosistema.",
                en: "Ranging across vast mountain territories, it's losing habitat and prey as climate change transforms its ecosystem.",
                pt: "Dono de enormes territórios montanhosos, perde habitat e presas enquanto as mudanças climáticas transformam seu ecossistema."
            },
            imagen: "assets/imagenes/crisis/leopardo_nieves.jpg"
        },
        {
            nombre: { es: "Pangolín de Sunda", en: "Sunda Pangolin", pt: "Pangolim-de-sunda" },
            poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
            descripcion: {
                es: "Uno de los mamíferos más traficados del mundo, perseguido por el comercio ilegal de sus escamas y su carne.",
                en: "One of the most trafficked mammals in the world, hunted for the illegal trade in its scales and meat.",
                pt: "Um dos mamíferos mais traficados do mundo, perseguido pelo comércio ilegal de suas escamas e de sua carne."
            },
            imagen: "assets/imagenes/crisis/pangolin.jpg"
        },
        {
            nombre: { es: "Axolote Mexicano", en: "Mexican Axolotl", pt: "Axolote-mexicano" },
            poblacion: { es: "< 1.000", en: "< 1,000", pt: "< 1.000" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
            descripcion: {
                es: "Confinado a los canales de Xochimilco, sobrevive entre aguas contaminadas y un hábitat cada vez más reducido.",
                en: "Confined to the canals of Xochimilco, it survives amid polluted waters and a shrinking habitat.",
                pt: "Confinado aos canais de Xochimilco, sobrevive entre águas poluídas e um habitat cada vez mais reduzido."
            },
            imagen: "assets/imagenes/crisis/axolote.jpg", claseImg: "posicion-axolote"
        },
        {
            nombre: { es: "Oso Polar", en: "Polar Bear", pt: "Urso-polar" },
            poblacion: { es: "≈ 22.000 – 31.000", en: "≈ 22,000–31,000", pt: "≈ 22.000 – 31.000" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
            descripcion: {
                es: "Depende del hielo marino para cazar; su desaparición obliga a recorrer distancias cada vez mayores en busca de alimento.",
                en: "It depends on sea ice to hunt; as the ice disappears, it's forced to travel ever-longer distances in search of food.",
                pt: "Depende do gelo marinho para caçar; seu desaparecimento obriga o urso a percorrer distâncias cada vez maiores em busca de alimento."
            },
            imagen: "assets/imagenes/crisis/oso_polar.jpg",
            claseImg: "posicion-oso"
        },
        {
            nombre: { es: "Panda Rojo", en: "Red Panda", pt: "Panda-vermelho" },
            poblacion: { es: "< 10.000", en: "< 10,000", pt: "< 10.000" },
            tendencia: "decreciendo",
            tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
            descripcion: {
                es: "Aislado en bosques montañosos del Himalaya, pierde su hábitat por la deforestación y la fragmentación del bosque.",
                en: "Isolated in the mountain forests of the Himalayas, it's losing its habitat to deforestation and forest fragmentation.",
                pt: "Isolado nas florestas montanhosas do Himalaia, perde seu habitat devido ao desmatamento e à fragmentação florestal."
            },
            imagen: "assets/imagenes/crisis/panda_rojo.jpg"
        }
    ];

    const trackCrisis = document.getElementById('crisis-track');
    const btnPrevCrisis = document.getElementById('crisis-prev');
    const btnNextCrisis = document.getElementById('crisis-next');
    let desplazamientoActualCrisis = 0;

    function renderizarCrisisSlider() {
        if (!trackCrisis) return;

        trackCrisis.innerHTML = especiesCrisis.map(esp => `
            <div class="especie-tarjeta-mini">
                <div class="especie-tarjeta-mini__img">
                    <img src="${esp.imagen}" alt="${t(esp.nombre)}" class="${esp.claseImg || ''}">
                </div>
                <div class="especie-tarjeta-mini__contenido">
                    <h4>${t(esp.nombre)}</h4>
                    <p>${t(esp.descripcion)}</p>
                    <div class="tarjeta-mini__meta">
                        <span class="tarjeta-mini__poblacion">Población: ${t(esp.poblacion)}</span>
                        <span class="hero__tendencia-poblacion ${esp.tendencia}">
                            <span class="tendencia__texto">(${t(esp.tendenciaTexto)})</span>
                        </span>
                    </div>
                </div>
            </div>
        `).join('');

        // al re-renderizar (por ejemplo al cambiar de idioma) volvemos el slider al principio
        desplazamientoActualCrisis = 0;
        trackCrisis.style.transform = 'translateX(0px)';
    }

    renderizarCrisisSlider();

    const calcularDesplazamientoCrisis = () => {
        const tarjetaEl = trackCrisis.querySelector('.especie-tarjeta-mini');
        if (!tarjetaEl) return 0;
        return tarjetaEl.offsetWidth + 20;
    };

    if (trackCrisis && btnNextCrisis && btnPrevCrisis) {
        btnNextCrisis.addEventListener('click', () => {
            const anchoPaso = calcularDesplazamientoCrisis();
            const maxDesplazamiento = trackCrisis.scrollWidth - trackCrisis.parentElement.offsetWidth;
            desplazamientoActualCrisis += anchoPaso * 2;
            if (desplazamientoActualCrisis > maxDesplazamiento) {
                desplazamientoActualCrisis = maxDesplazamiento;
            }
            trackCrisis.style.transform = `translateX(-${desplazamientoActualCrisis}px)`;
        });

        btnPrevCrisis.addEventListener('click', () => {
            const anchoPaso = calcularDesplazamientoCrisis();
            desplazamientoActualCrisis -= anchoPaso * 2;
            if (desplazamientoActualCrisis < 0) {
                desplazamientoActualCrisis = 0;
            }
            trackCrisis.style.transform = `translateX(-${desplazamientoActualCrisis}px)`;
        });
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
        nombre: { es: "Margay", en: "Margay", pt: "Gato-maracajá" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "decreciendo",
        tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
        descripcion: {
            es: "Leopardus wiedii - Pequeño felino arborícola afectado por la pérdida y fragmentación de los montes nativos.",
            en: "Leopardus wiedii - Small tree-dwelling wildcat affected by the loss and fragmentation of native woodlands.",
            pt: "Leopardus wiedii - Pequeno felino arborícola afetado pela perda e fragmentação das matas nativas."
        },
        imagen: "assets/imagenes/uruguay/margay.jpg",
        tamano: "grande",
        area: "1 / 1 / 3 / 3",
        posicion: "center 17%"
    },

    {
        nombre: { es: "Venado de Campo", en: "Pampas Deer", pt: "Veado-campeiro" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "creciendo",
        tendenciaTexto: { es: "Creciendo", en: "Increasing", pt: "Crescendo" },
        descripcion: {
            es: "Ozotoceros bezoarticus - Especie característica de los pastizales naturales uruguayos, protegida en poblaciones y áreas cada vez más reducidas.",
            en: "Ozotoceros bezoarticus - A species characteristic of Uruguay's natural grasslands, now protected in ever-shrinking populations and areas.",
            pt: "Ozotoceros bezoarticus - Espécie característica dos campos naturais uruguaios, protegida em populações e áreas cada vez mais reduzidas."
        },
        imagen: "assets/imagenes/uruguay/venado_campo.jpg",
        tamano: "ancha",
        area: "1 / 3 / 2 / 5",
        posicion: "center 20%"
    },

    {
        nombre: { es: "Lobito de Río", en: "Neotropical Otter", pt: "Lontra-neotropical" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "estable",
        tendenciaTexto: { es: "Estable", en: "Stable", pt: "Estável" },
        descripcion: {
            es: "Lontra longicaudis - Mustélido asociado a ríos, arroyos y humedales, afectado por la alteración de los cursos de agua y sus márgenes.",
            en: "Lontra longicaudis - A mustelid found in rivers, streams and wetlands, affected by the alteration of waterways and their banks.",
            pt: "Lontra longicaudis - Mustelídeo associado a rios, arroios e áreas úmidas, afetado pela alteração dos cursos d'água e suas margens."
        },
        imagen: "assets/imagenes/uruguay/lobito_rio.jpg",
        tamano: "alta",
        area: "1 / 5 / 3 / 6"
    },

    {
        nombre: { es: "Gato de Pajonal", en: "Pampas Cat", pt: "Gato-do-pampa" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "decreciendo",
        tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
        descripcion: {
            es: "Leopardus munoai - Pequeño felino asociado a ambientes abiertos y pastizales, afectado por la transformación y fragmentación de su hábitat.",
            en: "Leopardus munoai - Small wildcat found in open grasslands, affected by the transformation and fragmentation of its habitat.",
            pt: "Leopardus munoai - Pequeno felino associado a ambientes abertos e campos, afetado pela transformação e fragmentação de seu habitat."
        },
        imagen: "assets/imagenes/uruguay/gato_pajonal.jpg",
        tamano: "ancha",
        area: "2 / 3 / 3 / 5"
    },

    {
        nombre: { es: "Cardenal Amarillo", en: "Yellow Cardinal", pt: "Cardeal-amarelo" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "decreciendo",
        tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
        descripcion: {
            es: "Gubernatrix cristata - Ave nativa de los pastizales, gravemente afectada por la pérdida de hábitat y la captura para el tráfico ilegal.",
            en: "Gubernatrix cristata - A grassland-native bird, severely affected by habitat loss and capture for illegal trafficking.",
            pt: "Gubernatrix cristata - Ave nativa dos campos, gravemente afetada pela perda de habitat e pela captura para o tráfico ilegal."
        },
        imagen: "assets/imagenes/uruguay/cardenal_amarillo.jpg",
        tamano: "alta",
        area: "3 / 1 / 5 / 2",
        posicion: "center 30%"
    },

    {
        nombre: { es: "Sapito de Darwin", en: "Darwin's Toadlet", pt: "Sapinho-de-darwin" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "decreciendo",
        tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
        descripcion: {
            es: "Melanophryniscus montevidensis - Anfibio costero, sensible a la pérdida de dunas y humedales.",
            en: "Melanophryniscus montevidensis - A coastal amphibian, sensitive to the loss of dunes and wetlands.",
            pt: "Melanophryniscus montevidensis - Anfíbio costeiro, sensível à perda de dunas e áreas úmidas."
        },
        imagen: "assets/imagenes/uruguay/sapito_darwin.jpeg",
        tamano: "mediana",
        area: "3 / 2 / 4 / 3"
    },

    {
        nombre: { es: "Coendú", en: "Paraguayan Hairy Dwarf Porcupine", pt: "Coendu" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "estable",
        tendenciaTexto: { es: "Estable", en: "Stable", pt: "Estável" },
        descripcion: {
            es: "Sphiggurus spinosus - Roedor arborícola nocturno de los montes nativos.",
            en: "Sphiggurus spinosus - A nocturnal, tree-dwelling rodent of the native woodlands.",
            pt: "Sphiggurus spinosus - Roedor arborícola noturno das matas nativas."
        },
        imagen: "assets/imagenes/uruguay/coendu.jpg",
        tamano: "mediana",
        area: "3 / 3 / 4 / 4",
        posicion: "center 20%"
    },

    {
        nombre: { es: "Guazubirá", en: "Gray Brocket Deer", pt: "Veado-catingueiro" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "decreciendo",
        tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
        descripcion: {
            es: "Mazama gouazoubira — Afectado por la pérdida de cobertura vegetal.",
            en: "Mazama gouazoubira — Affected by the loss of vegetation cover.",
            pt: "Mazama gouazoubira — Afetado pela perda de cobertura vegetal."
        },
        imagen: "assets/imagenes/uruguay/guazubira.jpg",
        tamano: "mediana",
        area: "3 / 4 / 4 / 5",
        posicion: "center 25%"
    },

    {
        nombre: { es: "Zorro Gris", en: "Pampas Fox", pt: "Graxaim-do-campo" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "estable",
        tendenciaTexto: { es: "Estable", en: "Stable", pt: "Estável" },
        descripcion: {
            es: "Lycalopex gymnocercus - Cánido nativo de pastizales, matorrales y áreas rurales.",
            en: "Lycalopex gymnocercus - A native canid of grasslands, scrublands and rural areas.",
            pt: "Lycalopex gymnocercus - Canídeo nativo de campos, matagais e áreas rurais."
        },
        imagen: "assets/imagenes/uruguay/zorro_gris.jpg",
        tamano: "mediana",
        area: "3 / 5 / 4 / 6",
        posicion: "center 30%"
    },

    {
        nombre: { es: "Mano Pelada", en: "Crab-eating Raccoon", pt: "Mão-pelada" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "estable",
        tendenciaTexto: { es: "Estable", en: "Stable", pt: "Estável" },
        descripcion: {
            es: "Procyon cancrivorus - Mamífero de ambientes húmedos y montes ribereños.",
            en: "Procyon cancrivorus - A mammal of wetlands and riverside woodlands.",
            pt: "Procyon cancrivorus - Mamífero de ambientes úmidos e matas ciliares."
        },
        imagen: "assets/imagenes/uruguay/mano_pelada.png",
        tamano: "mediana",
        area: "4 / 2 / 5 / 3",
        posicion: "center 25%"
    },

    {
        nombre: { es: "Carpincho", en: "Capybara", pt: "Capivara" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "estable",
        tendenciaTexto: { es: "Estable", en: "Stable", pt: "Estável" },
        descripcion: {
            es: "Hydrochoerus hydrochaeris - Gran roedor de humedales y lagunas.",
            en: "Hydrochoerus hydrochaeris - A large rodent of wetlands and lagoons.",
            pt: "Hydrochoerus hydrochaeris - Grande roedor de áreas úmidas e lagoas."
        },
        imagen: "assets/imagenes/uruguay/carpincho.jpg",
        tamano: "mediana",
        area: "4 / 3 / 5 / 4",
        posicion: "center 25%"
    },

    {
        nombre: { es: "Tatú de Rabo Molle", en: "Naked-tailed Armadillo", pt: "Tatu-de-rabo-mole" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "decreciendo",
        tendenciaTexto: { es: "Decreciendo", en: "Decreasing", pt: "Diminuindo" },
        descripcion: {
            es: "Cabassous tatouay - Armadillo ligado a la conservación de suelos.",
            en: "Cabassous tatouay - An armadillo closely tied to soil conservation.",
            pt: "Cabassous tatouay - Tatu ligado à conservação do solo."
        },
        imagen: "assets/imagenes/uruguay/tatu_rabo_molle.jpg",
        tamano: "mediana",
        area: "4 / 4 / 5 / 5",
        posicion: "center 30%"
    },

    {
        nombre: { es: "Coatí", en: "South American Coati", pt: "Quati" },
        poblacion: { es: "Sin estimación fiable", en: "No reliable estimate", pt: "Sem estimativa confiável" },
        tendencia: "estable",
        tendenciaTexto: { es: "Estable", en: "Stable", pt: "Estável" },
        descripcion: {
            es: "Nasua nasua - Mamífero omnívoro de monte, asociado a árboles.",
            en: "Nasua nasua - An omnivorous woodland mammal, closely associated with trees.",
            pt: "Nasua nasua - Mamífero onívoro de mata, associado a árvores."
        },
        imagen: "assets/imagenes/uruguay/coati.jpg",
        tamano: "mediana",
        area: "4 / 5 / 5 / 6",
        posicion: "center 25%"
    }
];


const contenedorUruguay = document.getElementById('collage-uruguay');

function renderizarCollageUruguay() {
    if (!contenedorUruguay) return;

    contenedorUruguay.innerHTML = especiesUruguay.map(esp => `
        <div
            class="tarjeta-collage tarjeta-collage--${esp.tamano}"
            style="grid-area: ${esp.area};"
        >

            <div class="tarjeta-collage__img">
                <img
                    src="${esp.imagen}"
                    alt="${t(esp.nombre)}"
                    style="object-position: ${esp.posicion || 'center'};"
                >
            </div>

            <div class="tarjeta-collage__contenido">

                <h4>${t(esp.nombre)}</h4>

                <p>${t(esp.descripcion)}</p>

                <div class="tarjeta-mini__meta">

                    <span class="tarjeta-mini__poblacion">
                        Población: ${t(esp.poblacion)}
                    </span>

                    <span class="hero__tendencia-poblacion ${esp.tendencia}">
                        <span class="tendencia__texto">
                            (${t(esp.tendenciaTexto)})
                        </span>
                    </span>

                </div>

            </div>
        </div>
    `).join('');
}

renderizarCollageUruguay();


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


    // =================================================================== */
    // 12. PRIMER PINTADO: aplica el idioma guardado (o español por defecto) a todo
    // =================================================================== */
    if (selectorIdioma) {
        selectorIdioma.querySelectorAll('.idioma__boton').forEach((boton) => {
            boton.classList.toggle('activo', boton.dataset.idioma === idiomaActual);
        });
    }
    document.documentElement.lang = idiomaActual;
    aplicarTraduccionesEstaticas();
    cambiarEspecie(0);

});
