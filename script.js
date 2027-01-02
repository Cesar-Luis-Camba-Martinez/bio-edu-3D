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
          { p: "Según la teoría celular, ¿de dónde proviene una célula nueva?", o: ["De la generación espontánea", "De otra célula preexistente", "Del núcleo solamente"], r: 1, exp: "Las células se originan por división de células previas." },
          { p: "¿Qué postulado completa la teoría celular moderna?", o: ["La herencia se transmite en proteínas", "La célula es la unidad funcional y genética", "Todos los tejidos carecen de ADN"], r: 1, exp: "En la célula ocurren las reacciones metabólicas y se aloja el material hereditario." },
          { p: "¿Qué tipo de organismo consta de una sola célula?", o: ["Pluricelular", "Unicelular", "Colonial"], r: 1, exp: "Los organismos unicelulares realizan todas sus funciones vitales en una célula." }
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
          { p: "¿Qué proceso libera energía a partir de la glucosa?", o: ["Fotosíntesis", "Respiración celular", "Digestión"], r: 1, exp: "La respiración celular oxida la glucosa para obtener ATP." },
          { p: "¿Cómo se llaman los pliegues de la membrana mitocondrial interna?", o: ["Tilacoides", "Crestas", "Cisternas"], r: 1, exp: "Las crestas amplían la superficie para la cadena respiratoria y la ATP sintasa." },
          { p: "¿Qué característica singular posee la mitocondria?", o: ["Tiene ADN propio", "Carece de membranas", "Solo existe en bacterias"], r: 0, exp: "El ADN mitocondrial codifica parte de sus proteínas y ribosomas." }
        ]
      },
      {
        id: "membrana", titulo: "Membrana plasmática",
        dialogo: [
          ["Ana", "La membrana plasmática rodea a la célula y controla qué entra y qué sale."],
          ["Diego", "¿De qué está hecha?"],
          ["Ana", "De una bicapa de fosfolípidos con proteínas incrustadas."]
        ],
        preguntas: [
          { p: "¿Qué tipo de transporte no requiere gasto de energía?", o: ["Transporte activo", "Difusión simple", "Bomba de sodio y potasio"], r: 1, exp: "La difusión simple ocurre a favor del gradiente y no consume ATP." },
          { p: "¿Qué componente forma la base estructural de la membrana?", o: ["Proteínas globulares", "Fosfolípidos en bicapa", "Almidón"], r: 1, exp: "La bicapa lipídica es la base de la membrana plasmática." },
          { p: "¿Qué propiedad describe la regulación selectiva de la membrana?", o: ["Permeabilidad selectiva", "Rigidez absoluta", "Solubilidad total"], r: 0, exp: "Permite el paso de ciertas moléculas y restringe otras." },
          { p: "¿Cómo se comportan las colas de los fosfolípidos frente al agua?", o: ["Hidrofílicas", "Hidrófobas", "Solubles"], r: 1, exp: "Las colas hidrofóbicas quedan hacia el interior de la bicapa." }
        ]
      },
      {
        id: "nucleo-ribosomas", titulo: "Núcleo y ribosomas",
        dialogo: [
          ["Ana", "El núcleo guarda el ADN y dirige las actividades de la célula."],
          ["Diego", "¿Y los ribosomas?"],
          ["Ana", "Fabrican proteínas leyendo la información del ARN mensajero."]
        ],
        preguntas: [
          { p: "¿Dónde se sintetizan las proteínas?", o: ["En los ribosomas", "En el núcleo", "En los lisosomas"], r: 0, exp: "Los ribosomas leen el ARN mensajero y unen los aminoácidos." },
          { p: "¿Qué organelo carece de membrana?", o: ["Retículo endoplásmico", "Ribosoma", "Aparato de Golgi"], r: 1, exp: "Los ribosomas están formados por ARN ribosómico y proteínas, sin membrana." },
          { p: "¿Qué estructura nuclear ensambla subunidades ribosómicas?", o: ["Nucléolo", "Centriolo", "Vacuola"], r: 0, exp: "El nucléolo sintetiza y ensambla ARN ribosómico." },
          { p: "¿Qué controla el intercambio entre el núcleo y el citoplasma?", o: ["Los poros nucleares", "Las crestas", "La pared celular"], r: 0, exp: "Los poros nucleares regulan el paso de ARN y proteínas." }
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
          { p: "¿Qué forma tiene la molécula de ADN?", o: ["Doble hélice", "Triángulo", "Anillo plano"], r: 0, exp: "Watson y Crick describieron la doble hélice." },
          { p: "¿Con qué base se empareja la adenina en el ADN?", o: ["Timina", "Uracilo", "Guanina"], r: 0, exp: "En el ADN, A se une con T y C se une con G." },
          { p: "¿Qué unidad química forma las cadenas del ADN?", o: ["Nucleótidos", "Monosacáridos", "Ácidos grasos"], r: 0, exp: "Cada nucleótido consta de grupo fosfato, desoxirribosa y base nitrogenada." }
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
          { p: "¿Qué describe el genotipo?", o: ["La combinación de alelos de un individuo", "El color de la piel", "El tamaño de la célula"], r: 0, exp: "El genotipo es la constitución genética del individuo." },
          { p: "¿Qué es el fenotipo?", o: ["La expresión observable de un rasgo", "El número de cromosomas", "La secuencia del ARN"], r: 0, exp: "El fenotipo resulta del genotipo y su interacción ambiental." },
          { p: "¿Cómo se llama un individuo con dos alelos iguales para un gen?", o: ["Homocigoto", "Heterocigoto", "Haploide"], r: 0, exp: "Homocigoto indica alelos idénticos (AA o aa)." }
        ]
      },
      {
        id: "leyes-mendel", titulo: "Leyes de Mendel",
        dialogo: [
          ["Ana", "Mendel cruzó plantas de guisante y descubrió patrones de herencia."],
          ["Diego", "¿Qué observó en la primera generación?"],
          ["Ana", "Que todos los descendientes mostraban el rasgo dominante."]
        ],
        preguntas: [
          { p: "¿Qué tipo de cruce estudia la herencia de un solo carácter?", o: ["Monohíbrido", "Trihíbrido", "Recíproco"], r: 0, exp: "El cruce monohíbrido sigue un solo carácter." },
          { p: "¿Qué alelo se manifiesta en el fenotipo cuando hay uno dominante y uno recesivo?", o: ["El recesivo", "El dominante", "Ninguno de los dos"], r: 1, exp: "El alelo dominante se expresa aunque esté en un solo ejemplar." },
          { p: "¿Qué proporción fenotípica típica aparece en la F2 de un cruce Aa × Aa?", o: ["3:1", "1:1", "2:2"], r: 0, exp: "Tres descendientes muestran el rasgo dominante por cada uno recesivo." },
          { p: "¿Qué establece la ley de segregación?", o: ["Los alelos se separan al formarse los gametos", "Los genes nunca cambian", "Solo heredan las hembras"], r: 0, exp: "Cada gameto recibe solo uno de los dos alelos del progenitor." }
        ]
      },
      {
        id: "mutaciones", titulo: "Mutaciones",
        dialogo: [
          ["Ana", "Una mutación es un cambio en la secuencia de ADN."],
          ["Diego", "¿Todas las mutaciones son dañinas?"],
          ["Ana", "No. Algunas no tienen efecto y otras pueden ser beneficiosas."]
        ],
        preguntas: [
          { p: "¿Qué es una mutación?", o: ["Un cambio en la secuencia de ADN", "La división celular normal", "La unión de dos células"], r: 0, exp: "Las mutaciones alteran la información genética y se heredan si afectan a los gametos." },
          { p: "¿Qué agente puede aumentar la frecuencia de mutaciones?", o: ["Radiación ultravioleta", "El agua potable", "El oxígeno del aire"], r: 0, exp: "La radiación UV puede dañar el ADN y provocar mutaciones." },
          { p: "¿Qué mutaciones pueden transmitirse a la descendencia?", o: ["Las germinales", "Solo las somáticas", "Ninguna"], r: 0, exp: "Las mutaciones en células germinales pasan a los gametos." },
          { p: "¿Qué papel evolutivo cumplen las mutaciones?", o: ["Generan nueva variabilidad genética", "Eliminan toda selección", "Impiden la adaptación"], r: 0, exp: "Introducen alelos nuevos sobre los que puede actuar la evolución." }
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
          { p: "¿Qué es una adaptación?", o: ["Un rasgo que aumenta la probabilidad de sobrevivir en un ambiente", "Un cambio de color temporal", "Una enfermedad hereditaria"], r: 0, exp: "Las adaptaciones son rasgos heredables útiles para sobrevivir." },
          { p: "¿Qué condición es necesaria para que actúe la selección natural?", o: ["Variación heredable entre individuos", "Ausencia de reproducción", "Ambiente idéntico eterno"], r: 0, exp: "Sin diferencias heredables no hay selección diferencial." },
          { p: "¿Qué mide principalmente el éxito evolutivo?", o: ["La reproducción diferencial", "La fuerza física aislada", "La longevidad sin crías"], r: 0, exp: "Aporta más genes a la siguiente generación quien deja más descendencia fértil." }
        ]
      },
      {
        id: "deriva", titulo: "Deriva genética",
        dialogo: [
          ["Ana", "En poblaciones pequeñas, el azar puede cambiar la frecuencia de los alelos."],
          ["Diego", "¿Eso también es evolución?"],
          ["Ana", "Sí. Cualquier cambio en las frecuencias génicas de una población es evolución, aunque no haya selección."]
        ],
        preguntas: [
          { p: "¿Qué factor cambia las frecuencias alélicas al azar?", o: ["La deriva genética", "La mutación dirigida", "La fotosíntesis"], r: 0, exp: "La deriva genética es más intensa en poblaciones pequeñas." },
          { p: "¿Qué es una población?", o: ["Un grupo de individuos de la misma especie que se reproducen entre sí", "Un conjunto de especies de un mismo lugar", "Un solo organismo con muchas células"], r: 0, exp: "Una población reúne individuos de la misma especie en un área determinada." },
          { p: "¿Qué evento reduce drásticamente el tamaño poblacional?", o: ["Cuello de botella", "Migración constante", "Mutación nula"], r: 0, exp: "Un cuello de botella intensifica el azar en la supervivencia de alelos." },
          { p: "¿Qué ocurre cuando un pequeño grupo coloniza un nuevo lugar?", o: ["Efecto fundador", "Selección estabilizadora", "Poliploidía"], r: 0, exp: "El efecto fundador fija las frecuencias alélicas de los colonizadores." }
        ]
      },
      {
        id: "especiacion", titulo: "Especiación",
        dialogo: [
          ["Ana", "Cuando dos poblaciones se separan y dejan de cruzarse, pueden formar especies distintas."],
          ["Diego", "¿Qué tipo de separación es esa?"],
          ["Ana", "Si hay una barrera geográfica, hablamos de especiación alopátrica."]
        ],
        preguntas: [
          { p: "¿Qué es la especiación?", o: ["La formación de una nueva especie", "La desaparición de un ecosistema", "El aumento del tamaño corporal"], r: 0, exp: "La especiación ocurre cuando se interrumpe el flujo génico entre poblaciones." },
          { p: "¿Qué tipo de especiación se debe a una barrera geográfica?", o: ["Alopátrica", "Simpátrica", "Poliploide"], r: 0, exp: "En la especiación alopátrica, un río o una montaña separan a las poblaciones." },
          { p: "¿Qué impide el intercambio de genes entre especies consolidadas?", o: ["Aislamiento reproductivo", "Competencia por luz", "Cambio de estación"], r: 0, exp: "El aislamiento reproductivo mantiene separadas las reservas génicas." },
          { p: "¿Qué ocurre si hay especiación simpátrica?", o: ["Surge sin aislamiento geográfico", "Solo ocurre en virus", "Elimina los cromosomas"], r: 0, exp: "Ocurre dentro de la misma área geográfica por divergencia ecológica o genética." }
        ]
      },
      {
        id: "evidencias", titulo: "Evidencias de la evolución",
        dialogo: [
          ["Ana", "Los fósiles, la anatomía comparada y el ADN muestran el parentesco entre especies."],
          ["Diego", "¿Qué son las estructuras homólogas?"],
          ["Ana", "Órganos con el mismo origen embrionario, aunque cumplan funciones distintas, como el ala de un ave y la mano humana."]
        ],
        preguntas: [
          { p: "¿Qué evidencia muestra el parentesco evolutivo entre especies?", o: ["La anatomía comparada", "El color del pelaje", "La temperatura corporal"], r: 0, exp: "Las estructuras homólogas revelan un ancestro común." },
          { p: "¿Qué tipo de estructura es el ala de un murciélago frente a la mano humana?", o: ["Homóloga", "Análoga", "Vestigial siempre"], r: 0, exp: "Tienen el mismo origen embrionario, aunque cumplen funciones distintas." },
          { p: "¿Qué son las estructuras análogas?", o: ["Similares por función pero sin ancestro cercano común", "Restos embrionarios inactivos", "Copias exactas de ADN"], r: 0, exp: "Reflejan evolución convergente ante presiones ambientales parecidas." },
          { p: "¿Qué aportan los fósiles a la biología evolutiva?", o: ["Registro cronológico de formas pasadas", "Secuencias de ARN vivo", "Pruebas de generación espontánea"], r: 0, exp: "Permiten observar transiciones morfológicas a lo largo del tiempo." }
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
          { p: "¿Qué estudia la microbiología?", o: ["Grandes mamíferos", "Microorganismos", "Fisiología vegetal"], r: 1, exp: "Estudia bacterias, hongos, virus y otros microorganismos." },
          { p: "¿Cuál es el nivel más simple con propiedades biológicas?", o: ["La célula", "El átomo", "El ecosistema"], r: 0, exp: "La célula es la mínima unidad capaz de vida independiente." },
          { p: "¿Qué nivel reúne a distintas poblaciones interactuando?", o: ["Comunidad", "Tejido", "Orgánulo"], r: 0, exp: "La comunidad biológica integra poblaciones de diferentes especies." }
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
          { p: "Los virus, ¿son células?", o: ["Sí, siempre", "No, no tienen estructura celular", "Solo los virus gigantes"], r: 1, exp: "Los virus no tienen estructura celular y necesitan una célula huésped." },
          { p: "¿Qué tipo celular tienen las bacterias?", o: ["Procariota", "Eucariota vegetal", "Fúngica multicelular"], r: 0, exp: "Las bacterias carecen de núcleo delimitado por membrana." },
          { p: "¿Qué función ecológica cumplen muchos microorganismos?", o: ["Descomposición y reciclaje de nutrientes", "Formación de rocas ígneas", "Fijación de luz sin clorofila"], r: 0, exp: "Degradan materia orgánica y devuelven nutrientes al medio." }
        ]
      },
      {
        id: "tejidos", titulo: "Tejidos animales",
        dialogo: [
          ["Ana", "Un tejido es un conjunto de células con una función común."],
          ["Diego", "¿Cuántos tipos básicos hay en los animales?"],
          ["Ana", "Cuatro: epitelial, conectivo, muscular y nervioso."]
        ],
        preguntas: [
          { p: "¿Qué tejido recubre superficies y cavidades del cuerpo?", o: ["Epitelial", "Muscular", "Nervioso"], r: 0, exp: "El tejido epitelial protege y recubre superficies." },
          { p: "¿Qué tejido transmite impulsos eléctricos?", o: ["Conectivo", "Nervioso", "Epitelial"], r: 1, exp: "Las neuronas forman el tejido nervioso." },
          { p: "¿A qué tejido pertenecen la sangre y el hueso?", o: ["Conectivo", "Epitelial", "Muscular"], r: 0, exp: "El tejido conectivo brinda soporte, unión y transporte." },
          { p: "¿Qué caracteriza al tejido muscular?", o: ["Capacidad de contracción", "Matriz mineralizada", "Conducción sináptica"], r: 0, exp: "Sus fibras generan movimiento y fuerza." }
        ]
      },
      {
        id: "organos-sistemas", titulo: "Órganos y sistemas",
        dialogo: [
          ["Ana", "Varios órganos que trabajan juntos forman un sistema."],
          ["Diego", "¿Me das un ejemplo?"],
          ["Ana", "El sistema digestivo: boca, esófago, estómago e intestinos."]
        ],
        preguntas: [
          { p: "¿Qué forman varios órganos que trabajan juntos?", o: ["Un sistema", "Una molécula", "Un tejido"], r: 0, exp: "Un sistema agrupa órganos con una función común." },
          { p: "¿Cuál de estos es un órgano?", o: ["El corazón", "La glucosa", "La queratina"], r: 0, exp: "El corazón está formado por varios tejidos que cumplen una función." },
          { p: "¿Qué sistema transporta gases y nutrientes por el cuerpo?", o: ["Circulatorio", "Tegumentario", "Óseo"], r: 0, exp: "El sistema circulatorio impulsa la sangre mediante el corazón y vasos." },
          { p: "¿Qué mantiene el equilibrio interno del organismo?", o: ["La homeostasis", "La entropía", "La difusión pasiva"], r: 0, exp: "Los sistemas coordinan variables como temperatura y pH." }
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
          { p: "¿En qué organelo ocurre la fotosíntesis?", o: ["Mitocondria", "Cloroplasto", "Lisosoma"], r: 1, exp: "Los cloroplastos contienen clorofila, que capta la luz." },
          { p: "¿Qué tipo de energía convierte la fotosíntesis?", o: ["Lumínica en química", "Térmica en nuclear", "Cinética en eléctrica"], r: 0, exp: "Almacena energía en enlaces de glucosa." },
          { p: "¿Qué compuesto inorgánico aporta el carbono de la glucosa?", o: ["CO2", "O2", "H2O"], r: 0, exp: "El dióxido de carbono se fija en el ciclo de Calvin." }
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
          { p: "¿Dónde ocurre la fase oscura de la fotosíntesis?", o: ["En el estroma", "En el núcleo", "En los ribosomas"], r: 0, exp: "En el estroma se fija el carbono para formar azúcares." },
          { p: "¿Qué pigmento absorbe principalmente luz azul y roja?", o: ["Clorofila", "Hemoglobina", "Melanina"], r: 0, exp: "La clorofila refleja el verde y capta longitudes útiles." },
          { p: "¿Cómo se llama una pila de tilacoides?", o: ["Grana", "Matriz", "Axón"], r: 0, exp: "Cada grana agrupa tilacoides interconectados." }
        ]
      },
      {
        id: "respiracion", titulo: "Respiración celular",
        dialogo: [
          ["Ana", "La respiración celular transforma la glucosa en energía utilizable."],
          ["Diego", "¿Dónde ocurre?"],
          ["Ana", "La glucólisis ocurre en el citoplasma y el resto en la mitocondria, si hay oxígeno."]
        ],
        preguntas: [
          { p: "¿Qué molécula se oxida durante la respiración celular?", o: ["La glucosa", "El oxígeno", "El agua"], r: 0, exp: "La glucosa se degrada para liberar energía." },
          { p: "¿Qué gas se consume en la respiración aerobia?", o: ["Oxígeno", "Dióxido de carbono", "Nitrógeno"], r: 0, exp: "El oxígeno es el aceptor final de electrones en la cadena respiratoria." },
          { p: "¿Dónde comienza la glucólisis?", o: ["En el citoplasma", "En la membrana nuclear", "En el tilacoide"], r: 0, exp: "La glucólisis divide la glucosa en el citosol." },
          { p: "¿Qué productos finales típicos genera la respiración aerobia?", o: ["CO2, agua y ATP", "Almidón y luz", "ADN y urea"], r: 0, exp: "La oxidación completa libera CO2 y agua con alto rendimiento de ATP." }
        ]
      },
      {
        id: "heterotrofos", titulo: "Nutrición heterótrofa",
        dialogo: [
          ["Ana", "Los animales no fabrican su alimento, por eso son heterótrofos."],
          ["Diego", "¿Y los hongos?"],
          ["Ana", "También son heterótrofos. Digieren su alimento fuera del cuerpo y luego absorben los nutrientes."]
        ],
        preguntas: [
          { p: "¿Qué significa heterótrofo?", o: ["Que obtiene su alimento de otros seres vivos", "Que fabrica su propio alimento", "Que vive en el agua"], r: 0, exp: "Los heterótrofos dependen de materia orgánica ya elaborada." },
          { p: "¿Qué tipo de digestión realizan los hongos?", o: ["Extracelular", "Intracelular solamente", "Ninguna"], r: 0, exp: "Liberan enzimas al medio y después absorben las moléculas simples." },
          { p: "¿Qué grupo de heterótrofos ingiere alimento y lo digiere internamente?", o: ["Animales", "Cianobacterias", "Helechos"], r: 0, exp: "La mayoría de animales presentan digestión interna." },
          { p: "¿Qué biomoléculas aportan energía rápida en la dieta?", o: ["Carbohidratos", "Celulosa no digerible", "Sales minerales"], r: 0, exp: "Los glúcidos simples se movilizan con rapidez para obtener ATP." }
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
          { p: "¿Qué función cumple la vaina de mielina?", o: ["Acelerar la transmisión del impulso", "Producir ATP", "Almacenar ADN"], r: 0, exp: "La mielina aísla el axón y permite un impulso más rápido." },
          { p: "¿Por dónde suele viajar el impulso de salida de la neurona?", o: ["Por el axón", "Por el núcleo", "Por los ribosomas"], r: 0, exp: "El axón conduce el potencial de acción hacia la sinapsis." },
          { p: "¿Qué parte contiene el núcleo y la mayor parte del citoplasma?", o: ["Soma o cuerpo celular", "Botón terminal", "Nódulo"], r: 0, exp: "El soma integra señales y mantiene el metabolismo neuronal." }
        ]
      },
      {
        id: "sinapsis", titulo: "La sinapsis",
        dialogo: [
          ["Ana", "Entre dos neuronas hay un espacio llamado sinapsis."],
          ["Diego", "¿Cómo pasa el impulso de una a otra?"],
          ["Ana", "Mediante neurotransmisores que se liberan desde la terminal axónica."]
        ],
        preguntas: [
          { p: "¿Qué espacio separa dos neuronas en una sinapsis?", o: ["Hendidura sináptica", "Vaina de mielina", "Nodo de Ranvier"], r: 0, exp: "La hendidura sináptica es el espacio donde actúan los neurotransmisores." },
          { p: "¿Qué sustancia transmite el impulso en la sinapsis química?", o: ["Neurotransmisores", "ADN", "Hemoglobina"], r: 0, exp: "Los neurotransmisores se unen a receptores de la neurona siguiente." },
          { p: "¿Dónde se unen los neurotransmisores?", o: ["En receptores postsinápticos", "En la membrana nuclear", "En la pared celular"], r: 0, exp: "La unión abre canales y modifica el potencial de la neurona receptora." },
          { p: "¿Qué elemento libera la neurona presináptica?", o: ["Vesículas con neurotransmisores", "Glóbulos rojos", "Cloroplastos"], r: 0, exp: "Las vesículas se fusionan con la membrana y vierten su contenido." }
        ]
      },
      {
        id: "sistema-central", titulo: "Sistema nervioso central",
        dialogo: [
          ["Ana", "El sistema nervioso se divide en central y periférico."],
          ["Diego", "¿Qué forma el sistema central?"],
          ["Ana", "El encéfalo y la médula espinal."]
        ],
        preguntas: [
          { p: "¿Qué órganos forman el sistema nervioso central?", o: ["Encéfalo y médula espinal", "Nervios craneales y espinales", "Ganglios y nervios"], r: 0, exp: "El sistema central integra la información; los nervios forman el sistema periférico." },
          { p: "¿Qué parte del encéfalo coordina los movimientos y mantiene el equilibrio?", o: ["Cerebelo", "Bulbo raquídeo", "Hipotálamo"], r: 0, exp: "El cerebelo coordina el movimiento voluntario y ayuda a mantener el equilibrio." },
          { p: "¿Qué protege al sistema nervioso central?", o: ["Cráneo, vértebras y meninges", "Cartílago elástico", "Solo la epidermis"], r: 0, exp: "Las estructuras óseas y las meninges amortiguan impactos." },
          { p: "¿Qué controla funciones involuntarias como el ritmo cardíaco?", o: ["Tronco encefálico", "Lóbulo occipital", "Periostio"], r: 0, exp: "El bulbo raquídeo regula respiración y latidos." }
        ]
      },
      {
        id: "reflejos", titulo: "Actos reflejos",
        dialogo: [
          ["Ana", "Cuando retiras la mano de algo caliente no lo piensas: es un acto reflejo."],
          ["Diego", "¿Por dónde viaja la orden?"],
          ["Ana", "Por un arco reflejo que pasa por la médula espinal, sin llegar al cerebro."]
        ],
        preguntas: [
          { p: "¿Qué es un acto reflejo?", o: ["Una respuesta automática e involuntaria", "Una decisión tomada tras pensarlo", "Un movimiento del corazón solamente"], r: 0, exp: "Los reflejos son rápidos y no requieren procesamiento consciente." },
          { p: "¿Dónde se integra la respuesta de un arco reflejo simple?", o: ["En la médula espinal", "En la corteza cerebral", "En el corazón"], r: 0, exp: "La médula integra la señal y envía la respuesta sin pasar por el cerebro." },
          { p: "¿Qué neurona detecta el estímulo inicial en el arco reflejo?", o: ["Neurona sensorial", "Neurona motora exclusiva", "Célula de Schwann"], r: 0, exp: "El receptor y la neurona sensitiva llevan la señal hacia la médula." },
          { p: "¿Qué ejecuta la respuesta física del reflejo?", o: ["Un músculo o glándula efectora", "El nucléolo", "La vesícula biliar"], r: 0, exp: "La neurona motora activa el efector para retirar la extremidad." }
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
          { p: "¿Para qué sirve principalmente la mitosis en un organismo pluricelular?", o: ["Para producir gametos", "Para crecer y reparar tejidos", "Para cambiar de especie"], r: 1, exp: "La mitosis reemplaza células dañadas y permite el crecimiento del organismo." },
          { p: "¿Cómo es la dotación cromosómica de las células hijas respecto a la madre?", o: ["Igual (2n si era 2n)", "La mitad exacta", "El triple"], r: 0, exp: "Se mantiene la ploidía original." },
          { p: "¿En qué tipo de células ocurre habitualmente?", o: ["Somáticas", "Solo espermatozoides", "Óvulos maduros"], r: 0, exp: "Las células somáticas emplean la mitosis para renovarse." }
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
          { p: "¿Qué fenómeno de la meiosis aumenta la variabilidad genética?", o: ["La recombinación o entrecruzamiento", "La digestión celular", "La respiración anaerobia"], r: 0, exp: "Durante la profase I, los cromosomas homólogos intercambian segmentos de ADN." },
          { p: "¿Cuántas células hijas resultan de una meiosis completa?", o: ["Cuatro", "Dos", "Ocho"], r: 0, exp: "Dos divisiones sucesivas generan cuatro células haploides." },
          { p: "¿Qué ocurre al fecundarse dos gametos haploides?", o: ["Se restaura el número diploide", "Se pierde el núcleo", "Se detiene el desarrollo"], r: 0, exp: "n + n produce un cigoto 2n." }
        ]
      },
      {
        id: "ciclo-celular", titulo: "Ciclo celular",
        dialogo: [
          ["Ana", "El ciclo celular tiene una fase de crecimiento, una de copia del ADN y otra de división."],
          ["Diego", "¿Cómo se llama la fase de copia?"],
          ["Ana", "Interfase, y dentro de ella ocurre la fase S."]
        ],
        preguntas: [
          { p: "¿En qué fase se duplica el ADN?", o: ["Fase S", "Fase G1", "Citocinesis"], r: 0, exp: "Durante la fase S de la interfase se replica el material genético." },
          { p: "¿Qué ocurre en la citocinesis?", o: ["Se divide el citoplasma", "Se duplica el ADN", "Se forman los gametos"], r: 0, exp: "La citocinesis separa el citoplasma y forma dos células." },
          { p: "¿Qué representan G1, S y G2 en conjunto?", o: ["La interfase", "La telofase", "La meiosis II"], r: 0, exp: "La interfase prepara a la célula antes de la fase M." },
          { p: "¿Qué revisan los puntos de control del ciclo celular?", o: ["Integridad del ADN y división correcta", "Temperatura ambiental", "Color de la membrana"], r: 0, exp: "Previenen la propagación de errores genéticos." }
        ]
      },
      {
        id: "fases-mitosis", titulo: "Fases de la mitosis",
        dialogo: [
          ["Ana", "La mitosis se divide en profase, metafase, anafase y telofase."],
          ["Diego", "¿En qué fase se alinean los cromosomas?"],
          ["Ana", "En la metafase, en el plano central de la célula."]
        ],
        preguntas: [
          { p: "¿En qué fase los cromosomas se alinean en el centro?", o: ["Metafase", "Profase", "Telofase"], r: 0, exp: "En la metafase los cromosomas se ubican en la placa ecuatorial." },
          { p: "¿En qué fase se separan las cromátidas hermanas?", o: ["Anafase", "Interfase", "Profase"], r: 0, exp: "En la anafase las cromátidas se desplazan hacia polos opuestos." },
          { p: "¿En qué fase se condensan los cromosomas y desaparece la envoltura nuclear?", o: ["Profase", "Citocinesis", "G1"], r: 0, exp: "La profase marca el inicio visible de la mitosis." },
          { p: "¿Qué ocurre en la telofase?", o: ["Se reorganizan las envolturas nucleares", "Se duplica el ADN", "Se forma el cigoto"], r: 0, exp: "Los cromosomas llegan a los polos y se descondensan." }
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
          { p: "¿Qué grupo fija la energía solar en forma de materia orgánica?", o: ["Consumidores primarios", "Productores", "Descomponedores"], r: 1, exp: "Las plantas y otros autótrofos transforman la luz en energía química mediante la fotosíntesis." },
          { p: "¿Qué organismos reciclan nutrientes minerales al final?", o: ["Descomponedores", "Herbívoros", "Depredadores tope"], r: 0, exp: "Hongos y bacterias descomponen restos y devuelven sales al suelo." },
          { p: "¿Por qué las pirámides energéticas suelen ser angostas arriba?", o: ["Por la pérdida de energía entre niveles", "Porque no hay carnívoros", "Por exceso de luz"], r: 0, exp: "Solo una fracción de la energía pasa al siguiente nivel trófico." }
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
          { p: "¿Qué proceso devuelve CO2 a la atmósfera?", o: ["Fotosíntesis", "Respiración celular", "Fijación de nitrógeno"], r: 1, exp: "Al respirar, los organismos liberan dióxido de carbono como desecho." },
          { p: "¿Qué reservorio almacena carbono a largo plazo?", o: ["Océanos y combustibles fósiles", "Vapor de agua puro", "Capa de ozono"], r: 0, exp: "Los océanos y sedimentos retienen grandes cantidades de carbono." },
          { p: "¿Qué efecto tiene la quema masiva de combustibles fósiles?", o: ["Aumenta el CO2 atmosférico", "Elimina el ciclo del agua", "Detiene la fotosíntesis"], r: 0, exp: "Libera carbono almacenado durante millones de años." }
        ]
      },
      {
        id: "cadenas-trofica", titulo: "Cadenas y redes tróficas",
        dialogo: [
          ["Ana", "Una cadena trófica muestra quién se alimenta de quién."],
          ["Diego", "¿Y si hay muchas cadenas juntas?"],
          ["Ana", "Forman una red trófica, que representa mejor las relaciones reales."]
        ],
        preguntas: [
          { p: "¿Qué organismos ocupan el primer nivel trófico?", o: ["Productores", "Carnívoros tope", "Descomponedores solamente"], r: 0, exp: "Los productores son autótrofos y comienzan la cadena." },
          { p: "¿Cómo se llama el conjunto de cadenas tróficas interconectadas?", o: ["Red trófica", "Cadena alimentaria única", "Bioma"], r: 0, exp: "Una red trófica muestra las múltiples relaciones alimentarias del ecosistema." },
          { p: "¿Qué nivel ocupan los herbívoros?", o: ["Consumidores primarios", "Productores", "Consumidores terciarios"], r: 0, exp: "Se alimentan directamente de los autótrofos." },
          { p: "¿Qué indica la flecha en un diagrama trófico?", o: ["Dirección del flujo de materia y energía", "Migración estacional", "Edad del organismo"], r: 0, exp: "Apunta desde el organismo consumido hacia quien lo consume." }
        ]
      },
      {
        id: "ciclo-nitrogeno", titulo: "Ciclo del nitrógeno",
        dialogo: [
          ["Ana", "El nitrógeno es esencial para las proteínas, pero en el aire abunda como gas."],
          ["Diego", "¿Y cómo lo aprovechan las plantas?"],
          ["Ana", "Las bacterias fijadoras lo convierten en formas que las raíces pueden absorber."]
        ],
        preguntas: [
          { p: "¿Qué grupo de microorganismos fija el nitrógeno atmosférico?", o: ["Bacterias fijadoras de nitrógeno", "Hongos micorrícicos solamente", "Virus"], r: 0, exp: "Algunas bacterias, como las del género Rhizobium, convierten el N2 en amonio." },
          { p: "¿Qué gas forma la mayor parte del aire?", o: ["Nitrógeno", "Oxígeno", "Dióxido de carbono"], r: 0, exp: "El nitrógeno constituye alrededor del 78% de la atmósfera." },
          { p: "¿En qué macromoléculas es clave el nitrógeno?", o: ["Proteínas y ácidos nucleicos", "Grasas saturadas", "Minerales metálicos"], r: 0, exp: "Es componente esencial de aminoácidos y bases nitrogenadas." },
          { p: "¿Qué proceso devuelve nitrógeno gaseoso a la atmósfera?", o: ["Desnitrificación", "Transpiración", "Evaporación"], r: 0, exp: "Bacterias desnitrificantes transforman nitratos en N2." }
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
          { p: "¿A qué dominio pertenecen las células con núcleo delimitado por membrana?", o: ["Bacteria", "Archaea", "Eukarya"], r: 2, exp: "Eukarya incluye animales, plantas, hongos y protistas." },
          { p: "¿Qué dominio agrupa procariotas adaptados a ambientes extremos?", o: ["Archaea", "Eukarya", "Plantae"], r: 0, exp: "Las arqueas presentan membranas y rutas moleculares distintivas." },
          { p: "¿Qué criterio separa dominios en la filogenia moderna?", o: ["Comparación molecular y celular", "Tamaño corporal", "Color de hábitat"], r: 0, exp: "El ARN ribosómico y la estructura celular revelan su historia evolutiva." }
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
          { p: "¿Cómo se llama el sistema que da a cada especie un nombre de dos partes en latín?", o: ["Nomenclatura binomial", "Notación decimal", "Sistema ternario"], r: 0, exp: "Carl Linneo propuso la nomenclatura binomial, con género y especie." },
          { p: "¿Cómo debe escribirse un nombre científico binomial?", o: ["Género en mayúscula y epíteto en minúscula", "Ambos en mayúscula", "En plural con números"], r: 0, exp: "Por convención se escribe en cursiva, por ejemplo Homo sapiens." },
          { p: "¿Qué categoría agrupa a varios géneros emparentados?", o: ["Familia", "Especie", "Variedad"], r: 0, exp: "La jerarquía asciende de especie a género, familia, orden, clase, filo y reino." }
        ]
      },
      {
        id: "reinos", titulo: "Los reinos de Eukarya",
        dialogo: [
          ["Ana", "Dentro de Eukarya se distinguen reinos como animales, plantas, hongos y protistas."],
          ["Diego", "¿Qué características tienen los hongos?"],
          ["Ana", "Son heterótrofos, tienen pared de quitina y absorben el alimento."]
        ],
        preguntas: [
          { p: "¿De qué está formada la pared celular de los hongos?", o: ["Quitina", "Celulosa", "Peptidoglicano"], r: 0, exp: "La quitina es el polisacárido característico de la pared fúngica." },
          { p: "¿Qué reino agrupa a los organismos pluricelulares fotosintéticos con pared de celulosa?", o: ["Plantas", "Animales", "Protistas"], r: 0, exp: "Las plantas fotosintetizan y tienen pared celular de celulosa." },
          { p: "¿Qué carencia es típica de las células animales?", o: ["Pared celular", "Mitocondrias", "Membrana plasmática"], r: 0, exp: "Los animales no poseen pared celular." },
          { p: "¿Qué incluye de forma general el grupo de protistas?", o: ["Eucariotas diversos no animales, vegetales ni fúngicos", "Solo bacterias fotosintéticas", "Virus de ARN"], r: 0, exp: "Reúne organismos unicelulares y algas eucariotas." }
        ]
      },
      {
        id: "claves", titulo: "Claves dicotómicas",
        dialogo: [
          ["Ana", "Una clave dicotómica identifica un organismo con preguntas de dos opciones."],
          ["Diego", "¿Cómo se usa?"],
          ["Ana", "Eliges una opción, y cada respuesta te lleva a otra pregunta hasta llegar al nombre."]
        ],
        preguntas: [
          { p: "¿Cuántas opciones ofrece cada paso de una clave dicotómica?", o: ["Dos", "Tres", "Cinco"], r: 0, exp: "Dicotómica significa que cada paso presenta dos alternativas." },
          { p: "¿Qué se obtiene al final de la clave?", o: ["La identificación del organismo", "El peso del organismo", "La edad del organismo"], r: 0, exp: "La clave conduce al nombre del grupo al que pertenece el organismo." },
          { p: "¿En qué suelen basarse los pasos de una clave?", o: ["Rasgos observables contrastantes", "Preferencias alimentarias humanas", "Precios de mercado"], r: 0, exp: "Compara caracteres morfológicos o anatómicos claros." },
          { p: "¿Por dónde se comienza a usar una clave dicotómica?", o: ["En el primer acoplado o pareja", "En la última línea", "Por el índice alfabético"], r: 0, exp: "Cada elección remite a la siguiente pareja indicada." }
        ]
      }
    ]
  }
];

const XP_POR_NIVEL = 100;
const XP_POR_PREGUNTA = 10;
const BONO_VIDA_XP = 2;
const VIDAS_MAX = 3;
const BONO_LECCION_XP = 20;
const CLAVE = "bioquest_1bgu";
const XP_POR_PRACTICA = 5;
const PERDIDA_FUERZA_POR_DIA = 15;
const META_DIARIA_XP = 30;
const DIAS_PARA_PROTECTOR = 7;
const MAX_PROTECTORES = 2;

const LOGROS = [
  { id: "primera", icono: "🥇", titulo: "Primera lección", desc: "Aprueba tu primera lección", cumple: () => estado.hechas.length >= 1 },
  { id: "capitulo", icono: "🏆", titulo: "Capítulo completo", desc: "Completa todas las lecciones de un capítulo", cumple: () => CAPITULOS.some(c => capituloCompleto(c)) },
  { id: "perfecto", icono: "💯", titulo: "Quiz perfecto", desc: "Responde todas las preguntas de un quiz sin fallar", cumple: () => !!estado.quizPerfecto },
  { id: "tres-minutos", icono: "⏱️", titulo: "3 minutos de práctica", desc: "Acumula 3 minutos practicando", cumple: () => (estado.segundosPractica || 0) >= 180 },
  { id: "racha-3", icono: "🔥", titulo: "Racha de 3 días", desc: "Practica 3 días seguidos", cumple: () => (estado.racha || 0) >= 3 },
  { id: "practicante", icono: "⚡", titulo: "Practicante", desc: "Completa una práctica de fortalecimiento", cumple: () => (estado.practicas || 0) >= 1 },
  { id: "meta", icono: "🎯", titulo: "Meta del día", desc: "Alcanza tu meta diaria de XP", cumple: () => Object.values(estado.xpDia || {}).some(x => x >= META_DIARIA_XP) },
  { id: "protegido", icono: "🛡️", titulo: "Racha protegida", desc: "Usa un protector para salvar tu racha", cumple: () => (estado.protegidosUsados || 0) >= 1 }
];

const DESAFIOS = [
  { id: "d-lecciones", icono: "📚", titulo: "Cinco lecciones", desc: "Completa 5 lecciones", actual: () => estado.hechas.length, meta: 5 },
  { id: "d-dias", icono: "📅", titulo: "Cinco días distintos", desc: "Practica en 5 días diferentes", actual: () => (estado.dias || []).length, meta: 5 },
  { id: "d-racha", icono: "🔥", titulo: "Racha de 7 días", desc: "Practica 7 días seguidos", actual: () => estado.racha || 0, meta: 7 },
  { id: "d-tiempo", icono: "⏳", titulo: "Diez minutos", desc: "Acumula 10 minutos practicando", actual: () => estado.segundosPractica || 0, meta: 600 }
];

const todasLasLecciones = () => CAPITULOS.flatMap(c => c.lecciones);
const totalLeccionesCount = () => todasLasLecciones().length;
const totalPreguntasCount = () => todasLasLecciones().reduce((n, l) => n + l.preguntas.length, 0);

function indiceCapitulo(id) {
  return CAPITULOS.findIndex(c => c.id === id);
}
function capituloAnterior(capObj) {
  const idx = typeof capObj === "string" ? indiceCapitulo(capObj) : CAPITULOS.indexOf(capObj);
  return idx > 0 ? CAPITULOS[idx - 1] : null;
}
function capituloCompleto(capObj, hechasSet = new Set(estado.hechas)) {
  if (!capObj) return false;
  return capObj.lecciones.every(l => hechasSet.has(l.id));
}
function validarPrerrequisitoCapitulo(capObj, hechasSet = new Set(estado.hechas)) {
  if (!capObj) return { ok: false, motivo: "Capítulo inexistente", anterior: null };
  const anterior = capituloAnterior(capObj);
  if (!anterior) return { ok: true, motivo: null, anterior: null };
  const previousChapter = {
    id: anterior.id,
    titulo: anterior.titulo,
    isCompleted: capituloCompleto(anterior, hechasSet)
  };
  if (previousChapter.isCompleted !== true) {
    return { ok: false, motivo: "Bloqueado: completa el capítulo anterior", anterior };
  }
  return { ok: true, motivo: null, anterior };
}
function capituloDesbloqueado(capObj) {
  return validarPrerrequisitoCapitulo(capObj).ok;
}

function xpMaximoLeccion(l) {
  return l.preguntas.length * XP_POR_PREGUNTA + VIDAS_MAX * BONO_VIDA_XP + BONO_LECCION_XP;
}
function xpMaximoTotal() {
  return todasLasLecciones().reduce((sum, l) => sum + xpMaximoLeccion(l), 0);
}
function nivelMaximoPosible() {
  return Math.max(1, Math.floor(xpMaximoTotal() / XP_POR_NIVEL) + 1);
}
function nivelActual() {
  return Math.min(nivelMaximoPosible(), Math.floor(estado.xp / XP_POR_NIVEL) + 1);
}

function normalizarEstado(raw) {
  const base = { xp: 0, hechas: [], repaso: {}, dias: [], racha: 0, ultimoDia: null, logros: {}, insignias: {}, quizPerfecto: false, segundosPractica: 0, practicas: 0, fuerza: {}, xpDia: {}, protectores: 0, protegidos: [], protegidosUsados: 0 };
  const s = { ...base, ...(raw && typeof raw === "object" ? raw : {}) };

  const mapaLecciones = new Map(todasLasLecciones().map(l => [l.id, l]));
  const ordenIds = todasLasLecciones().map(l => l.id);

  // Sincroniza historial de lecciones y sanea posibles saltos de capítulo corruptos
  const validasRaw = new Set((Array.isArray(s.hechas) ? s.hechas : []).filter(id => mapaLecciones.has(id)));
  const hechasSaneadas = [];
  for (const c of CAPITULOS) {
    const validacion = validarPrerrequisitoCapitulo(c, new Set(hechasSaneadas));
    if (!validacion.ok) break;
    for (const l of c.lecciones) {
      if (validasRaw.has(l.id)) hechasSaneadas.push(l.id);
    }
  }
  s.hechas = ordenIds.filter(id => hechasSaneadas.includes(id));

  // Sincroniza historial de repaso con preguntas existentes
  const repasoLimpio = {};
  if (s.repaso && typeof s.repaso === "object") {
    for (const [clave, val] of Object.entries(s.repaso)) {
      const [id, idxStr] = clave.split(":");
      const idx = Number(idxStr);
      const lecObj = mapaLecciones.get(id);
      if (lecObj && Number.isInteger(idx) && idx >= 0 && idx < lecObj.preguntas.length && val && typeof val === "object") {
        repasoLimpio[clave] = { fallos: Math.max(1, Number(val.fallos) || 1), racha: Math.max(0, Number(val.racha) || 0) };
      }
    }
  }
  s.repaso = repasoLimpio;

  const xpRaw = Number.isFinite(Number(s.xp)) ? Math.max(0, Math.floor(Number(s.xp))) : 0;
  s.xp = Math.min(xpRaw, xpMaximoTotal());

  s.dias = Array.isArray(s.dias) ? [...new Set(s.dias.filter(d => typeof d === "string"))] : [];
  const fechaValida = f => (typeof f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(f) ? f : null);
  const logrosLimpios = {};
  if (Array.isArray(s.logros)) {
    s.logros.forEach(id => { if (LOGROS.some(l => l.id === id)) logrosLimpios[id] = null; });
  } else if (s.logros && typeof s.logros === "object") {
    for (const [id, f] of Object.entries(s.logros)) {
      if (LOGROS.some(l => l.id === id)) logrosLimpios[id] = fechaValida(f);
    }
  }
  s.logros = logrosLimpios;
  const insigniasLimpias = {};
  if (s.insignias && typeof s.insignias === "object" && !Array.isArray(s.insignias)) {
    for (const [id, f] of Object.entries(s.insignias)) {
      if (CAPITULOS.some(c => c.id === id)) insigniasLimpias[id] = fechaValida(f);
    }
  }
  s.insignias = insigniasLimpias;
  s.practicas = Math.max(0, Math.floor(Number(s.practicas) || 0));
  s.protectores = Math.min(MAX_PROTECTORES, Math.max(0, Math.floor(Number(s.protectores) || 0)));
  s.protegidosUsados = Math.max(0, Math.floor(Number(s.protegidosUsados) || 0));
  s.protegidos = Array.isArray(s.protegidos) ? [...new Set(s.protegidos.filter(f => fechaValida(f)))] : [];
  const xpDiaLimpio = {};
  if (s.xpDia && typeof s.xpDia === "object" && !Array.isArray(s.xpDia)) {
    for (const [dia, xp] of Object.entries(s.xpDia)) {
      if (fechaValida(dia)) xpDiaLimpio[dia] = Math.max(0, Math.floor(Number(xp) || 0));
    }
  }
  s.xpDia = xpDiaLimpio;
  const fuerzaLimpia = {};
  if (s.fuerza && typeof s.fuerza === "object" && !Array.isArray(s.fuerza)) {
    for (const [id, f] of Object.entries(s.fuerza)) {
      if (mapaLecciones.has(id) && fechaValida(f)) fuerzaLimpia[id] = f;
    }
  }
  const hoyISO = fechaLocal(new Date());
  s.hechas.forEach(id => { if (!fuerzaLimpia[id]) fuerzaLimpia[id] = hoyISO; });
  s.fuerza = fuerzaLimpia;
  s.quizPerfecto = Boolean(s.quizPerfecto);
  s.segundosPractica = Math.max(0, Math.floor(Number(s.segundosPractica) || 0));
  return s;
}

function cargar() {
  try { return normalizarEstado(JSON.parse(localStorage.getItem(CLAVE))); }
  catch { return normalizarEstado(null); }
}
function guardar() {
  estado = normalizarEstado(estado);
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch {}
}

let estado = cargar();
let cap = null, lec = null, paso = 0, pregIdx = 0, vidas = VIDAS_MAX, aciertos = 0;
let inicioQuiz = 0;
let repasoClaves = [];
let modo = "leccion";
let volverA = () => inicio();

const app = document.getElementById("app");
const xpEl = document.getElementById("xp");
const modelado3D = document.getElementById("modelado-3d");

function mostrarModelado3D() {
  if (modelado3D) modelado3D.hidden = false;
  app.hidden = true;
  window.scrollTo(0, 0);
}
function ocultarModelado3D() {
  if (modelado3D) modelado3D.hidden = true;
  app.hidden = false;
}

function crear(tag, clase, texto) {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto !== undefined) n.textContent = texto;
  return n;
}
function fechaLocal(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function diasEntre(isoA, isoB) {
  const [y1, m1, d1] = isoA.split("-").map(Number);
  const [y2, m2, d2] = isoB.split("-").map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}
function fortalezaLeccion(id) {
  const ultima = estado.fuerza[id];
  if (!ultima) return 0;
  const dias = Math.max(0, diasEntre(ultima, fechaLocal(new Date())));
  return Math.max(0, 100 - PERDIDA_FUERZA_POR_DIA * dias);
}
function rachaActiva() {
  if (!estado.ultimoDia) return false;
  const brecha = diasEntre(estado.ultimoDia, fechaLocal(new Date()));
  return brecha <= 1 || (brecha === 2 && estado.protectores > 0);
}
function actualizarRacha() {
  const hoy = new Date();
  const hoyStr = fechaLocal(hoy);
  if (estado.ultimoDia === hoyStr) return;
  const brecha = estado.ultimoDia ? diasEntre(estado.ultimoDia, hoyStr) : Infinity;
  if (brecha === 1) {
    estado.racha = (estado.racha || 0) + 1;
  } else if (brecha === 2 && estado.protectores > 0) {
    const ayerStr = fechaLocal(new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 1));
    estado.protectores -= 1;
    estado.protegidosUsados = (estado.protegidosUsados || 0) + 1;
    if (!estado.protegidos.includes(ayerStr)) estado.protegidos.push(ayerStr);
    estado.racha = (estado.racha || 0) + 1;
  } else {
    estado.racha = 1;
  }
  if (estado.racha % DIAS_PARA_PROTECTOR === 0 && estado.protectores < MAX_PROTECTORES) estado.protectores += 1;
  estado.ultimoDia = hoyStr;
  if (!estado.dias.includes(hoyStr)) estado.dias.push(hoyStr);
}
function pintarRacha() {
  let el = document.getElementById("racha");
  if (!el) {
    el = crear("span", "racha");
    el.id = "racha";
    el.onclick = mostrarRacha;
    xpEl.insertAdjacentElement("afterend", el);
  }
  const dias = rachaActiva() ? (estado.racha || 0) : 0;
  el.textContent = `🔥 ${dias} ${dias === 1 ? "día" : "días"}`;
}
function pintarXP() {
  xpEl.textContent = `⭐ ${estado.xp} XP · Nivel ${nivelActual()}/${nivelMaximoPosible()}`;
}
xpEl.onclick = () => mostrarNiveles();

function mostrar(...nodos) {
  ocultarModelado3D();
  app.classList.remove("completa");
  app.replaceChildren(...nodos);
  window.scrollTo(0, 0);
}

function sincronizarHashCapitulo(id) {
  const objetivo = id ? `#cap=${encodeURIComponent(id)}` : "";
  if (window.location.hash !== objetivo) {
    try { history.replaceState(null, "", objetivo || window.location.pathname + window.location.search); }
    catch { window.location.hash = objetivo; }
  }
}

function mostrarBloqueoCapitulo(c, anterior) {
  sincronizarHashCapitulo(null);
  const volver = crear("button", "volver", "← Capítulos");
  volver.onclick = inicio;

  const caja = crear("div", "burbuja bloqueo-capitulo");
  const hechasAnt = anterior ? anterior.lecciones.filter(l => estado.hechas.includes(l.id)).length : 0;
  const totalAnt = anterior ? anterior.lecciones.length : 0;
  caja.append(
    crear("strong", "", "🔒 Bloqueado: completa el capítulo anterior"),
    crear("p", "", `No puedes abrir «${c.titulo}» todavía. Completa al 100 % el capítulo «${anterior ? anterior.titulo : ""}» (${hechasAnt}/${totalAnt} lecciones).`)
  );

  const irAnterior = crear("button", "principal", anterior ? `Ir a «${anterior.titulo}»` : "Volver al inicio");
  irAnterior.onclick = () => (anterior ? ruta(anterior) : inicio());

  mostrar(volver, crear("h2", "titulo", c.titulo), caja, irAnterior);
}

function mostrarRacha() {
  const total = rachaActiva() ? (estado.racha || 0) : 0;
  const hoy = new Date();
  const anio = hoy.getFullYear(), mes = hoy.getMonth();

  const volver = crear("button", "volver", "← Volver");
  volver.onclick = inicio;

  const resumen = crear("div", "racha-cabecera");
  const textos = crear("div");
  textos.append(
    crear("div", "racha-numero", String(total)),
    crear("div", "racha-texto", total === 1 ? "día de racha" : "días de racha")
  );
  resumen.append(textos, crear("div", "racha-icono", "🔥"));

  const calendario = crear("div", "racha-calendario");
  const nombreMes = hoy.toLocaleDateString("es", { month: "long", year: "numeric" });
  calendario.append(crear("div", "racha-mes", nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1)));

  const grid = crear("div", "racha-grid");
  ["D", "L", "M", "X", "J", "V", "S"].forEach(d => grid.append(crear("span", "racha-sem", d)));

  const primerDia = new Date(anio, mes, 1).getDay();
  const diasMes = new Date(anio, mes + 1, 0).getDate();
  for (let v = 0; v < primerDia; v++) grid.append(crear("span", "dia vacio"));
  for (let d = 1; d <= diasMes; d++) {
    const fecha = new Date(anio, mes, d);
    const str = fechaLocal(fecha);
    const clases = ["dia"];
    if (str === fechaLocal(hoy)) clases.push("hoy");
    else if (fecha > hoy) clases.push("futuro");
    if (estado.dias.includes(str)) clases.push("practicado");
    if (estado.protegidos.includes(str)) clases.push("protegido");
    grid.append(crear("span", clases.join(" "), String(d)));
  }
  calendario.append(grid);

  const protectores = crear("p", "etiqueta", `🛡️ Protectores: ${estado.protectores} de ${MAX_PROTECTORES} · Se gana uno cada ${DIAS_PARA_PROTECTOR} días de racha`);
  mostrar(volver, crear("h2", "titulo", "Días de racha"), resumen, protectores, crearMetaDiaria(), calendario);
  app.classList.add("completa");
}

const logroGanado = id => Object.hasOwn(estado.logros, id);
function fechaBonita(iso) {
  if (!iso) return "Fecha no registrada";
  const [anio, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${anio}`;
}
function textoObtenido(id) {
  const iso = estado.logros[id];
  return iso ? `Obtenido el ${fechaBonita(iso)}` : "Obtenido (fecha no registrada)";
}
const insigniaGanada = id => Object.hasOwn(estado.insignias, id);
function revisarInsignias() {
  const hoy = fechaLocal(new Date());
  let cambio = false;
  CAPITULOS.forEach(c => {
    if (!insigniaGanada(c.id) && capituloCompleto(c)) {
      estado.insignias[c.id] = hoy;
      cambio = true;
    }
  });
  return cambio;
}
function crearInsigniaCapitulo(c) {
  const ganada = insigniaGanada(c.id);
  const texto = ganada
    ? `Obtenida el ${fechaBonita(estado.insignias[c.id])}`
    : "Completa todas las lecciones para obtenerla";
  const bloque = crear("div", ganada ? "logro ganado insignia-capitulo" : "logro bloqueado insignia-capitulo");
  bloque.append(
    crear("span", "logro-icono", ganada ? "🏅" : "🔒"),
    crear("span", "logro-nombre", `Insignia de ${c.titulo}`),
    crear("span", "logro-desc", texto)
  );
  return bloque;
}
function revisarLogros() {
  const hoy = fechaLocal(new Date());
  let cambio = revisarInsignias();
  LOGROS.forEach(l => {
    if (!logroGanado(l.id) && l.cumple()) {
      estado.logros[l.id] = hoy;
      cambio = true;
    }
  });
  if (cambio) guardar();
}
function crearLogros(conTitulo = true) {
  const bloque = crear("div", "logros");
  if (conTitulo) bloque.append(crear("h3", "logros-titulo", "Logros"));
  const fila = crear("div", "logros-lista");
  LOGROS.forEach(l => {
    const ganado = logroGanado(l.id);
    const medalla = crear("button", ganado ? "logro ganado" : "logro bloqueado");
    medalla.type = "button";
    medalla.title = l.desc;
    medalla.onclick = () => mostrarLogro(l);
    medalla.append(
      crear("span", "logro-icono", ganado ? l.icono : "🔒"),
      crear("span", "logro-nombre", l.titulo),
      crear("span", "logro-desc", l.desc),
      crear("span", "logro-fecha", ganado ? textoObtenido(l.id) : "Bloqueado")
    );
    fila.append(medalla);
  });
  bloque.append(fila);
  return bloque;
}
function mostrarLogro(l) {
  const ganado = logroGanado(l.id);
  const volver = crear("button", "volver", "← Logros");
  volver.onclick = mostrarListaLogros;
  mostrar(
    volver,
    crear("div", "res-personaje", ganado ? l.icono : "🔒"),
    crear("h2", "res-titulo", l.titulo),
    crear("p", "res-subtitulo", l.desc),
    crear("p", "logro-fecha-detalle", ganado ? textoObtenido(l.id) : "Aún no lo has conseguido")
  );
  app.classList.add("completa");
}
function crearDesafios() {
  const bloque = crear("div", "logros");
  bloque.append(crear("h3", "logros-titulo", "Desafíos"));
  const lista = crear("div", "niv-lista");
  DESAFIOS.forEach(d => {
    const valor = Math.min(d.actual(), d.meta);
    const completo = valor >= d.meta;
    const pct = Math.round((valor / d.meta) * 100);
    const fila = crear("div", completo ? "niv-fila hecho" : "niv-fila");
    const info = crear("div", "niv-info");
    const barra = crear("div", "niv-barra");
    const relleno = crear("div", "niv-relleno");
    relleno.style.width = `${pct}%`;
    barra.append(relleno);
    info.append(
      crear("span", "niv-nombre", `${d.icono} ${d.titulo}`),
      crear("span", "niv-texto", d.desc),
      barra,
      crear("span", "niv-texto", completo ? "Completado" : (d.id === "d-tiempo" ? `${Math.floor(valor / 60)} / ${d.meta / 60} min` : `${valor} / ${d.meta}`))
    );
    fila.append(crear("div", "niv-circulo", completo ? "✓" : d.icono), info);
    lista.append(fila);
  });
  bloque.append(lista);
  return bloque;
}
function mostrarListaLogros() {
  const volver = crear("button", "volver", "← Volver");
  volver.onclick = inicio;
  const ganados = LOGROS.filter(l => logroGanado(l.id)).length;
  mostrar(
    volver,
    crear("h2", "titulo", "Logros"),
    crear("p", "etiqueta", `${ganados} de ${LOGROS.length} desbloqueados`),
    crearLogros(false),
    crearDesafios()
  );
  app.classList.add("completa");
}
const NOVEDADES = [
  {
    icono: "📢",
    titulo: "Anuncios",
    items: [
      "Feria de ciencias: prepara tu mejor modelo de célula animal o vegetal. Las inscripciones abren la próxima semana en el aula.",
      "Sesión de repaso antes del examen quimestral: trae tus dudas sobre la mitosis y la respiración celular."
    ]
  },
  {
    icono: "🛠️",
    titulo: "Cambios de la app",
    items: [
      "Nueva pantalla de Racha con calendario de días practicados.",
      "Los logros ahora se consultan desde el botón Logro del menú inferior, así la pantalla de inicio queda más limpia.",
      "Práctica de fortalecimiento: cada lección completada pierde fuerza con los días. Practícala desde el mapa de su capítulo.",
      "Meta diaria de XP y protectores de racha: un protector salva tu racha si olvidas un día.",
      "Esta pantalla de Novedades para estar al día sin salir de la app."
    ]
  },
  {
    icono: "🧬",
    titulo: "Noticias de clase de biología",
    items: [
      "Esta semana estudiamos la mitosis. Repasa sus fases en el quiz y observa cómo se condensan los cromosomas.",
      "Dato curioso: las mitocondrias tienen su propio ADN, y casi siempre lo heredamos de la madre.",
      "Reto de la semana: en el modelo 3D de la mitocondria, identifica las crestas y explica para qué sirven en una frase."
    ]
  }
];

function mostrarNovedades() {
  guardar();
  const volver = crear("button", "volver", "← Inicio");
  volver.onclick = inicio;
  const bloques = NOVEDADES.map(sec => {
    const bloque = crear("div", "burbuja");
    bloque.append(crear("h3", "", `${sec.icono} ${sec.titulo}`));
    sec.items.forEach(texto => {
      const p = crear("p", "", texto);
      p.style.margin = "8px 0 0";
      bloque.append(p);
    });
    return bloque;
  });
  mostrar(volver, crear("h2", "titulo", "Novedades"), ...bloques);
}

function pintarMenuInferior() {
  let nav = document.getElementById("menu-inferior");
  if (!nav) {
    nav = crear("nav", "menu-inferior");
    nav.id = "menu-inferior";
    nav.setAttribute("aria-label", "Menú principal");
    document.body.append(nav);
  }
  const boton = (icono, etiqueta, accion) => {
    const b = crear("button", "nav-btn");
    b.type = "button";
    b.append(crear("span", "nav-icono", icono), crear("span", "nav-etiqueta", etiqueta));
    b.onclick = accion;
    return b;
  };
  nav.replaceChildren(
    boton("🏠", "Inicio", inicio),
    boton("🧊", "Modelado 3D", mostrarModelado3D),
    boton("📰", "Novedades", mostrarNovedades),
    boton("⭐", "Avance", mostrarNiveles),
    boton("🏅", "Logro", mostrarListaLogros)
  );
}

function buscarLeccion(id) {
  return todasLasLecciones().find(l => l.id === id);
}
function hayRepasoPendiente() {
  return Object.keys(estado.repaso).length > 0;
}
function registrarRespuesta(clave, correcta) {
  if (!clave) return;
  const r = estado.repaso;
  if (!correcta) {
    r[clave] = { fallos: (r[clave] ? r[clave].fallos : 0) + 1, racha: 0 };
  } else if (r[clave]) {
    r[clave].racha++;
    if (r[clave].racha >= 2) delete r[clave];
  }
  guardar();
}
function iniciarRepaso() {
  const lote = Object.entries(estado.repaso)
    .sort((a, b) => b[1].fallos - a[1].fallos)
    .slice(0, 10);
  repasoClaves = lote.map(([clave]) => clave);
  const preguntas = repasoClaves.map(clave => {
    const [id, idx] = clave.split(":");
    return buscarLeccion(id).preguntas[Number(idx)];
  });
  cap = { id: "repaso", titulo: "Repaso de errores", icono: "🔁", color: "#f97316", lecciones: [] };
  lec = { id: "repaso", titulo: "Repaso de errores", dialogo: [], preguntas };
  modo = "repaso";
  volverA = inicio;
  iniciarQuiz();
}
function capituloDe(id) {
  return CAPITULOS.find(c => c.lecciones.some(l => l.id === id));
}
function iniciarPractica(id) {
  const leccion = buscarLeccion(id);
  const capObj = capituloDe(id);
  if (!leccion || !capObj) return inicio();
  const validacion = validarPrerrequisitoCapitulo(capObj);
  if (!validacion.ok) return mostrarBloqueoCapitulo(capObj, validacion.anterior);
  modo = "practica";
  cap = capObj;
  lec = leccion;
  volverA = () => ruta(capObj);
  iniciarQuiz();
}
function crearFuerza(l) {
  const f = fortalezaLeccion(l.id);
  const fila = crear("div", "fuerza");
  const barra = crear("div", "fuerza-barra");
  const relleno = crear("div", f < 70 ? "fuerza-relleno baja" : "fuerza-relleno");
  relleno.style.width = `${f}%`;
  barra.append(relleno);
  const boton = crear("button", "fuerza-boton", "⚡ Practicar");
  boton.type = "button";
  boton.onclick = () => iniciarPractica(l.id);
  fila.append(barra, crear("span", "fuerza-texto", `${f} %`), boton);
  return fila;
}
function crearMetaDiaria() {
  const xp = estado.xpDia[fechaLocal(new Date())] || 0;
  const completa = xp >= META_DIARIA_XP;
  const pct = Math.min(100, Math.round((xp / META_DIARIA_XP) * 100));
  const bloque = crear("div", completa ? "meta-diaria hecha" : "meta-diaria");
  const barra = crear("div", "meta-barra");
  const relleno = crear("div", "meta-relleno");
  relleno.style.width = `${pct}%`;
  barra.append(relleno);
  bloque.append(
    crear("span", "meta-texto", completa ? "🎯 ¡Meta diaria cumplida!" : `🎯 Meta de hoy: ${xp} / ${META_DIARIA_XP} XP`),
    barra
  );
  return bloque;
}
function crearBotonRepaso(compacto = false) {
  const n = Object.keys(estado.repaso).length;
  const texto = compacto
    ? `🔁 Repasar errores pendientes (${n})`
    : n ? `🔁 Repasar ${n} ${n === 1 ? "pregunta" : "preguntas"}` : "Sin errores pendientes 🎉";
  const b = crear("button", "principal", texto);
  b.disabled = !compacto && !n;
  b.onclick = iniciarRepaso;
  return b;
}

function mostrarNiveles() {
  const xp = estado.xp;
  const nivel = nivelActual();
  const maxNivel = nivelMaximoPosible();
  const maxXP = xpMaximoTotal();
  const totalLecciones = totalLeccionesCount();
  const hechas = todasLasLecciones().filter(l => estado.hechas.includes(l.id)).length;
  const racha = rachaActiva() ? (estado.racha || 0) : 0;

  const volver = crear("button", "volver", "← Volver");
  volver.onclick = inicio;

  const resumen = crear("div", "niv-resumen");
  const stat = (etiqueta, valor) => {
    const s = crear("div", "niv-stat");
    s.append(crear("span", "niv-stat-valor", valor), crear("span", "niv-stat-etiqueta", etiqueta));
    return s;
  };
  resumen.append(
    stat("Nivel", `${nivel}/${maxNivel}`),
    stat("XP total", `${xp}/${maxXP}`),
    stat("Lecciones", `${hechas}/${totalLecciones}`),
    stat("Preguntas", String(totalPreguntasCount()))
  );

  const lista = crear("div", "niv-lista");
  for (let n = 1; n <= maxNivel; n++) {
    const inicioNivel = (n - 1) * XP_POR_NIVEL;
    const finNivel = Math.min(n * XP_POR_NIVEL, maxXP);
    const tramo = Math.max(1, finNivel - inicioNivel);
    let estadoNivel, texto, pct;

    if (xp >= finNivel && n < maxNivel) {
      estadoNivel = "hecho";
      pct = 100;
      texto = `Completado · ${tramo} / ${tramo} XP`;
    } else if (n === nivel) {
      const enNivel = Math.max(0, xp - inicioNivel);
      estadoNivel = xp >= maxXP ? "hecho" : "actual";
      pct = Math.min(100, Math.round((enNivel / tramo) * 100));
      texto = xp >= maxXP
        ? `Máximo alcanzado · ${enNivel} / ${tramo} XP`
        : `${enNivel} / ${tramo} XP · Faltan ${finNivel - xp} XP`;
    } else {
      estadoNivel = "bloqueado";
      pct = 0;
      texto = `0 / ${tramo} XP`;
    }

    const fila = crear("div", `niv-fila ${estadoNivel}`);
    const circulo = crear("div", "niv-circulo", estadoNivel === "hecho" ? "✓" : String(n));
    const info = crear("div", "niv-info");
    const barra = crear("div", "niv-barra");
    const relleno = crear("div", "niv-relleno");
    relleno.style.width = `${pct}%`;
    barra.append(relleno);
    info.append(crear("span", "niv-nombre", `Nivel ${n}`), barra, crear("span", "niv-texto", texto));
    fila.append(circulo, info);
    lista.append(fila);
  }

  const nota = crear("p", "etiqueta", `Racha activa: 🔥 ${racha} ${racha === 1 ? "día" : "días"} · Tope de nivel calculado por ${totalLecciones} lecciones y ${totalPreguntasCount()} preguntas.`);
  mostrar(volver, crear("h2", "titulo", "Tu avance"), resumen, lista, nota);
  app.classList.add("completa");
}

function inicio() {
  guardar();
  sincronizarHashCapitulo(null);
  pintarXP();
  pintarRacha();
  revisarLogros();
  pintarMenuInferior();
  const grid = crear("div", "grid");
  CAPITULOS.forEach(c => {
    const hechas = c.lecciones.filter(l => estado.hechas.includes(l.id)).length;
    const validacion = validarPrerrequisitoCapitulo(c);
    const b = crear("button", validacion.ok ? "tarjeta" : "tarjeta bloqueada");
    b.style.setProperty("--c", c.color);
    b.setAttribute("aria-disabled", String(!validacion.ok));
    b.append(
      crear("span", "icono", validacion.ok ? c.icono : "🔒"),
      crear("span", "nombre", c.titulo),
      crear("span", "prog", validacion.ok ? `${hechas}/${c.lecciones.length} lecciones` : `Completa «${validacion.anterior.titulo}»`)
    );
    if (insigniaGanada(c.id)) b.append(crear("span", "insignia-tarjeta", "🏅"));
    b.onclick = () => (validacion.ok ? ruta(c) : mostrarBloqueoCapitulo(c, validacion.anterior));
    grid.append(b);
  });
  mostrar(crear("h2", "titulo", "Elige tu tema favorito"), crearMetaDiaria(), grid, crearBotonRepaso(false));
}

function ruta(c) {
  const validacion = validarPrerrequisitoCapitulo(c);
  if (!validacion.ok) {
    return mostrarBloqueoCapitulo(c, validacion.anterior);
  }
  cap = c;
  sincronizarHashCapitulo(c.id);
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
    camino.append(crear("p", "nodo-titulo", `${l.titulo} (${l.preguntas.length} preg.)`), nodo);
    if (hecha) camino.append(crearFuerza(l));
  });
  mostrar(volver, crear("h2", "titulo", c.titulo), crearInsigniaCapitulo(c), camino);
}

function iniciarLeccion(i) {
  const validacion = validarPrerrequisitoCapitulo(cap);
  if (!validacion.ok) {
    return mostrarBloqueoCapitulo(cap, validacion.anterior);
  }
  modo = "leccion";
  volverA = () => ruta(cap);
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
  pregIdx = 0; vidas = VIDAS_MAX; aciertos = 0;
  inicioQuiz = Date.now();
  mostrarPregunta();
}

function mostrarPregunta() {
  const p = lec.preguntas[pregIdx];
  const salir = crear("button", "salir", "✕");
  salir.onclick = () => volverA();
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
  mostrar(cabecera, crear("h3", "", `${pregIdx + 1}/${lec.preguntas.length} · ${p.p}`), opciones, retro);
}

function responder(k, p, opciones, retro, boton) {
  opciones.querySelectorAll("button").forEach(b => (b.disabled = true));
  registrarRespuesta(lec.id === "repaso" ? repasoClaves[pregIdx] : `${lec.id}:${pregIdx}`, k === p.r);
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
  const hoyStr = fechaLocal(new Date());
  const esPractica = modo === "practica";

  // Guardia estricta antes de registrar XP o avance de capítulo
  if (modo !== "repaso") {
    const capObjetivo = cap || capituloDe(lec.id);
    const validacion = validarPrerrequisitoCapitulo(capObjetivo);
    if (!validacion.ok) {
      return mostrarBloqueoCapitulo(capObjetivo, validacion.anterior);
    }
  }

  let ganado = aciertos * (esPractica ? XP_POR_PRACTICA : XP_POR_PREGUNTA) + vidas * BONO_VIDA_XP;
  if (modo === "leccion" && aprobada && !estado.hechas.includes(lec.id)) {
    estado.hechas.push(lec.id);
    ganado += BONO_LECCION_XP;
  }

  const xpAntes = estado.xp;
  estado.xp = Math.min(xpMaximoTotal(), estado.xp + ganado);
  const ganadoReal = estado.xp - xpAntes;

  const xpHoyAntes = estado.xpDia[hoyStr] || 0;
  estado.xpDia[hoyStr] = xpHoyAntes + ganadoReal;
  const metaCumplida = xpHoyAntes < META_DIARIA_XP && estado.xpDia[hoyStr] >= META_DIARIA_XP;

  if (aprobada) {
    actualizarRacha();
    if (modo !== "repaso") estado.fuerza[lec.id] = hoyStr;
    if (esPractica) estado.practicas = (estado.practicas || 0) + 1;
  }
  if (aciertos === total) estado.quizPerfecto = true;
  estado.segundosPractica += Math.max(0, Math.round((Date.now() - inicioQuiz) / 1000));
  revisarLogros();
  guardar();
  pintarXP();
  pintarRacha();

  const tiempoSeg = Math.round((Date.now() - inicioQuiz) / 1000);
  return mostrarResultado({ total, aciertos, ganado: ganadoReal, aprobada, tiempoSeg, metaCumplida });
}

function mostrarResultado({ total, aciertos, ganado, aprobada, tiempoSeg, metaCumplida }) {
  const porcentaje = Math.round((aciertos / total) * 100);
  const minutos = Math.floor(tiempoSeg / 60);
  const segundos = String(tiempoSeg % 60).padStart(2, "0");
  const esRepaso = modo === "repaso";
  const esPractica = modo === "practica";
  const titulo = porcentaje === 100 ? "¡Perfecto!" : aprobada ? "¡Cuánta energía!" : "Sigue practicando";
  const subtitulo = esPractica
    ? (aprobada ? `Fuerza de «${lec.titulo}» restaurada al 100 %` : "Aún no llegas al 60 %. Vuelve a practicar.")
    : aprobada ? `Nivel ${nivelActual()}/${nivelMaximoPosible()} · ¡Buen avance!` : "Repasa la discusión y vuelve a intentarlo.";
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

  const textoBoton = esRepaso
    ? (hayRepasoPendiente() ? "SEGUIR REPASANDO" : "VOLVER AL INICIO")
    : esPractica
      ? (aprobada ? "CONTINUAR" : "PRACTICAR DE NUEVO")
      : (aprobada ? "RECIBIR EXP" : "REINTENTAR");
  const boton = crear("button", "res-boton", textoBoton);
  if (esRepaso) boton.onclick = hayRepasoPendiente() ? iniciarRepaso : inicio;
  else if (esPractica) boton.onclick = aprobada ? () => ruta(capituloDe(lec.id)) : () => iniciarPractica(lec.id);
  else boton.onclick = aprobada ? () => ruta(cap) : iniciarQuiz;

  const avisoMeta = metaCumplida ? [crear("p", "res-meta", "🎯 ¡Meta diaria de XP cumplida!")] : [];

  mostrar(
    crear("div", "res-personaje", aprobada ? "🏃" : "🤔"),
    crear("h2", "res-titulo", titulo),
    crear("p", "res-subtitulo", subtitulo),
    crear("p", "estrellas", "★".repeat(estrellasNum) + "☆".repeat(3 - estrellasNum)),
    stats,
    ...avisoMeta,
    ...(!esRepaso && hayRepasoPendiente() ? [crearBotonRepaso(true)] : []),
    boton
  );
  app.classList.add("completa");
}

function resolverDeeplinkInicial() {
  const params = new URLSearchParams(window.location.search);
  const hashMatch = window.location.hash.match(/^#cap=([^&]+)/);
  const capId = hashMatch ? decodeURIComponent(hashMatch[1]) : params.get("cap");
  if (!capId) return inicio();
  const objetivo = CAPITULOS.find(c => c.id === capId);
  if (!objetivo) return inicio();
  const validacion = validarPrerrequisitoCapitulo(objetivo);
  if (!validacion.ok) {
    pintarXP();
    pintarRacha();
    pintarMenuInferior();
    return mostrarBloqueoCapitulo(objetivo, validacion.anterior);
  }
  return ruta(objetivo);
}

window.addEventListener("hashchange", () => {
  const match = window.location.hash.match(/^#cap=([^&]+)/);
  if (!match) return;
  const objetivo = CAPITULOS.find(c => c.id === decodeURIComponent(match[1]));
  if (!objetivo) return inicio();
  const validacion = validarPrerrequisitoCapitulo(objetivo);
  if (!validacion.ok) return mostrarBloqueoCapitulo(objetivo, validacion.anterior);
  ruta(objetivo);
});

resolverDeeplinkInicial();

// Visor de la célula animal
const viewer = document.getElementById("viewer-celula");
if (viewer) {
  customElements.whenDefined("model-viewer").then(() => {
    const progressBar = viewer.querySelector(".progress-bar");
    const updateBar = viewer.querySelector(".update-bar");
    const info = document.getElementById("info-panel");
    const resetBtn = document.getElementById("reset-view");

    viewer.addEventListener("progress", (event) => {
      const progress = event.detail.totalProgress;
      if (updateBar) updateBar.style.width = `${Math.round(progress * 100)}%`;
      if (progressBar) progressBar.classList.toggle("hide", progress >= 1);
    });

    viewer.addEventListener("error", () => {
      if (progressBar) progressBar.classList.add("hide");
      info.textContent = "No se pudo cargar el modelo 3D. Revisa que celula_animal.glb esté en la misma carpeta y que la página se abra desde un servidor local.";
      info.hidden = false;
    });

    document.querySelectorAll("#vista-celula .Hotspot").forEach((hotspot) => {
      hotspot.addEventListener("click", () => {
        viewer.cameraTarget = hotspot.dataset.position;
        const title = document.createElement("strong");
        title.textContent = hotspot.querySelector(".HotspotAnnotation").textContent;
        const description = document.createElement("p");
        description.textContent = hotspot.dataset.description;
        description.style.margin = "6px 0 0";
        info.replaceChildren(title, description);
        info.hidden = false;
      });
    });

    resetBtn.addEventListener("click", () => {
      viewer.cameraTarget = "auto auto auto";
      viewer.cameraOrbit = "auto auto auto";
      info.hidden = true;
    });
  });
}

// Visor de la célula vegetal
const viewerVegetal = document.getElementById("viewer-vegetal");
if (viewerVegetal) {
  customElements.whenDefined("model-viewer").then(() => {
    const progressBarV = viewerVegetal.querySelector(".progress-bar");
    const updateBarV = viewerVegetal.querySelector(".update-bar");
    const infoV = document.getElementById("info-celula");
    const resetV = document.getElementById("reset-celula");

    viewerVegetal.addEventListener("progress", (event) => {
      const progress = event.detail.totalProgress;
      if (updateBarV) updateBarV.style.width = `${Math.round(progress * 100)}%`;
      if (progressBarV) progressBarV.classList.toggle("hide", progress >= 1);
    });

    viewerVegetal.addEventListener("error", () => {
      if (progressBarV) progressBarV.classList.add("hide");
      infoV.textContent = "No se pudo cargar el modelo 3D de la célula vegetal. Revisa que celula_vegetal.glb esté en la misma carpeta y que la página se abra desde un servidor local.";
      infoV.hidden = false;
    });

    document.querySelectorAll("#vista-celula-vegetal .Hotspot").forEach((hotspot) => {
      hotspot.addEventListener("click", () => {
        viewerVegetal.cameraTarget = hotspot.dataset.position;
        const title = document.createElement("strong");
        title.textContent = hotspot.querySelector(".HotspotAnnotation").textContent;
        const description = document.createElement("p");
        description.textContent = hotspot.dataset.description;
        description.style.margin = "6px 0 0";
        infoV.replaceChildren(title, description);
        infoV.hidden = false;
      });
    });

    resetV.addEventListener("click", () => {
      viewerVegetal.cameraTarget = "auto auto auto";
      viewerVegetal.cameraOrbit = "auto auto auto";
      infoV.hidden = true;
    });
  });
}

// Pantalla de bienvenida
const bienvenida = document.getElementById("bienvenida");
const botonEmpezar = document.getElementById("boton-empezar");
if (bienvenida && botonEmpezar) {
  botonEmpezar.addEventListener("click", () => { bienvenida.hidden = true; });
}
