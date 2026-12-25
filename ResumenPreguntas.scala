/**
 * Genera un resumen de las preguntas de Bio Edu 3D: cuántas hay,
 * cuántas respuestas correctas corresponden a cada opción y cuántas
 * tienen la respuesta en la posición indicada.
 *
 * Ejecutar con: scala ResumenPreguntas.scala
 */
object ResumenPreguntas {

  final case class Pregunta(texto: String, opciones: Seq[String], correcta: Int)

  def main(args: Array[String]): Unit = {
    val banco = Seq(
      Pregunta("¿Qué organelo produce la mayor parte de la energía?", Seq("Núcleo", "Mitocondria", "Ribosoma", "Vacuola"), 1),
      Pregunta("¿Qué estructura diferencia a la célula vegetal?", Seq("Membrana plasmática", "Núcleo", "Pared celular", "Citoplasma"), 2),
      Pregunta("En el ADN, ¿con qué base se une la adenina?", Seq("Citosina", "Guanina", "Timina", "Adenina"), 2),
      Pregunta("¿Qué célula no tiene núcleo definido?", Seq("Eucariota", "Procariota", "Animal", "Vegetal"), 1)
    )

    println(s"Total de preguntas: ${banco.size}")

    val porPosicion = banco.groupBy(_.correcta).view.mapValues(_.size).toMap
    (0 to 3).foreach { pos =>
      println(s"Respuesta correcta en posición ${pos + 1}: ${porPosicion.getOrElse(pos, 0)}")
    }

    val promedioOpciones = banco.map(_.opciones.size).sum.toDouble / banco.size
    println(f"Promedio de opciones por pregunta: $promedioOpciones%.1f")
  }
}

ResumenPreguntas.main(Array())
