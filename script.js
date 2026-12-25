// Contenido original de muestra. Revisado y adaptado al currículo vigente de 1.º BGU Ciencias.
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
  }
];

const CLAVE = "bioquest_1bgu";
let estado = cargar();
let cap = null, lec = null, idxLec = 0, paso = 0, pregIdx = 0, vidas = 3, aciertos = 0;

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

function inicio() {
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
  estado.xp += ganado;
  guardar();
  pintarXP();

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



import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/* ---------- Navegación entre pestañas ---------- */
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === btn.dataset.tab));
    if (btn.dataset.tab === "modelos") resizeViewer();
  });
});

/* ---------- Teoría ---------- */
const contenidoTeoria = [
  { titulo: "Célula procariota", texto: "No tiene núcleo definido. Su material genético está disperso en el citoplasma, en una zona llamada nucleoide." },
  { titulo: "Célula eucariota", texto: "Tiene núcleo rodeado por membrana y organelos especializados, como mitocondrias y retículo endoplasmático." },
  { titulo: "Membrana plasmática", texto: "Es una bicapa de fosfolípidos que regula el paso de sustancias hacia dentro y hacia fuera de la célula." },
  { titulo: "Mitocondrias", texto: "Producen la mayor parte de la energía de la célula en forma de ATP, mediante la respiración celular." },
  { titulo: "Cloroplastos", texto: "Presentes en células vegetales. Realizan la fotosíntesis, convirtiendo la luz en energía química." },
  { titulo: "ADN", texto: "Molécula de doble hélice que almacena la información hereditaria. Sus bases nitrogenadas son A, T, C y G." }
];

const cards = document.getElementById("cards");
contenidoTeoria.forEach(item => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `<h3>${item.titulo}</h3><p>${item.texto}</p>`;
  cards.appendChild(div);
});

/* ---------- Visor 3D ---------- */
const viewer = document.getElementById("viewer");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
viewer.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 0, 9);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

scene.add(new THREE.AmbientLight(0xffffff, 0.7));
const luz = new THREE.DirectionalLight(0xffffff, 0.8);
luz.position.set(5, 5, 5);
scene.add(luz);

let modeloActual = null;

function resizeViewer() {
  const w = viewer.clientWidth;
  const h = viewer.clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resizeViewer);

function material(color, opacidad = 1) {
  return new THREE.MeshStandardMaterial({
    color,
    transparent: opacidad < 1,
    opacity: opacidad,
    roughness: 0.5
  });
}

/* Etiquetas de referencia en el panel de información */
const modelos = {
  animal: {
    info: "<h3>Célula animal</h3><ul><li><strong>Membrana plasmática</strong> (transparente)</li><li><strong>Núcleo</strong> (azul)</li><li><strong>Mitocondrias</strong> (naranja)</li><li><strong>Retículo endoplasmático</strong> (morado)</li></ul><p>Las células animales no tienen pared celular ni cloroplastos.</p>",
    construir() {
      const grupo = new THREE.Group();
      grupo.add(new THREE.Mesh(new THREE.SphereGeometry(3, 40, 40), material(0x9ad0f0, 0.25)));
      const nucleo = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), material(0x3b6fd8));
      grupo.add(nucleo);
      for (let i = 0; i < 6; i++) {
        const mito = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.6, 8, 16), material(0xf08c2e));
        const angulo = (i / 6) * Math.PI * 2;
        mito.position.set(Math.cos(angulo) * 2.0, Math.sin(angulo) * 1.6, 0.8 * Math.sin(i));
        mito.rotation.z = angulo;
        grupo.add(mito);
      }
      for (let i = 0; i < 3; i++) {
        const ret = new THREE.Mesh(new THREE.TorusGeometry(1.5 + i * 0.3, 0.07, 12, 48), material(0x8e5bc6));
        ret.rotation.x = Math.PI / 2 + i * 0.5;
        ret.rotation.y = i * 0.7;
        grupo.add(ret);
      }
      return grupo;
    }
  },

  vegetal: {
    info: "<h3>Célula vegetal</h3><ul><li><strong>Pared celular</strong> (contorno sólido verde)</li><li><strong>Vacuola central</strong> (celeste)</li><li><strong>Cloroplastos</strong> (verde intenso)</li><li><strong>Núcleo</strong> (azul)</li></ul><p>La pared celular y los cloroplastos son las diferencias principales con la célula animal.</p>",
    construir() {
      const grupo = new THREE.Group();
      const pared = new THREE.Mesh(new THREE.BoxGeometry(5.4, 4.4, 4.4), material(0x8fbf7a, 0.15));
      grupo.add(pared);
      const borde = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(5.4, 4.4, 4.4)),
        new THREE.LineBasicMaterial({ color: 0x2e7d4f })
      );
      grupo.add(borde);
      grupo.add(new THREE.Mesh(new THREE.SphereGeometry(1.4, 32, 32), material(0x6fc3e8)));
      const nucleo = new THREE.Mesh(new THREE.SphereGeometry(0.6, 24, 24), material(0x3b6fd8));
      nucleo.position.set(1.8, 1.2, 0.5);
      grupo.add(nucleo);
      for (let i = 0; i < 8; i++) {
        const cloro = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 16), material(0x1f8a3a));
        const angulo = (i / 8) * Math.PI * 2;
        cloro.scale.set(1.5, 1, 1);
        cloro.position.set(Math.cos(angulo) * 2.3, Math.sin(angulo) * 1.9, -0.5 + (i % 2));
        grupo.add(cloro);
      }
      return grupo;
    }
  },

  adn: {
    info: "<h3>Molécula de ADN</h3><p>La doble hélice está formada por dos cadenas de nucleótidos. Las bases se unen en pares: <strong>A con T</strong> y <strong>C con G</strong>.</p>",
    construir() {
      const grupo = new THREE.Group();
      const colores = { A: 0xe74c3c, T: 0x27ae60, C: 0x3498db, G: 0xf1c40f };
      const pares = ["AT", "TA", "CG", "GC", "AT", "CG", "TA", "GC", "AT", "CG", "GC", "TA"];
      const paso = 0.5;
      pares.forEach((par, i) => {
        const y = (i - pares.length / 2) * paso;
        const angulo = i * 0.6;
        const x1 = Math.cos(angulo) * 1.2, z1 = Math.sin(angulo) * 1.2;
        const x2 = -x1, z2 = -z1;
        const esfera = (c, x, z) => {
          const m = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), material(c));
          m.position.set(x, y, z);
          return m;
        };
        grupo.add(esfera(0x9e9e9e, x1, z1), esfera(0x9e9e9e, x2, z2));
        const barra = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8), material(colores[par[0]]));
        barra.rotation.z = Math.PI / 2;
        barra.rotation.y = -angulo;
        barra.position.set(0, y, 0);
        grupo.add(barra);
      });
      return grupo;
    }
  }
};

function mostrarModelo(clave) {
  if (modeloActual) {
    scene.remove(modeloActual);
    modeloActual.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    });
  }
  modeloActual = modelos[clave].construir();
  scene.add(modeloActual);
  document.getElementById("model-info").innerHTML = modelos[clave].info;
  document.querySelectorAll("[data-model]").forEach(b => b.classList.toggle("active", b.dataset.model === clave));
}

document.querySelectorAll("[data-model]").forEach(btn => {
  btn.addEventListener("click", () => mostrarModelo(btn.dataset.model));
});

function animar() {
  requestAnimationFrame(animar);
  if (modeloActual) modeloActual.rotation.y += 0.002;
  controls.update();
  renderer.render(scene, camera);
}

resizeViewer();
mostrarModelo("animal");
animar();

/* ---------- Práctica (cuestionario) ---------- */
const preguntas = [
  {
    texto: "¿Qué organelo produce la mayor parte de la energía en la célula?",
    opciones: ["Núcleo", "Mitocondria", "Ribosoma", "Vacuola"],
    correcta: 1
  },
  {
    texto: "¿Qué estructura diferencia a la célula vegetal de la animal?",
    opciones: ["Membrana plasmática", "Núcleo", "Pared celular", "Citoplasma"],
    correcta: 2
  },
  {
    texto: "En la molécula de ADN, ¿con qué base se une la adenina?",
    opciones: ["Citosina", "Guanina", "Timina", "Adenina"],
    correcta: 2
  },
  {
    texto: "¿Qué tipo de célula no tiene núcleo definido?",
    opciones: ["Eucariota", "Procariota", "Animal", "Vegetal"],
    correcta: 1
  }
];

const quiz = document.getElementById("quiz");
const score = document.getElementById("score");
let aciertos = 0;

preguntas.forEach((p, idx) => {
  const bloque = document.createElement("div");
  bloque.className = "question";
  bloque.innerHTML = `<p><strong>${idx + 1}. ${p.texto}</strong></p><div class="options"></div><div class="feedback"></div>`;
  const opciones = bloque.querySelector(".options");
  const feedback = bloque.querySelector(".feedback");
  p.opciones.forEach((op, i) => {
    const b = document.createElement("button");
    b.textContent = op;
    b.addEventListener("click", () => {
      if (bloque.dataset.respondida) return;
      bloque.dataset.respondida = "1";
      if (i === p.correcta) {
        aciertos++;
        feedback.textContent = "Correcto";
        feedback.style.color = "var(--verde)";
      } else {
        feedback.textContent = `Incorrecto. La respuesta es: ${p.opciones[p.correcta]}`;
        feedback.style.color = "#c0392b";
      }
      score.textContent = `Aciertos: ${aciertos} de ${preguntas.length}`;
    });
    opciones.appendChild(b);
  });
  quiz.appendChild(bloque);
});
