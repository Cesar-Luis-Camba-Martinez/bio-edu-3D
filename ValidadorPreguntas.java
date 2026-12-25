import java.util.List;

/**
 * Valida el banco de preguntas de Bio Edu 3D antes de publicarlo.
 * Comprueba que cada pregunta tenga opciones y que la respuesta
 * correcta esté dentro del rango de opciones.
 *
 * Compilar y ejecutar:
 *   javac ValidadorPreguntas.java && java ValidadorPreguntas
 */
public class ValidadorPreguntas {

    record Pregunta(String texto, List<String> opciones, int correcta) {}

    public static void main(String[] args) {
        List<Pregunta> banco = List.of(
            new Pregunta("¿Qué organelo produce la mayor parte de la energía en la célula?",
                List.of("Núcleo", "Mitocondria", "Ribosoma", "Vacuola"), 1),
            new Pregunta("¿Qué estructura diferencia a la célula vegetal de la animal?",
                List.of("Membrana plasmática", "Núcleo", "Pared celular", "Citoplasma"), 2),
            new Pregunta("En la molécula de ADN, ¿con qué base se une la adenina?",
                List.of("Citosina", "Guanina", "Timina", "Adenina"), 2),
            new Pregunta("¿Qué tipo de célula no tiene núcleo definido?",
                List.of("Eucariota", "Procariota", "Animal", "Vegetal"), 1)
        );

        int errores = 0;
        for (int i = 0; i < banco.size(); i++) {
            Pregunta p = banco.get(i);
            if (p.texto().isBlank() || p.opciones().size() < 2) {
                System.out.println("Pregunta " + (i + 1) + ": formato incompleto");
                errores++;
            } else if (p.correcta() < 0 || p.correcta() >= p.opciones().size()) {
                System.out.println("Pregunta " + (i + 1) + ": índice de respuesta fuera de rango");
                errores++;
            }
        }
        System.out.println(errores == 0
            ? "Banco válido: " + banco.size() + " preguntas."
            : "Se encontraron " + errores + " errores.");
    }
}
