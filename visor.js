// Visor 3D de Bio Edu 3D. Requiere Three.js r128 y OrbitControls (cargados en index.html).
// Los ids de cada parte coinciden con los de catalogo.json (generado por Java).

const lienzo = document.getElementById("lienzo");
const escena = new THREE.Scene();
escena.background = new THREE.Color(0xf4f7fb);
const camara = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camara.position.set(0, 1.5, 9);
const render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true });
const orbita = new THREE.OrbitControls(camara, lienzo);
orbita.enableDamping = true;
escena.add(new THREE.AmbientLight(0xffffff, 0.75));
const sol = new THREE.DirectionalLight(0xffffff, 0.8);
sol.position.set(5, 8, 6);
escena.add(sol);

const modelo = new THREE.Group();
escena.add(modelo);
const rayo = new THREE.Raycaster();
const puntero = new THREE.Vector2();
const EJE_Y = new THREE.Vector3(0, 1, 0);
let moduloActual = null;
let rotando = true;

function material(color, opacidad = 1) {
  return new THREE.MeshStandardMaterial({ color, transparent: opacidad < 1, opacity: opacidad, roughness: 0.45 });
}
function malla(geo, color, id, pos = [0, 0, 0], escala = [1, 1, 1], opacidad = 1) {
  const m = new THREE.Mesh(geo, material(color, opacidad));
  m.position.set(...pos);
  m.scale.set(...escala);
  m.userData.parteId = id;
  return m;
}
// Hélice de la doble cadena: y avanza con t, y la fase separa las dos hebras.
function puntoHelice(t, fase) {
  return new THREE.Vector3(1.2 * Math.cos(t + fase), t * 0.4 - 3, 1.2 * Math.sin(t + fase));
}
function curvaHelice(fase) {
  const pts = [];
  for (let t = 0; t <= 15.7; t += 0.1) pts.push(puntoHelice(t, fase));
  return new THREE.CatmullRomCurve3(pts);
}

const constructores = {
  celula() {
    const g = new THREE.Group();
    g.add(malla(new THREE.SphereGeometry(3, 48, 32), 0x9be7ff, "membrana", [0, 0, 0], [1, 1, 1], 0.22));
    g.add(malla(new THREE.SphereGeometry(1, 32, 24), 0x7b61ff, "nucleo", [0.4, 0.3, 0]));
    g.add(malla(new THREE.SphereGeometry(0.5, 24, 16), 0xff8c42, "mitocondria", [-1.5, -0.8, 1], [1.6, 0.8, 0.8]));
    const reticulo = malla(new THREE.TorusGeometry(1.7, 0.12, 12, 48), 0x58cc02, "reticulo", [-0.5, 0.2, -0.5]);
    reticulo.rotation.x = Math.PI / 2;
    g.add(reticulo);
    [[1.8, 1.5, 0.5], [-1.2, 1.8, 1.2], [0.9, -1.7, -0.7], [-2, 0.5, -0.6], [2, -0.4, 1.4]]
      .forEach(p => g.add(malla(new THREE.SphereGeometry(0.12, 12, 8), 0xffc800, "ribosoma", p)));
    return g;
  },

  adn() {
    const g = new THREE.Group();
    g.add(malla(new THREE.TubeGeometry(curvaHelice(0), 200, 0.12, 8), 0x1cb0f6, "hebra-1"));
    g.add(malla(new THREE.TubeGeometry(curvaHelice(Math.PI), 200, 0.12, 8), 0xff4b4b, "hebra-2"));
    let i = 0;
    for (let t = 0; t <= 15.5; t += 0.5, i++) {
      const a = puntoHelice(t, 0);
      const b = puntoHelice(t, Math.PI);
      const dir = new THREE.Vector3().subVectors(b, a);
      const barra = malla(new THREE.CylinderGeometry(0.05, 0.05, dir.length(), 6), i % 2 ? 0xffc800 : 0x58cc02, "pares-bases");
      barra.position.copy(a).add(b).multiplyScalar(0.5);
      barra.quaternion.setFromUnitVectors(EJE_Y, dir.normalize());
      g.add(barra);
    }
    return g;
  },

  mitocondria() {
    const g = new THREE.Group();
    g.add(malla(new THREE.SphereGeometry(2.5, 48, 32), 0xff9600, "membrana-externa", [0, 0, 0], [1.4, 0.9, 0.9], 0.3));
    g.add(malla(new THREE.SphereGeometry(2.2, 48, 32), 0xffb84d, "membrana-interna", [0, 0, 0], [1.25, 0.7, 0.7], 0.5));
    [-1.6, -0.5, 0.6, 1.7].forEach(x => {
      const cresta = malla(new THREE.TorusGeometry(0.6, 0.07, 8, 24), 0x7b61ff, "cristas", [x, 0, 0]);
      cresta.rotation.y = Math.PI / 2;
      g.add(cresta);
    });
    g.add(malla(new THREE.SphereGeometry(1.5, 32, 24), 0xfff3d6, "matriz", [0, 0, 0], [1, 0.5, 0.5], 0.25));
    return g;
  },

  microorganismos() {
    const g = new THREE.Group();
    const bacteria = new THREE.Group();
    const cuerpo = malla(new THREE.CylinderGeometry(0.7, 0.7, 2.2, 24), 0x58cc02, "bacteria");
    cuerpo.rotation.z = Math.PI / 2;
    bacteria.add(cuerpo,
      malla(new THREE.SphereGeometry(0.7, 24, 16), 0x58cc02, "bacteria", [-1.1, 0, 0]),
      malla(new THREE.SphereGeometry(0.7, 24, 16), 0x58cc02, "bacteria", [1.1, 0, 0]));
    const ruta = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.1, 0, 0), new THREE.Vector3(-2, 0.5, 0),
      new THREE.Vector3(-2.6, -0.5, 0), new THREE.Vector3(-3.4, 0.4, 0)
    ]);
    bacteria.add(malla(new THREE.TubeGeometry(ruta, 40, 0.04, 6), 0x58cc02, "flagelo"));
    bacteria.position.x = -2.8;
    g.add(bacteria);

    const virus = new THREE.Group();
    virus.add(malla(new THREE.IcosahedronGeometry(1, 1), 0x1cb0f6, "capside"));
    for (let i = 0; i < 12; i++) {
      const y = 1 - (2 * (i + 0.5)) / 12;
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.399;
      const dir = new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r);
      const espiga = malla(new THREE.ConeGeometry(0.12, 0.5, 8), 0xff4b4b, "espigas");
      espiga.position.copy(dir).multiplyScalar(1.25);
      espiga.quaternion.setFromUnitVectors(EJE_Y, dir);
      virus.add(espiga);
    }
    virus.position.x = 2.5;
    g.add(virus);
    return g;
  },

  cloroplasto() {
    const g = new THREE.Group();
    g.add(malla(new THREE.SphereGeometry(2.4, 48, 32), 0x58cc02, "membrana-externa", [0, 0, 0], [1.5, 0.9, 0.9], 0.2));
    g.add(malla(new THREE.SphereGeometry(2.2, 48, 32), 0x9be7ff, "membrana-interna", [0, 0, 0], [1.38, 0.8, 0.8], 0.25));
    g.add(malla(new THREE.SphereGeometry(2.0, 48, 32), 0xd9f7c2, "estroma", [0, 0, 0], [1.25, 0.72, 0.72], 0.3));
    // Grana: pilas de tilacoides (discos) orientadas a lo largo del eje X
    [[-1, 0.6, 0.3], [0.4, -0.5, 0.2], [1.1, 0.5, -0.4]].forEach(([x, y, z]) => {
      for (let j = 0; j < 3; j++) {
        const disco = malla(new THREE.CylinderGeometry(0.5, 0.5, 0.1, 28), 0x2e8b57, "tilacoide", [x + (j - 1) * 0.22, y, z]);
        disco.rotation.z = Math.PI / 2;
        g.add(disco);
      }
    });
    return g;
  },

  neurona() {
    const g = new THREE.Group();
    g.add(malla(new THREE.SphereGeometry(0.9, 32, 24), 0xffc800, "soma"));

    // Dendritas: tres prolongaciones cortas que salen del soma
    [
      [[-0.8, 0.5, 0], [-1.6, 1.4, 0.4], [-2.6, 1.1, -0.3]],
      [[-0.7, -0.6, 0.3], [-1.5, -1.6, 0.2], [-2.4, -1.2, 0.8]],
      [[-0.2, 0.9, -0.5], [-0.6, 2, -1.2], [-1.2, 2.4, -1]]
    ].forEach(pts => {
      const curva = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
      g.add(malla(new THREE.TubeGeometry(curva, 24, 0.09, 8), 0x7ec8e3, "dendrita"));
    });

    // Axón y su eje de referencia
    const eje = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.8, 0, 0), new THREE.Vector3(3, 0.3, 0), new THREE.Vector3(6, 0, 0)
    ]);
    g.add(malla(new THREE.TubeGeometry(eje, 60, 0.05, 8), 0xffe066, "axon"));

    // Vaina de mielina en cuatro segmentos separados por nodos de Ranvier
    [[0.12, 0.26], [0.34, 0.48], [0.56, 0.7], [0.78, 0.92]].forEach(([a, b]) => {
      const pts = [];
      for (let t = a; t <= b + 1e-6; t += 0.02) pts.push(eje.getPointAt(t));
      g.add(malla(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.2, 12), 0xfff3d6, "mielina", [0, 0, 0], [1, 1, 1], 0.85));
    });
    [0.30, 0.52, 0.74].forEach(t => {
      const p = eje.getPointAt(t);
      g.add(malla(new THREE.SphereGeometry(0.09, 12, 8), 0xff4b4b, "nodo-ranvier", [p.x, p.y, p.z]));
    });

    // Terminal axónica: pequeñas esferas al final del axón
    const fin = eje.getPointAt(1);
    [[0, 0.25, 0], [0.1, -0.2, 0.15], [0.1, -0.05, -0.2]].forEach(([x, y, z]) => {
      g.add(malla(new THREE.SphereGeometry(0.14, 12, 8), 0xff8c42, "terminal", [fin.x + x, fin.y + y, fin.z + z]));
    });
    return g;
  }
};

function seleccionar(m) {
  moduloActual = m;
  document.getElementById("modulo-titulo").textContent = m.titulo;
  document.getElementById("modulo-curriculo").textContent = m.curriculo;
  while (modelo.children.length) modelo.remove(modelo.children[0]);
  modelo.add(constructores[m.id]());
  document.getElementById("parte-nombre").textContent = "Toca una parte del modelo";
  document.getElementById("parte-desc").textContent = "";
}

function mostrarParte(id) {
  const parte = moduloActual.partes.find(p => p.id === id);
  if (!parte) return;
  document.getElementById("parte-nombre").textContent = parte.nombre;
  document.getElementById("parte-desc").textContent = parte.descripcion;
}

lienzo.addEventListener("pointerdown", e => {
  const r = lienzo.getBoundingClientRect();
  puntero.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  puntero.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  rayo.setFromCamera(puntero, camara);
  const toque = rayo.intersectObjects(modelo.children, true).find(h => h.object.userData.parteId);
  if (toque) mostrarParte(toque.object.userData.parteId);
});

document.getElementById("rotar").onclick = e => {
  rotando = !rotando;
  e.currentTarget.textContent = rotando ? "Pausar giro" : "Reanudar giro";
};

function ajustar() {
  const w = lienzo.clientWidth, h = lienzo.clientHeight;
  render.setSize(w, h, false);
  camara.aspect = w / h;
  camara.updateProjectionMatrix();
}
window.addEventListener("resize", ajustar);
ajustar();

function animar() {
  requestAnimationFrame(animar);
  if (rotando) modelo.rotation.y += 0.004;
  orbita.update();
  render.render(escena, camara);
}
animar();

// Carga del catálogo: hay que servir la carpeta con un servidor local (ver README del build).
fetch("modulos/catalogo.json")
  .then(r => r.json())
  .then(datos => {
    const botones = document.getElementById("botones");
    datos.modulos.forEach(m => {
      const b = document.createElement("button");
      b.textContent = m.titulo;
      b.onclick = () => seleccionar(m);
      botones.append(b);
    });
    seleccionar(datos.modulos[0]);
  })
  .catch(() => {
    document.getElementById("parte-nombre").textContent = "No se pudo cargar modulos/catalogo.json";
  });
