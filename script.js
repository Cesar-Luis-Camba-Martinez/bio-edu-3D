// Contenido original revisado y adaptado al currículo vigente de 1.º BGU Ciencias.
const CAPITULOS = [
  {
    id: "celulas", titulo: "Energía en las células", icono: "⚡", color: "#ffc800",
    lecciones: [
      {
        id: "teoria-celular", titulo: "Teoría celular",
        dialogo: [
          ["Ana", "La teoría celular dice que todos los seres vivos están formados por células."],
          ["Diego", "¿Y de dónde sale una célula nueva?"],
          ["Ana", "Toda célula proviene de otra célula que ya existía."]
        ],
        preguntas: [
          { p: "¿Cuál es la unidad básica de la vida?", o: ["El átomo", "La célula", "El tejido"], r: 1, exp: "Todo ser vivo está formado por una o más células." },
          { p: "Según la teoría celular, ¿de dónde proviene una célula nueva?", o: ["De la generación espontánea", "De otra célula preexistente", "Del núcleo solamente"], r: 1, exp: "Las células se originan por división de células previas." }
        ]
      },
      {
        id: "mitocondrias", titulo: "Mitocondrias",
        dialogo: [
          ["Ana", "Las mitocondrias producen la mayor parte del ATP de la célula."],
          ["Diego", "¿Y para qué sirve el ATP?"],
          ["Ana", "Es la moneda de energía que usa la célula para trabajar."]
        ],
        preguntas: [
          { p: "¿Qué organelo produce la mayor parte del ATP?", o: ["Ribosoma", "Mitocondria", "Lisosoma"], r: 1, exp: "La respiración celular ocurre en las mitocondrias." },
          { p: "¿Qué proceso libera energía a partir de la glucosa?", o: ["Fotosíntesis", "Respiración celular", "Digestión"], r: 1, exp: "La respiración celular oxida la glucosa para obtener ATP." }
        ]
      }
    ]
  },
  {
    id: "genetica", titulo: "Genética y herencia", icono: "🧬", color: "#1cb0f6",
    lecciones: [
      {
        id: "adn", titulo: "El ADN",
        dialogo: [
          ["Ana", "El ADN guarda la información hereditaria en forma de genes."],
          ["Diego", "¿Y en qué parte de la célula está?"],
          ["Ana", "En el núcleo, en los organismos eucariotas."]
        ],
        preguntas: [
          { p: "¿Dónde se encuentra principalmente el ADN en una célula eucariota?", o: ["Solo en la membrana", "En el núcleo", "En los lisosomas"], r: 1, exp: "El ADN nuclear está dentro del núcleo celular." },
          { p: "¿Qué forma tiene la molécula de ADN?", o: ["Doble hélice", "Triángulo", "Anillo plano"], r: 0, exp: "Watson y Crick describieron la doble hélice." }
        ]
      },
      {
        id: "alelos", titulo: "Genes y alelos",
        dialogo: [
          ["Ana", "Un gen puede presentarse en versiones distintas."],
          ["Diego", "¿Cómo se llama cada versión?"],
          ["Ana", "Alelo. Así se explican los rasgos heredados."]
        ],
        preguntas: [
          { p: "¿Cómo se llama cada versión alternativa de un gen?", o: ["Cromosoma", "Alelo", "Genotipo"], r: 1, exp: "Los alelos son variantes de un mismo gen." },
          { p: "¿Qué describe el genotipo?", o: ["La combinación de alelos de un individuo", "El color de la piel", "El tamaño de la célula"], r: 0, exp: "El genotipo es la constitución genética del individuo." }
        ]
      }
    ]
  },
  {
    id: "evolucion", titulo: "Evolución y selección", icono: "🦎", color: "#58cc02",
    lecciones: [
      {
        id: "seleccion", titulo: "Selección natural",
        dialogo: [
          ["Ana", "Los individuos con rasgos ventajosos sobreviven y se reproducen más."],
          ["Diego", "¿Y eso cambia a la especie con el tiempo?"],
          ["Ana", "Sí, así una población se adapta a su ambiente."]
        ],
        preguntas: [
          { p: "¿Quién propuso la teoría de la selección natural?", o: ["Gregor Mendel", "Charles Darwin", "Louis Pasteur"], r: 1, exp: "Darwin la expuso en El origen de las especies." },
          { p: "¿Qué es una adaptación?", o: ["Un rasgo que aumenta la probabilidad de sobrevivir en un ambiente", "Un cambio de color temporal", "Una enfermedad hereditaria"], r: 0, exp: "Las adaptaciones son rasgos heredables útiles para sobrevivir." }
        ]
      }
    ]
  },
  {
    id: "estructura", titulo: "Estructura de los seres vivos", icono: "🔬", color: "#ff9600",
    lecciones: [
      {
        id: "niveles", titulo: "Niveles de organización",
        dialogo: [
          ["Ana", "Los seres vivos se organizan en niveles: átomo, molécula, célula, tejido, órgano, sistema y organismo."],
          ["Diego", "¿Qué viene después del tejido?"],
          ["Ana", "Mira la lista con calma."]
        ],
        preguntas: [
          { p: "¿Qué nivel sigue después del tejido?", o: ["Célula", "Órgano", "Molécula"], r: 1, exp: "Varios tejidos forman un órgano." },
          { p: "¿Qué estudia la microbiología?", o: ["Grandes mamíferos", "Microorganismos", "Fisiología vegetal"], r: 1, exp: "Estudia bacterias, hongos, virus y otros microorganismos." }
        ]
      },
      {
        id: "microorganismos", titulo: "Microorganismos",
        dialogo: [
          ["Ana", "Los microorganismos son tan pequeños que solo se ven con microscopio."],
          ["Diego", "¿Y los virus son células?"],
          ["Ana", "Buena pregunta. Lo vemos en el quiz."]
        ],
        preguntas: [
          { p: "¿Cuál de estos es un microorganismo?", o: ["Un ratón", "Una bacteria", "Un elefante"], r: 1, exp: "Las bacterias son organismos unicelulares microscópicos." },
          { p: "Los virus, ¿son células?", o: ["Sí, siempre", "No, no tienen estructura celular", "Solo los virus gigantes"], r: 1, exp: "Los virus no tienen estructura celular y necesitan una célula huésped." }
        ]
      }
    ]
  },
  
  {
    id: "nutricion", titulo: "Nutrición y energía", icono: "🌿", color: "#2ecc71",
    lecciones: [
      {
        id: "fotosintesis", titulo: "Fotosíntesis",
        dialogo: [
          ["Ana", "Las plantas fabrican su propio alimento mediante la fotosíntesis."],
          ["Diego", "¿Qué necesitan para hacerlo?"],
          ["Ana", "Luz, agua y dióxido de carbono. Liberan oxígeno como desecho."]
        ],
        preguntas: [
          { p: "¿Qué gas libera la planta durante la fotosíntesis?", o: ["Dióxido de carbono", "Oxígeno", "Nitrógeno"], r: 1, exp: "El oxígeno se libera al romperse moléculas de agua." },
          { p: "¿En qué organelo ocurre la fotosíntesis?", o: ["Mitocondria", "Cloroplasto", "Lisosoma"], r: 1, exp: "Los cloroplastos contienen clorofila, que capta la luz." }
        ]
      },
      {
        id: "cloroplastos", titulo: "Cloroplastos",
        dialogo: [
          ["Ana", "Dentro del cloroplasto hay sacos aplanados llamados tilacoides."],
          ["Diego", "¿Y ahí es donde se capta la luz?"],
          ["Ana", "Exacto. La fase clara ocurre en los tilacoides y la fase oscura en el estroma."]
        ],
        preguntas: [
          { p: "¿Dónde se capta la luz dentro del cloroplasto?", o: ["En el estroma", "En los tilacoides", "En la membrana externa"], r: 1, exp: "Los tilacoides contienen los pigmentos fotosintéticos." },
          { p: "¿Dónde ocurre la fase oscura de la fotosíntesis?", o: ["En el estroma", "En el núcleo", "En los ribosomas"], r: 0, exp: "En el estroma se fija el carbono para formar azúcares." }
        ]
      }
    ]
  },
  {
    id: "sistema-nervioso", titulo: "Sistema nervioso", icono: "🧠", color: "#e879f9",
    lecciones: [
      {
        id: "neurona", titulo: "La neurona",
        dialogo: [
          ["Ana", "La neurona es la célula que transmite los impulsos nerviosos."],
          ["Diego", "¿Por dónde entra y sale la información?"],
          ["Ana", "Las dendritas reciben señales y el axón las conduce hacia otras células."]
        ],
        preguntas: [
          { p: "¿Qué estructura de la neurona recibe las señales?", o: ["El axón", "Las dendritas", "La terminal axónica"], r: 1, exp: "Las dendritas captan impulsos provenientes de otras neuronas." },
          { p: "¿Qué función cumple la vaina de mielina?", o: ["Acelerar la transmisión del impulso", "Producir ATP", "Almacenar ADN"], r: 0, exp: "La mielina aísla el axón y permite un impulso más rápido." }
        ]
      }
    ]
  },

  {
    id: "reproduccion-celular", titulo: "Reproducción celular", icono: "🔁", color: "#f97316",
    lecciones: [
      {
        id: "mitosis", titulo: "Mitosis",
        dialogo: [
          ["Ana", "En la mitosis, una célula se divide para formar dos células hijas idénticas."],
          ["Diego", "¿Las dos células tienen la misma cantidad de cromosomas que la original?"],
          ["Ana", "Sí. La mitosis conserva el número de cromosomas, por eso sirve para crecer y reparar tejidos."]
        ],
        preguntas: [
          { p: "¿Cuántas células hijas produce una mitosis?", o: ["Una", "Dos", "Cuatro"], r: 1, exp: "La mitosis divide una célula en dos células hijas genéticamente idénticas." },
          { p: "¿Para qué sirve principalmente la mitosis en un organismo pluricelular?", o: ["Para producir gametos", "Para crecer y reparar tejidos", "Para cambiar de especie"], r: 1, exp: "La mitosis reemplaza células dañadas y permite el crecimiento del organismo." }
        ]
      },
      {
        id: "meiosis", titulo: "Meiosis",
        dialogo: [
          ["Ana", "La meiosis produce células sexuales, llamadas gametos, con la mitad de cromosomas."],
          ["Diego", "¿Y por qué es importante que tengan la mitad?"],
          ["Ana", "Porque al unirse dos gametos se restablece el número completo. Además, la recombinación genera variedad."]
        ],
        preguntas: [
          { p: "¿Qué proceso produce gametos con la mitad de cromosomas?", o: ["Mitosis", "Meiosis", "Fagocitosis"], r: 1, exp: "La meiosis reduce a la mitad el número de cromosomas en las células sexuales." },
          { p: "¿Qué fenómeno de la meiosis aumenta la variabilidad genética?", o: ["La recombinación o entrecruzamiento", "La digestión celular", "La respiración anaerobia"], r: 0, exp: "Durante la profase I, los cromosomas homólogos intercambian segmentos de ADN." }
        ]
      }
    ]
  },
  {
    id: "ecosistemas", titulo: "Ecosistemas", icono: "🌳", color: "#14b8a6",
    lecciones: [
      {
        id: "flujo-energia", titulo: "Flujo de energía",
        dialogo: [
          ["Ana", "En un ecosistema, la energía entra por el Sol y pasa de un nivel trófico a otro."],
          ["Diego", "¿La energía se recicla como la materia?"],
          ["Ana", "No. Se transforma y se pierde en gran parte como calor. Por eso la energía fluye y no circula."]
        ],
        preguntas: [
          { p: "¿Qué ocurre con la energía en cada nivel trófico?", o: ["Se recicla completamente", "Una parte se pierde como calor", "Aumenta en cada nivel"], r: 1, exp: "En cada transferencia se disipa energía, sobre todo en forma de calor." },
          { p: "¿Qué grupo fija la energía solar en forma de materia orgánica?", o: ["Consumidores primarios", "Productores", "Descomponedores"], r: 1, exp: "Las plantas y otros autótrofos transforman la luz en energía química mediante la fotosíntesis." }
        ]
      },
      {
        id: "ciclo-carbono", titulo: "Ciclo del carbono",
        dialogo: [
          ["Ana", "El carbono de nuestro cuerpo proviene del dióxido de carbono del aire."],
          ["Diego", "¿Y cómo vuelve el carbono al aire?"],
          ["Ana", "Principalmente por la respiración celular, la descomposición y la quema de combustibles."]
        ],
        preguntas: [
          { p: "¿En qué forma entra el carbono a los seres vivos desde el aire?", o: ["Como CO2 captado por las plantas", "Como oxígeno libre", "Como nitrógeno"], r: 0, exp: "Las plantas incorporan el CO2 atmosférico durante la fotosíntesis." },
          { p: "¿Qué proceso devuelve CO2 a la atmósfera?", o: ["Fotosíntesis", "Respiración celular", "Fijación de nitrógeno"], r: 1, exp: "Al respirar, los organismos liberan dióxido de carbono como desecho." }
        ]
      }
    ]
  },
  {
    id: "clasificacion", titulo: "Clasificación de los seres vivos", icono: "🧫", color: "#6366f1",
    lecciones: [
      {
        id: "dominios", titulo: "Dominios y reinos",
        dialogo: [
          ["Ana", "Los seres vivos se agrupan en dominios, que son la categoría más amplia de la clasificación."],
          ["Diego", "¿Y cuántos dominios hay?"],
          ["Ana", "Tres: Bacteria, Archaea y Eukarya. Eukarya agrupa a los organismos con células que tienen núcleo."]
        ],
        preguntas: [
          { p: "¿Cuántos dominios reconoce el sistema de clasificación actual?", o: ["Dos", "Tres", "Cinco"], r: 1, exp: "Los tres dominios son Bacteria, Archaea y Eukarya." },
          { p: "¿A qué dominio pertenecen las células con núcleo delimitado por membrana?", o: ["Bacteria", "Archaea", "Eukarya"], r: 2, exp: "Eukarya incluye animales, plantas, hongos y protistas." }
        ]
      },
      {
        id: "taxonomia", titulo: "Taxonomía",
        dialogo: [
          ["Ana", "La taxonomía ordena los seres vivos en categorías: reino, filo, clase, orden, familia, género y especie."],
          ["Diego", "¿Cuál es la categoría más específica?"],
          ["Ana", "La especie. Y su nombre científico se forma con el género seguido del epíteto específico."]
        ],
        preguntas: [
          { p: "¿Cuál es la categoría taxonómica más específica?", o: ["Género", "Especie", "Familia"], r: 1, exp: "La especie es el nivel más fino de la clasificación." },
          { p: "¿Cómo se llama el sistema que da a cada especie un nombre de dos partes en latín?", o: ["Nomenclatura binomial", "Notación decimal", "Sistema ternario"], r: 0, exp: "Carl Linneo propuso la nomenclatura binomial, con género y especie." }
        ]
      }
    ]
  }
];

const CLAVE = "bioquest_1bgu";
let estado = cargar();
let cap = null, lec = null, idxLec = 0, paso = 0, pregIdx = 0, vidas = 3, aciertos = 0;
let inicioQuiz = 0;

const app = document.getElementById("app");
const xpEl = document.getElementById("xp");

function cargar() {
  try { return JSON.parse(localStorage.getItem(CLAVE)) || { xp: 0, hechas: [] }; }
  catch { return { xp: 0, hechas: [] }; }
}
function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch {}
}
function crear(tag, clase, texto) {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto !== undefined) n.textContent = texto;
  return n;
}
function pintarXP() {
  xpEl.textContent = `⭐ ${estado.xp} XP · Nivel ${Math.floor(estado.xp / 100) + 1}`;
}
function mostrar(...nodos) {
  app.replaceChildren(...nodos);
  window.scrollTo(0, 0);
}

// Inicio de sesión con Google (Google Identity Services)
// Reemplaza el valor por tu Client ID de Google Cloud Console
const GOOGLE_CLIENT_ID = "TU_CLIENT_ID.apps.googleusercontent.com";
const CLAVE_USUARIO = "usuario";

function usuarioActual() {
  try { return JSON.parse(localStorage.getItem(CLAVE_USUARIO)); }
  catch { return null; }
}

function decodificarToken(token) {
  const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const bytes = atob(base64).split("").map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2));
  return JSON.parse(decodeURIComponent(bytes.join("")));
}

function esperarGoogle(cb) {
  if (window.google?.accounts?.id) cb();
  else setTimeout(() => esperarGoogle(cb), 200);
}

function alIniciarSesion(respuesta) {
  const datos = decodificarToken(respuesta.credential);
  localStorage.setItem(CLAVE_USUARIO, JSON.stringify({
    nombre: datos.name,
    correo: datos.email,
    foto: datos.picture
  }));
  inicio();
}

function cerrarSesion() {
  localStorage.removeItem(CLAVE_USUARIO);
  if (window.google?.accounts?.id) google.accounts.id.disableAutoSelect();
  inicio();
}

function mostrarLogin() {
  const contenedor = crear("div", "login-boton");
  mostrar(
    crear("div", "res-personaje", "📚"),
    crear("h2", "res-titulo", "Bienvenido"),
    crear("p", "login-aviso", "Inicia sesión para guardar tu progreso."),
    contenedor
  );
  esperarGoogle(() => {
    google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: alIniciarSesion });
    google.accounts.id.renderButton(contenedor, { theme: "outline", size: "large", text: "signin_with", shape: "pill" });
  });
}

function crearSesion() {
  const u = usuarioActual();
  const bloque = crear("div", "sesion");
  const foto = document.createElement("img");
  foto.src = u.foto;
  foto.alt = "";
  foto.className = "sesion-foto";
  const salir = crear("button", "sesion-salir", "Cerrar sesión");
  salir.onclick = cerrarSesion;
  bloque.append(foto, crear("span", "sesion-nombre", u.nombre), salir);
  return bloque;
}

function inicio() {
  if (!usuarioActual()) return mostrarLogin();
  pintarXP();
  const grid = crear("div", "grid");
  CAPITULOS.forEach(c => {
    const hechas = c.lecciones.filter(l => estado.hechas.includes(l.id)).length;
    const b = crear("button", "tarjeta");
    b.style.setProperty("--c", c.color);
    b.append(
      crear("span", "icono", c.icono),
      crear("span", "nombre", c.titulo),
      crear("span", "prog", `${hechas}/${c.lecciones.length} lecciones`)
    );
    b.onclick = () => ruta(c);
    grid.append(b);
  });
  mostrar(crear("h2", "titulo", "Elige tu tema favorito"), grid);
  app.append(crearPotenciadores());
  app.append(crearSesion());
}

function ruta(c) {
  cap = c;
  const volver = crear("button", "volver", "← Capítulos");
  volver.onclick = inicio;
  const camino = crear("div", "camino");
  c.lecciones.forEach((l, i) => {
    const hecha = estado.hechas.includes(l.id);
    const libre = i === 0 || estado.hechas.includes(c.lecciones[i - 1].id);
    const clase = hecha ? "hecha" : libre ? "activa" : "bloqueada";
    const nodo = crear("button", `nodo ${clase}`, hecha ? "✓" : String(i + 1));
    nodo.disabled = !libre;
    nodo.onclick = () => iniciarLeccion(i);
    camino.append(crear("p", "nodo-titulo", l.titulo), nodo);
  });
  mostrar(volver, crear("h2", "titulo", c.titulo), camino);
}

function iniciarLeccion(i) {
  idxLec = i;
  lec = cap.lecciones[i];
  paso = 0;
  mostrarDialogo();
}

function mostrarDialogo() {
  const [quien, texto] = lec.dialogo[paso];
  const burbuja = crear("div", "burbuja");
  burbuja.append(crear("strong", "", quien), crear("p", "", texto));
  const ultimo = paso === lec.dialogo.length - 1;
  const sig = crear("button", "principal", ultimo ? "Comenzar quiz" : "Siguiente");
  sig.onclick = () => {
    if (ultimo) iniciarQuiz();
    else { paso++; mostrarDialogo(); }
  };
  mostrar(crear("p", "etiqueta", `${lec.titulo} · Discusión`), burbuja, sig);
}

function iniciarQuiz() {
  pregIdx = 0; vidas = 3; aciertos = 0;
  inicioQuiz = Date.now();
  mostrarPregunta();
}

function mostrarPregunta() {
  const p = lec.preguntas[pregIdx];
  const salir = crear("button", "salir", "✕");
  salir.onclick = () => ruta(cap);
  const relleno = crear("div", "relleno");
  relleno.style.width = `${(pregIdx / lec.preguntas.length) * 100}%`;
  const cabecera = crear("div", "cabecera");
  cabecera.append(salir, crear("div", "progreso"), crear("span", "", `❤️ ${vidas}`));
  cabecera.querySelector(".progreso").append(relleno);

  const opciones = crear("div", "opciones");
  const retro = crear("div", "retro");
  retro.hidden = true;
  p.o.forEach((texto, k) => {
    const b = crear("button", "opcion", texto);
    b.onclick = () => responder(k, p, opciones, retro, b);
    opciones.append(b);
  });
  mostrar(cabecera, crear("h3", "", p.p), opciones, retro);
}

function responder(k, p, opciones, retro, boton) {
  opciones.querySelectorAll("button").forEach(b => (b.disabled = true));
  if (k === p.r) {
    aciertos++;
    boton.classList.add("ok");
    retro.className = "retro ok";
    retro.textContent = "¡Correcto! " + p.exp;
  } else {
    vidas--;
    boton.classList.add("mal");
    opciones.children[p.r].classList.add("ok");
    retro.className = "retro mal";
    retro.textContent = `La respuesta era: ${p.o[p.r]}. ${p.exp}`;
  }
  retro.hidden = false;
  const sig = crear("button", "principal", vidas === 0 ? "Ver resultado" : "Siguiente");
  sig.onclick = () => {
    pregIdx++;
    if (vidas === 0 || pregIdx === lec.preguntas.length) terminar();
    else mostrarPregunta();
  };
  retro.append(sig);
}

function terminar() {
  const total = lec.preguntas.length;
  const aprobada = aciertos / total >= 0.6;
  let ganado = aciertos * 10 + vidas * 2;
  if (aprobada && !estado.hechas.includes(lec.id)) {
    estado.hechas.push(lec.id);
    ganado += 20;
  }
  if (x2Activo()) ganado *= 2;
  estado.xp += ganado;
  guardar();
  pintarXP();

  const tiempoSeg = Math.round((Date.now() - inicioQuiz) / 1000);
  return mostrarResultado({ total, aciertos, ganado, aprobada, tiempoSeg });

  // Bloque anterior del resumen (ya no se ejecuta; se conserva por no borrar líneas)
  const estrellas = aciertos === total ? 3 : aprobada ? 2 : aciertos > 0 ? 1 : 0;
  const boton = crear("button", "principal", aprobada ? "Volver a la ruta" : "Reintentar");
  boton.onclick = aprobada ? () => ruta(cap) : iniciarQuiz;
  mostrar(
    crear("h2", "titulo", aprobada ? "¡Lección superada!" : "Sigue practicando"),
    crear("p", "estrellas", "★".repeat(estrellas) + "☆".repeat(3 - estrellas)),
    crear("p", "", `Aciertos: ${aciertos}/${total} · XP ganado: +${ganado}`),
    boton
  );
}

// Potenciador: Multiplicador x2 durante 10 minutos
const DURACION_X2 = 10 * 60 * 1000;

function x2Activo() {
  return (estado.x2Hasta || 0) > Date.now();
}

function activarX2() {
  estado.x2Hasta = Date.now() + DURACION_X2;
  guardar();
  inicio();
}

function crearPotenciadores() {
  const seccion = crear("section", "potenciadores");
  seccion.append(crear("h2", "pot-titulo", "Potenciadores"));

  const activo = x2Activo();
  const minutosRestantes = activo ? Math.ceil((estado.x2Hasta - Date.now()) / 60000) : 10;

  const tarjeta = crear("div", "pot-tarjeta");
  const info = crear("div", "pot-info");
  info.append(
    crear("strong", "pot-nombre", "Multiplicador x2"),
    crear("p", "pot-desc", "Gana el doble de EXP en tus lecciones."),
    crear("span", "pot-tiempo", activo ? `${minutosRestantes} MINUTOS RESTANTES` : "10 MINUTOS")
  );

  const boton = crear("button", "pot-boton", activo ? "ACTIVO" : "ACTIVAR");
  boton.disabled = activo;
  boton.onclick = activarX2;

  tarjeta.append(crear("span", "pot-icono", "🧪"), info, boton);
  seccion.append(tarjeta);
  return seccion;
}

// Pantalla de resultado (estilo "lección completada") con los datos reales del quiz
function mostrarResultado({ total, aciertos, ganado, aprobada, tiempoSeg }) {
  const porcentaje = Math.round((aciertos / total) * 100);
  const minutos = Math.floor(tiempoSeg / 60);
  const segundos = String(tiempoSeg % 60).padStart(2, "0");
  const titulo = porcentaje === 100 ? "¡Perfecto!" : aprobada ? "¡Cuánta energía!" : "Sigue practicando";
  const subtitulo = aprobada
    ? "¡Eso sí que es mover a gran velocidad!"
    : "Repasa la discusión y vuelve a intentarlo.";
  const estrellasNum = aciertos === total ? 3 : aprobada ? 2 : aciertos > 0 ? 1 : 0;

  const tarjeta = (clase, cabecera, icono, valor) => {
    const t = crear("div", `res-stat ${clase}`);
    t.append(
      crear("span", "res-stat-cabecera", cabecera),
      crear("span", "res-stat-icono", icono),
      crear("span", "res-stat-valor", valor)
    );
    return t;
  };
  const stats = crear("div", "res-stats");
  stats.append(
    tarjeta("res-amarillo", "EXP ganada", "⚡", `+${ganado}`),
    tarjeta("res-verde", "Aciertos", "🎯", `${porcentaje} %`),
    tarjeta("res-azul", "Tiempo", "⏱️", `${minutos}:${segundos}`)
  );

  const boton = crear("button", "res-boton", aprobada ? "RECIBIR EXP" : "REINTENTAR");
  boton.onclick = aprobada ? () => ruta(cap) : iniciarQuiz;

  mostrar(
    crear("div", "res-personaje", aprobada ? "🏃" : "🤔"),
    crear("h2", "res-titulo", titulo),
    crear("p", "res-subtitulo", subtitulo),
    crear("p", "estrellas", "★".repeat(estrellasNum) + "☆".repeat(3 - estrellasNum)),
    stats,
    boton
  );
}

inicio();

// Visor de la célula animal: solo se activa si la página contiene <model-viewer>
const viewer = document.querySelector('model-viewer');
if (viewer) {
  customElements.whenDefined('model-viewer').then(() => {
    const progressBar = viewer.querySelector('.progress-bar');
    const updateBar = viewer.querySelector('.update-bar');
    const info = document.getElementById('info-panel');
    const resetBtn = document.getElementById('reset-view');

    // Barra de progreso de carga
    viewer.addEventListener('progress', (event) => {
      const progress = event.detail.totalProgress;
      if (updateBar) updateBar.style.width = `${Math.round(progress * 100)}%`;
      if (progressBar) progressBar.classList.toggle('hide', progress >= 1);
    });

    // Mensaje si el modelo no se puede cargar
    viewer.addEventListener('error', () => {
      if (progressBar) progressBar.classList.add('hide');
      info.textContent = 'No se pudo cargar el modelo 3D. Revisa que celula_animal.glb esté en la misma carpeta y que la página se abra desde un servidor local.';
      info.hidden = false;
    });

    // Al tocar un punto: enfocar la parte y mostrar su nombre y descripción
    document.querySelectorAll('.Hotspot').forEach((hotspot) => {
      hotspot.addEventListener('click', () => {
        viewer.cameraTarget = hotspot.dataset.position;

        const title = document.createElement('strong');
        title.textContent = hotspot.querySelector('.HotspotAnnotation').textContent;

        const description = document.createElement('p');
        description.textContent = hotspot.dataset.description;
        description.style.margin = '6px 0 0';

        info.replaceChildren(title, description);
        info.hidden = false;
      });
    });

    // Restablecer la vista inicial y ocultar el panel
    resetBtn.addEventListener('click', () => {
      viewer.cameraTarget = 'auto auto auto';
      viewer.cameraOrbit = 'auto auto auto';
      info.hidden = true;
    });
  });
}
