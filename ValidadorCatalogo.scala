package bio

import java.nio.file.{Files, Paths}
import java.nio.charset.StandardCharsets

/** Comprueba que modulos/catalogo.json incluya los módulos y partes exigidos. Requiere Scala 2.13. */
object ValidadorCatalogo {

  final case class Requisito(modulo: String, partes: Seq[String])

  val requisitos: Seq[Requisito] = Seq(
    Requisito("celula", Seq("membrana", "nucleo", "mitocondria", "reticulo", "ribosoma")),
    Requisito("adn", Seq("hebra-1", "hebra-2", "pares-bases")),
    Requisito("mitocondria", Seq("membrana-externa", "membrana-interna", "cristas", "matriz")),
    Requisito("microorganismos", Seq("bacteria", "flagelo", "capside", "espigas")),
    Requisito("cloroplasto", Seq("membrana-externa", "membrana-interna", "estroma", "tilacoide")),
    Requisito("neurona", Seq("soma", "dendrita", "axon", "mielina", "nodo-ranvier", "terminal"))
  )

  // Devuelve solo el texto del módulo indicado, desde su cabecera hasta el siguiente módulo.
  def bloque(texto: String, modulo: String): Option[String] = {
    val cabecera = "      \"id\": \"" + modulo + "\",\n"
    val inicio = texto.indexOf(cabecera)
    if (inicio < 0) None
    else {
      val fin = texto.indexOf("      \"id\": \"", inicio + cabecera.length)
      Some(if (fin < 0) texto.substring(inicio) else texto.substring(inicio, fin))
    }
  }

  def main(args: Array[String]): Unit = {
    val ruta = Paths.get(if (args.nonEmpty) args(0) else "modulos/catalogo.json")
    if (!Files.exists(ruta)) {
      System.err.println(s"No existe $ruta. Ejecute primero el generador Java.")
      sys.exit(2)
    }
    val texto = new String(Files.readAllBytes(ruta), StandardCharsets.UTF_8)

    val errores = requisitos.flatMap { r =>
      bloque(texto, r.modulo) match {
        case None =>
          List(s"Falta el módulo ${r.modulo}")
        case Some(b) =>
          r.partes
            .filterNot(p => b.contains("{\"id\": \"" + p + "\""))
            .map(p => s"Módulo ${r.modulo}: falta la parte $p")
      }
    }

    if (errores.isEmpty)
      println(s"Catálogo válido: ${requisitos.size} módulos con todas sus partes.")
    else {
      errores.foreach(System.err.println)
      sys.exit(1)
    }
  }
}
