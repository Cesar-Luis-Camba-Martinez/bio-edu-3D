package bio;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

/** Genera modulos/catalogo.json con el contenido de los cuatro módulos en 3D. Requiere Java 17 o superior. */
public class CatalogoModelos {

    record Parte(String id, String nombre, String descripcion) {}
    record Modulo(String id, String titulo, String curriculo, List<Parte> partes) {}

    static final List<Modulo> MODULOS = List.of(
        new Modulo("celula", "Célula animal", "Teoría celular: estructura de la célula eucariota", List.of(
            new Parte("membrana", "Membrana plasmática", "Separa el interior de la célula del exterior y regula el paso de sustancias."),
            new Parte("nucleo", "Núcleo", "Guarda el ADN y controla las actividades de la célula."),
            new Parte("mitocondria", "Mitocondria", "Realiza la respiración celular y produce ATP."),
            new Parte("reticulo", "Retículo endoplasmático", "Fabrica, modifica y transporta proteínas y lípidos."),
            new Parte("ribosoma", "Ribosomas", "Sintetizan proteínas siguiendo las instrucciones del ARN."))),
        new Modulo("adn", "Doble hélice del ADN", "Genética y herencia: estructura del ADN", List.of(
            new Parte("hebra-1", "Hebra 1", "Cadena de nucleótidos con azúcar y fosfato en su esqueleto."),
            new Parte("hebra-2", "Hebra 2", "Cadena complementaria que se enrolla junto a la primera."),
            new Parte("pares-bases", "Pares de bases", "La adenina se une con la timina y la guanina con la citosina."))),
        new Modulo("mitocondria", "Mitocondria", "Energía en las células: respiración celular", List.of(
            new Parte("membrana-externa", "Membrana externa", "Envuelve la mitocondria y deja pasar moléculas pequeñas."),
            new Parte("membrana-interna", "Membrana interna", "Contiene las proteínas de la cadena respiratoria."),
            new Parte("cristas", "Crestas", "Pliegues de la membrana interna que aumentan la superficie."),
            new Parte("matriz", "Matriz", "Espacio interno donde ocurre el ciclo de Krebs."))),
        new Modulo("microorganismos", "Bacteria y virus", "Estructura de los microorganismos", List.of(
            new Parte("bacteria", "Bacteria", "Célula procariota, sin núcleo delimitado por membrana."),
            new Parte("flagelo", "Flagelo", "Filamento que permite el movimiento de algunas bacterias."),
            new Parte("capside", "Cápside", "Cubierta proteica que protege el material genético del virus."),
            new Parte("espigas", "Espigas", "Proteínas que el virus usa para unirse a las células huésped."))),
        new Modulo("cloroplasto", "Cloroplasto", "Nutrición en las plantas: fotosíntesis", List.of(
            new Parte("membrana-externa", "Membrana externa", "Envuelve el cloroplasto y regula el paso de sustancias."),
            new Parte("membrana-interna", "Membrana interna", "Rodea el estroma y controla el intercambio con el citoplasma."),
            new Parte("estroma", "Estroma", "Líquido interno donde ocurre la fase oscura de la fotosíntesis."),
            new Parte("tilacoide", "Tilacoide", "Sacos aplanados donde se capta la luz y se produce ATP."))),
        new Modulo("neurona", "Neurona", "Sistema nervioso: transmisión del impulso nervioso", List.of(
            new Parte("soma", "Soma", "Cuerpo celular que contiene el núcleo y recibe señales."),
            new Parte("dendrita", "Dendritas", "Prolongaciones que reciben impulsos de otras neuronas."),
            new Parte("axon", "Axón", "Prolongación que conduce el impulso eléctrico hacia otras células."),
            new Parte("mielina", "Vaina de mielina", "Capa aislante que acelera la transmisión del impulso."),
            new Parte("nodo-ranvier", "Nodos de Ranvier", "Huecos entre segmentos de mielina donde el impulso se regenera."),
            new Parte("terminal", "Terminal axónica", "Extremo que libera neurotransmisores hacia la siguiente célula."))));
    
    public static void main(String[] args) throws IOException {
        Path salida = Paths.get(args.length > 0 ? args[0] : "modulos/catalogo.json");
        Files.createDirectories(salida.toAbsolutePath().getParent());
        Files.writeString(salida, toJson());
        System.out.println("Catálogo generado: " + salida);
    }

    static String toJson() {
        StringBuilder sb = new StringBuilder("{\n  \"modulos\": [\n");
        for (int m = 0; m < MODULOS.size(); m++) {
            Modulo mod = MODULOS.get(m);
            sb.append("    {\n")
              .append("      \"id\": \"").append(mod.id()).append("\",\n")
              .append("      \"titulo\": \"").append(esc(mod.titulo())).append("\",\n")
              .append("      \"curriculo\": \"").append(esc(mod.curriculo())).append("\",\n")
              .append("      \"partes\": [\n");
            for (int p = 0; p < mod.partes().size(); p++) {
                Parte parte = mod.partes().get(p);
                sb.append("        {\"id\": \"").append(parte.id())
                  .append("\", \"nombre\": \"").append(esc(parte.nombre()))
                  .append("\", \"descripcion\": \"").append(esc(parte.descripcion())).append("\"}");
                sb.append(p < mod.partes().size() - 1 ? ",\n" : "\n");
            }
            sb.append("      ]\n    }").append(m < MODULOS.size() - 1 ? ",\n" : "\n");
        }
        return sb.append("  ]\n}\n").toString();
    }

    static String esc(String s) {
        return s.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
