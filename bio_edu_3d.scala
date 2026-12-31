package bioedu3d

final case class Vec3Meters(x: Double, y: Double, z: Double):
  def toModelViewerAttr: String = s"${x}m ${y}m ${z}m"

final case class Hotspot3D(
  slot: String,
  titulo: String,
  descripcion: String,
  posicion: Vec3Meters,
  normal: Vec3Meters
)

final case class Visor3D(
  id: String,
  vistaId: String,
  viewerId: String,
  titulo: String,
  modeloGlb: String,
  poster: String,
  hotspots: List[Hotspot3D]
)

final case class PreguntaQuiz(
  enunciado: String,
  opciones: Vector[String],
  respuestaCorrecta: Int,
  explicacion: String
):
  require(opciones.size >= 2, "Cada pregunta requiere al menos 2 opciones")
  require(opciones.indices.contains(respuestaCorrecta), "Índice de respuesta fuera de rango")

final case class LeccionBio(
  id: String,
  titulo: String,
  dialogo: List[(String, String)],
  preguntas: Vector[PreguntaQuiz]
)

final case class CapituloBio(
  id: String,
  titulo: String,
  icono: String,
  colorHex: String,
  lecciones: List[LeccionBio]
)

final case class ReglasJuego(
  xpPorNivel: Int = 100,
  xpPorPregunta: Int = 10,
  bonoVidaXp: Int = 2,
  vidasMax: Int = 3,
  bonoLeccionXp: Int = 20,
  xpPorPractica: Int = 5,
  perdidaFuerzaPorDia: Int = 15,
  metaDiariaXp: Int = 30,
  diasParaProtector: Int = 7,
  maxProtectores: Int = 2,
  claveStorage: String = "bioquest_1bgu"
)

object CatalogoBioEdu3D:
  val reglas: ReglasJuego = ReglasJuego()

  val visores: List[Visor3D] = List(
    Visor3D(
      id = "celula",
      vistaId = "vista-celula",
      viewerId = "viewer-celula",
      titulo = "Modelo 3D: Partes de la célula animal",
      modeloGlb = "celula_animal.glb",
      poster = "poster.webp",
      hotspots = List(
        Hotspot3D(
          slot = "hotspot-1",
          titulo = "1. Núcleo.",
          descripcion = "Centro de control que contiene el ADN y dirige las actividades celulares.",
          posicion = Vec3Meters(0.09524350999385289, 25.537459693699407, 5.254281502111153),
          normal = Vec3Meters(0.04749751799875829, 0.10030040461661426, 0.9938228285855086)
        )
      )
    ),
    Visor3D(
      id = "celula-vegetal",
      vistaId = "vista-celula-vegetal",
      viewerId = "viewer-vegetal",
      titulo = "Modelo 3D: Partes de la célula vegetal",
      modeloGlb = "celula_vegetal.glb",
      poster = "poster-celula-vegetal.webp",
      hotspots = Nil
    ),
    Visor3D(
      id = "adn",
      vistaId = "vista-adn",
      viewerId = "viewer-adn",
      titulo = "Modelo 3D: La doble hélice del ADN",
      modeloGlb = "ADN.glb",
      poster = "poster-1.webp",
      hotspots = Nil
    ),
    Visor3D(
      id = "mito",
      vistaId = "vista-mito",
      viewerId = "viewer-mito",
      titulo = "Modelo 3D: Partes de la mitocondria",
      modeloGlb = "mitocondrias.glb",
      poster = "poster-mitocondria.webp",
      hotspots = Nil
    )
  )

  def xpMaximoLeccion(leccion: LeccionBio, r: ReglasJuego = reglas): Int =
    leccion.preguntas.size * r.xpPorPregunta + r.vidasMax * r.bonoVidaXp + r.bonoLeccionXp

  def calcularFortaleza(diasDesdeUltimaPractica: Int, r: ReglasJuego = reglas): Int =
    math.max(0, 100 - r.perdidaFuerzaPorDia * math.max(0, diasDesdeUltimaPractica))

  def aprobarQuiz(aciertos: Int, total: Int): Boolean =
    total > 0 && (aciertos.toDouble / total.toDouble) >= 0.6