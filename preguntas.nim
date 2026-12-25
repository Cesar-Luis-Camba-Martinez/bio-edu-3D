# Genera preguntas de práctica desde modulos/catalogo.json (el mismo archivo que usa el visor 3D).
# Ejecutar desde esta carpeta: nim r --hints:off nim/preguntas.nim modulos/catalogo.json
import std/[json, strformat, os]

let ruta = if paramCount() > 0: paramStr(1) else: "modulos/catalogo.json"

if not fileExists(ruta):
  stderr.writeLine &"No existe {ruta}. Ejecute primero el generador Java."
  quit(2)

let datos = parseFile(ruta)

for modulo in datos["modulos"]:
  let titulo = modulo["titulo"].getStr()
  let curriculo = modulo["curriculo"].getStr()
  echo &"== {titulo} ({curriculo}) =="
  var n = 0
  for parte in modulo["partes"]:
    inc n
    let pista = parte["descripcion"].getStr()
    let respuesta = parte["nombre"].getStr()
    echo &"{n}. ¿Qué estructura cumple esta función? {pista}"
    echo &"   Respuesta: {respuesta}"
  echo ""
