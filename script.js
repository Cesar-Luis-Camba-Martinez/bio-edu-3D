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
          { p: "¿Qué componente forma la base estructural de la membrana?", o: ["Proteínas globulares", "Fosfolípidos en bicapa", "Almidón"], r: 1, exp: "La bicapa lipídica es la base de la membrana plasmática." }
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
          { p: "¿Qué organelo carece de membrana?", o: ["Retículo endoplásmico", "Ribosoma", "Aparato de Golgi"], r: 1, exp: "Los ribosomas están formados por ARN ribosómico y proteínas, sin membrana." }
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
          { p: "¿Qué alelo se manifiesta en el fenotipo cuando hay uno dominante y uno recesivo?", o: ["El recesivo", "El dominante", "Ninguno de los dos"], r: 1, exp: "El alelo dominante se expresa aunque esté en un solo ejemplar." }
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
          { p: "¿Qué agente puede aumentar la frecuencia de mutaciones?", o: ["Radiación ultravioleta", "El agua potable", "El oxígeno del aire"], r: 0, exp: "La radiación UV puede dañar el ADN y provocar mutaciones." }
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
          { p: "¿Qué es una población?", o: ["Un grupo de individuos de la misma especie que se reproducen entre sí", "Un conjunto de especies de un mismo lugar", "Un solo organismo con muchas células"], r: 0, exp: "Una población reúne individuos de la misma especie en un área determinada." }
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
          { p: "¿Qué tipo de especiación se debe a una barrera geográfica?", o: ["Alopátrica", "Simpátrica", "Poliploide"], r: 0, exp: "En la especiación alopátrica, un río o una montaña separan a las poblaciones." }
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
          { p: "¿Qué tipo de estructura es el ala de un murciélago frente a la mano humana?", o: ["Homóloga", "Análoga", "Vestigial siempre"], r: 0, exp: "Tienen el mismo origen embrionario, aunque cumplen funciones distintas." }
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
          { p: "¿Qué tejido transmite impulsos eléctricos?", o: ["Conectivo", "Nervioso", "Epitelial"], r: 1, exp: "Las neuronas forman el tejido nervioso." }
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
          { p: "¿Cuál de estos es un órgano?", o: ["El corazón", "La glucosa", "La queratina"], r: 0, exp: "El corazón está formado por varios tejidos que cumplen una función." }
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
          { p: "¿Qué gas se consume en la respiración aerobia?", o: ["Oxígeno", "Dióxido de carbono", "Nitrógeno"], r: 0, exp: "El oxígeno es el aceptor final de electrones en la cadena respiratoria." }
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
          { p: "¿Qué tipo de digestión realizan los hongos?", o: ["Extracelular", "Intracelular solamente", "Ninguna"], r: 0, exp: "Liberan enzimas al medio y después absorben las moléculas simples." }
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
          { p: "¿Qué sustancia transmite el impulso en la sinapsis química?", o: ["Neurotransmisores", "ADN", "Hemoglobina"], r: 0, exp: "Los neurotransmisores se unen a receptores de la neurona siguiente." }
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
          { p: "¿Qué parte del encéfalo coordina los movimientos y mantiene el equilibrio?", o: ["Cerebelo", "Bulbo raquídeo", "Hipotálamo"], r: 0, exp: "El cerebelo coordina el movimiento voluntario y ayuda a mantener el equilibrio." }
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
          { p: "¿Dónde se integra la respuesta de un arco reflejo simple?", o: ["En la médula espinal", "En la corteza cerebral", "En el corazón"], r: 0, exp: "La médula integra la señal y envía la respuesta sin pasar por el cerebro." }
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
      },
      {
        id: "ciclo-celular", titulo: "Ciclo celular",
        dialogo: [
          ["Ana", "El ciclo celular tiene una fase de crecimiento, una de copia del ADN y otra de división."],
          ["Diego", "¿Cómo se llama la fase de copia?"],
          ["Ana", "Interfase, y dentro de ella ocurre la fase S."]
        ],
        preguntas: [
          { p: "¿En qué fase se duplica el ADN?", o: ["Fase S", "Fase G1", "Citocinesis"], r: 0, exp: "Durante la fase S del interfase se replica el material genético." },
          { p: "¿Qué ocurre en la citocinesis?", o: ["Se divide el citoplasma", "Se duplica el ADN", "Se forman los gametos"], r: 0, exp: "La citocinesis separa el citoplasma y forma dos células." }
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
          { p: "¿En qué fase se separan las cromátidas hermanas?", o: ["Anafase", "Interfase", "Profase"], r: 0, exp: "En la anafase las cromátidas se desplazan hacia polos opuestos." }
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
          { p: "¿Cómo se llama el conjunto de cadenas tróficas interconectadas?", o: ["Red trófica", "Cadena alimentaria única", "Bioma"], r: 0, exp: "Una red trófica muestra las múltiples relaciones alimentarias del ecosistema." }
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
          { p: "¿Qué gas forma la mayor parte del aire?", o: ["Nitrógeno", "Oxígeno", "Dióxido de carbono"], r: 0, exp: "El nitrógeno constituye alrededor del 78% de la atmósfera." }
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
          { p: "¿Qué reino agrupa a los organismos pluricelulares fotosintéticos con pared de celulosa?", o: ["Plantas", "Animales", "Protistas"], r: 0, exp: "Las plantas fotosintetizan y tienen pared celular de celulosa." }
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
          { p: "¿Qué se obtiene al final de la clave?", o: ["La identificación del organismo", "El peso del organismo", "La edad del organismo"], r: 0, exp: "La clave conduce al nombre del grupo al que pertenece el organismo." }
        ]
      }
    ]
  }
];

function rachaActiva() {
  const hoy = new Date();
  const ayer = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 1);
  return estado.ultimoDia === fechaLocal(hoy) || estado.ultimoDia === fechaLocal(ayer);
}

function mostrarRacha() {
  const total = rachaActiva() ? (estado.racha || 0) : 0;
  const practicados = estado.dias || [];
  const hoy = new Date();
  const anio = hoy.getFullYear();
  const mes = hoy.getMonth();

  const volver = crear("button", "volver", "← Volver");
  volver.onclick = inicio;

  const resumen = crear("div", "racha-cabecera");
  const textos = crear("div", "racha-textos");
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
    const clases = ["dia"];
    if (fechaLocal(fecha) === fechaLocal(hoy)) clases.push("hoy");
    else if (fecha > hoy) clases.push("futuro");
    if (practicados.includes(fechaLocal(fecha))) clases.push("practicado");
    grid.append(crear("span", clases.join(" "), String(d)));
  }
  calendario.append(grid);

  mostrar(volver, crear("h2", "titulo", "Días de racha"), resumen, calendario);
  app.classList.add("completa");
}

// ---- Logros (medallas) ----
const LOGROS = [
  { id: "primera", icono: "🥇", titulo: "Primera lección", desc: "Aprueba tu primera lección", cumple: () => estado.hechas.length >= 1 },
  { id: "capitulo", icono: "🏆", titulo: "Capítulo completo", desc: "Completa todas las lecciones de un capítulo", cumple: () => CAPITULOS.some(c => c.lecciones.every(l => estado.hechas.includes(l.id))) },
  { id: "perfecto", icono: "💯", titulo: "Quiz perfecto", desc: "Responde todas las preguntas de un quiz sin fallar", cumple: () => !!estado.quizPerfecto }
];

function revisarLogros() {
  const ganados = estado.logros || [];
  const nuevos = LOGROS.filter(l => !ganados.includes(l.id) && l.cumple()).map(l => l.id);
  if (nuevos.length) {
    estado.logros = [...ganados, ...nuevos];
    guardar();
  }
}

function crearLogros() {
  const bloque = crear("div", "logros");
  bloque.append(crear("h3", "logros-titulo", "Logros"));
  const fila = crear("div", "logros-lista");
  LOGROS.forEach(l => {
    const ganado = (estado.logros || []).includes(l.id);
    const medalla = crear("div", ganado ? "logro ganado" : "logro bloqueado");
    medalla.title = l.desc;
    medalla.append(
      crear("span", "logro-icono", ganado ? l.icono : "🔒"),
      crear("span", "logro-nombre", l.titulo),
      crear("span", "logro-desc", l.desc)
    );
    fila.append(medalla);
  });
  bloque.append(fila);
  return bloque;
}

// ---- Repaso de errores ----
// estado.repaso = { "leccion:indice": { fallos, racha } }
// Una pregunta sale del repaso al acertarla dos veces seguidas.
let repasoClaves = [];

function buscarLeccion(id) {
  return CAPITULOS.flatMap(c => c.lecciones).find(l => l.id === id);
}
function hayRepasoPendiente() {
  return Object.keys(estado.repaso || {}).length > 0;
}
function registrarRespuesta(clave, correcta) {
  if (!estado.repaso) estado.repaso = {};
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
  // Las preguntas más difíciles primero, en lotes de 10
  const lote = Object.entries(estado.repaso || {})
    .sort((a, b) => b[1].fallos - a[1].fallos)
    .slice(0, 10);
  repasoClaves = lote.map(([clave]) => clave);
  const preguntas = repasoClaves.map(clave => {
    const [id, idx] = clave.split(":");
    return buscarLeccion(id).preguntas[Number(idx)];
  });
  cap = { id: "repaso", titulo: "Repaso de errores", icono: "🔁", color: "#f97316", lecciones: [] };
  lec = { id: "repaso", titulo: "Repaso de errores", dialogo: [], preguntas };
  iniciarQuiz();
}
function crearRepaso() {
  const n = Object.keys(estado.repaso || {}).length;
  const b = crear("button", "principal", n ? `🔁 Repasar ${n} ${n === 1 ? "pregunta" : "preguntas"}` : "Sin errores pendientes 🎉");
  b.disabled = !n;
  b.onclick = iniciarRepaso;
  return b;
}
function crearBotonRepaso() {
  const n = Object.keys(estado.repaso || {}).length;
  const b = crear("button", "principal", `🔁 Repasar errores pendientes (${n})`);
  b.onclick = iniciarRepaso;
  return b;
}

// ---- Catálogo de modelos 3D (modulos/catalogo.json, generado por CatalogoModelos.java) ----
async function mostrarModelos() {
  const volver = crear("button", "volver", "← Volver");
  volver.onclick = inicio;

  let datos;
  try {
    const res = await fetch("modulos/catalogo.json");
    if (!res.ok) throw new Error(res.status);
    datos = await res.json();
  } catch {
    mostrar(
      volver,
      crear("h2", "titulo", "Modelos 3D"),
      crear("p", "", "No se pudo cargar modulos/catalogo.json. Genera el catálogo con CatalogoModelos y abre la app desde un servidor local.")
    );
    return;
  }

  const lista = crear("div", "modelos");
  datos.modulos.forEach(m => {
    const tarjeta = crear("button", "tarjeta modelo");
    tarjeta.append(
      crear("span", "nombre", m.titulo),
      crear("span", "prog", m.curriculo),
      crear("span", "prog", `${m.partes.length} partes`)
    );
    tarjeta.onclick = () => mostrarPartes(m);
    lista.append(tarjeta);
  });
  mostrar(volver, crear("h2", "titulo", "Modelos 3D"), lista);
}

function mostrarPartes(m) {
  const volver = crear("button", "volver", "← Modelos");
  volver.onclick = mostrarModelos;

  const lista = crear("div", "partes");
  m.partes.forEach(p => {
    const item = crear("div", "burbuja");
    item.append(crear("strong", "", p.nombre), crear("p", "", p.descripcion));
    lista.append(item);
  });
  const extra = m.archivo ? [botonVisor(m)] : [];
  mostrar(volver, crear("h2", "titulo", m.titulo), crear("p", "etiqueta", m.curriculo), ...extra, lista);
}

function botonVisor(m) {
  const b = crear("button", "principal", "👁️ Ver modelo 3D");
  b.onclick = () => mostrarVisor(m);
  return b;
}

function mostrarVisor(m) {
  const volver = crear("button", "volver", "← Partes");
  volver.onclick = () => mostrarPartes(m);

  const visor = document.createElement("model-viewer");
  visor.setAttribute("src", m.archivo);
  visor.setAttribute("alt", m.titulo);
  visor.setAttribute("camera-controls", "");
  visor.setAttribute("auto-rotate", "");
  visor.style.width = "100%";
  visor.style.height = "60vh";
  visor.addEventListener("error", () => {
    visor.replaceWith(crear("p", "", `No se pudo cargar el modelo ${m.archivo}. Verifica que el archivo exista en la carpeta modelos.`));
  });

  mostrar(volver, crear("h2", "titulo", m.titulo), visor);
}

function crearBotonModelos() {
  const b = crear("button", "principal", "🧬 Explorar modelos 3D");
  b.onclick = mostrarModelos;
  return b;
}

// ---- Pantalla de niveles ----
const XP_POR_NIVEL = 100;
const NIVEL_MAX = 10;

function mostrarNiveles() {
  const xp = estado.xp;
  const nivelActual = Math.min(Math.floor(xp / XP_POR_NIVEL) + 1, NIVEL_MAX);
  const totalLecciones = CAPITULOS.reduce((n, c) => n + c.lecciones.length, 0);

  const volver = crear("button", "volver", "← Volver");
  volver.onclick = inicio;

  const resumen = crear("div", "niveles-resumen");
  [
    ["Nivel actual", nivelActual],
    ["XP total", xp],
    ["Lecciones", `${estado.hechas.length}/${totalLecciones}`],
    ["Racha", `${estado.racha || 0} 🔥`]
  ].forEach(([etiqueta, valor]) => {
    const dato = crear("div", "niveles-dato");
    dato.append(crear("span", "niveles-etiqueta", etiqueta), crear("strong", "niveles-valor", String(valor)));
    resumen.append(dato);
  });

  const lista = crear("div", "niveles-lista");
  for (let i = 1; i <= NIVEL_MAX; i++) {
    const inicioNivel = (i - 1) * XP_POR_NIVEL;
    const finNivel = i * XP_POR_NIVEL;
    const completo = xp >= finNivel;
    const actual = !completo && i === nivelActual;
    const clase = completo ? "completo" : actual ? "actual" : "bloqueado";

    const progreso = completo ? XP_POR_NIVEL : Math.max(0, Math.min(XP_POR_NIVEL, xp - inicioNivel));
    const detalle = completo ? "Completado" : actual ? `Faltan ${finNivel - xp} XP` : "Por desbloquear";

    const fila = crear("div", `nivel ${clase}`);
    const info = crear("div", "nivel-info");
    const barra = crear("div", "nivel-barra");
    const relleno = crear("div", "nivel-relleno");
    relleno.style.width = `${(progreso / XP_POR_NIVEL) * 100}%`;
    barra.append(relleno);
    info.append(
      crear("strong", "", `Nivel ${i}`),
      barra,
      crear("span", "nivel-texto", `${progreso} / ${XP_POR_NIVEL} XP · ${detalle}`)
    );
    fila.append(crear("span", "nivel-nodo", completo ? "✓" : String(i)), info);
    lista.append(fila);
  }

  mostrar(volver, crear("h2", "titulo", "Tu avance por nivel"), resumen, lista);
  app.classList.add("completa");
}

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

// ---- Racha diaria ----
function fechaLocal(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function actualizarRacha() {
  const hoy = new Date();
  const ayer = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 1);
  const hoyStr = fechaLocal(hoy);
  if (estado.ultimoDia === hoyStr) return;
  estado.racha = estado.ultimoDia === fechaLocal(ayer) ? (estado.racha || 0) + 1 : 1;
  estado.ultimoDia = hoyStr;
  estado.dias = [...(estado.dias || []), hoyStr];
}
function pintarRacha() {
  let el = document.getElementById("racha");
  if (!el) {
    el = crear("span", "racha");
    el.id = "racha";
    el.onclick = mostrarRacha;
    xpEl.insertAdjacentElement("afterend", el);
  }
  const hoy = new Date();
  const ayer = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - 1);
  // La racha solo se muestra como activa si hubo una lección hoy o ayer
  const activa = estado.ultimoDia === fechaLocal(hoy) || estado.ultimoDia === fechaLocal(ayer);
  const dias = activa ? (estado.racha || 0) : 0;
  el.textContent = `🔥 ${dias} ${dias === 1 ? "día" : "días"}`;
}
function crear(tag, clase, texto) {
  const n = document.createElement(tag);
  if (clase) n.className = clase;
  if (texto !== undefined) n.textContent = texto;
  return n;
}
function pintarXP() {
  xpEl.onclick = mostrarNiveles;
  xpEl.style.cursor = "pointer";
  xpEl.textContent = `⭐ ${estado.xp} XP · Nivel ${Math.floor(estado.xp / 100) + 1}`;
}
function mostrar(...nodos) {
  app.classList.remove("completa");
  app.replaceChildren(...nodos);
  window.scrollTo(0, 0);
}

function inicio() {
  pintarXP();
  pintarRacha();
  revisarLogros();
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
  mostrar(crear("h2", "titulo", "Elige tu tema favorito"), grid, crearRepaso(), crearBotonModelos(), crearLogros());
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
  let ganado = aciertos * 10 + vidas * 2;
  if (aprobada && lec.id !== "repaso" && !estado.hechas.includes(lec.id)) {
    estado.hechas.push(lec.id);
    ganado += 20;
  }
  estado.xp += ganado;
  if (aprobada) actualizarRacha();
  if (aciertos === total) estado.quizPerfecto = true;
  revisarLogros();
  guardar();
  pintarXP();
  pintarRacha();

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

  const esRepaso = lec.id === "repaso";
  const boton = crear("button", "res-boton",
    esRepaso ? (hayRepasoPendiente() ? "SEGUIR REPASANDO" : "VOLVER AL INICIO") : aprobada ? "RECIBIR EXP" : "REINTENTAR");
  boton.onclick = esRepaso ? (hayRepasoPendiente() ? iniciarRepaso : inicio) : aprobada ? () => ruta(cap) : iniciarQuiz;

  mostrar(
    crear("div", "res-personaje", aprobada ? "🏃" : "🤔"),
    crear("h2", "res-titulo", titulo),
    crear("p", "res-subtitulo", subtitulo),
    crear("p", "estrellas", "★".repeat(estrellasNum) + "☆".repeat(3 - estrellasNum)),
    stats,
    ...(!esRepaso && hayRepasoPendiente() ? [crearBotonRepaso()] : []),
    boton
  );
  app.classList.add("completa");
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
