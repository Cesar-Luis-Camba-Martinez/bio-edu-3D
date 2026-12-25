# Bio Edu 3D

Recurso educativo interactivo para estudiantes de 1.º de Bachillerato General Unificado (BGU) en Ciencias. Combina modelos 3D de estructuras biológicas con un curso tipo juego: capítulos, lecciones con diálogo, quiz con retroalimentación inmediata y progreso guardado.

## Contenido

**Visor 3D**

- **Célula animal:** ocho partes señalables (núcleo, citoplasma, ribosomas, aparato de Golgi, mitocondria, retículo endoplasmático, membrana plasmática y lisosomas).
- **Doble hélice del ADN:** tres puntos (esqueleto de azúcar-fosfato, bases nitrogenadas y doble hélice).
- **Módulos de Three.js (`visor.html`):** cuatro modelos construidos con código, con el ADN, la mitocondria, bacteria y virus, cloroplasto y neurona. Cada parte se puede seleccionar para ver su nombre y descripción.

**Curso**

Nueve capítulos con dos lecciones cada uno: Energía en las células, Genética y herencia, Evolución y selección, Estructura de los seres vivos, Nutrición y energía, Sistema nervioso, Reproducción celular, Ecosistemas y Clasificación de los seres vivos.

Cada lección tiene un diálogo de discusión y un quiz de dos preguntas. Se aprueba con 60 % de aciertos o más. El progreso (XP, lecciones completadas) se guarda en el navegador.

## Requisitos

- Un navegador moderno (Chrome, Firefox, Edge o Safari).
- Conexión a internet para cargar Google Model Viewer y Three.js.
- Para compilar y validar el catálogo: JDK 17 o superior, Scala 2.13, Nim, Ninja.

## Cómo ejecutar el visor y el curso

Los modelos y el catálogo se cargan con `fetch`, así que el proyecto debe abrirse desde un servidor local. No funciona abriendo los archivos con doble clic.

```bash
# Desde la carpeta del proyecto
python3 -m http.server 8000
```

Luego abre en el navegador:

- `http://localhost:8000/index.html`: curso, célula animal y doble hélice del ADN.
- `http://localhost:8000/visor.html`: módulos 3D construidos con Three.js.

## Generar el catálogo de módulos

El catálogo `modulos/catalogo.json` se genera con Java, se valida con Scala y sirve para generar preguntas de práctica con Nim. Todo el proceso está automatizado con Ninja:

```bash
ninja              # compila el generador Java, crea el catálogo y lo valida con Scala
ninja preguntas    # genera modulos/preguntas.txt con Nim
ninja clean        # borra build/, el catálogo y las preguntas generadas
```

## Estructura del proyecto

```
proyecto/
├── index.html                      Página principal: curso y visor de la célula y el ADN
├── visor.html                      Página de los módulos 3D con Three.js
├── script.js                       Lógica del curso: capítulos, lecciones, quiz, XP y visor de la célula
├── visor.js                        Construcción de los modelos 3D con Three.js
├── style.css                       Estilos compartidos
├── celula_animal.glb               Modelo 3D de la célula animal
├── ADN.glb                         Modelo 3D de la doble hélice del ADN
├── mitocondrias.glb                Modelo 3D de las mitocondrias
├── poster.webp                       Imagen de carga de los modelos
├── poster-1.webp                     Imagen de carga de los modelos
├── poster-2.webp                     Imagen de carga de los modelos
├── build.ninja                     Automatiza compilación, generación, validación y preguntas
├── java/src/bio/CatalogoModelos.java   Genera modulos/catalogo.json
├── scala/src/bio/ValidadorCatalogo.scala Comprueba que el catálogo tenga todos los módulos y partes
├── nim/preguntas.nim               Genera preguntas de práctica desde el catálogo
├── recorrido.mermaid               Diagrama del recorrido del estudiante
└── modulos/                        Salida generada (catalogo.json, preguntas.txt)
```

## Diagrama del recorrido

El archivo `recorrido.mermaid` describe el flujo: elegir capítulo, desbloquear lecciones, discutir, responder el quiz y obtener XP. Se puede visualizar pegándolo en [mermaid.live](https://mermaid.live).

## Limitaciones conocidas

- El contenido de los quiz y diálogos es de uso educativo y no está permitida su venta. Cada contenido vertido aquí es revisado con el currículo vigente antes de usarse en clase.
- La insignia de capítulo aparece en el diagrama, pero, aún no está implementada.
- El progreso se guarda solo en el navegador donde se juega; no se sincroniza entre dispositivos.

## Créditos

Modelos 3D de la célula, el ADN y la mitocondria de: elaboración propia.
Autor: César Luis Camba Martínez.
