using System;
using System.Collections.Generic;

namespace BioQuest.Modelo
{
    // Resultado de una lección: aciertos sobre total y vidas que quedaron.
    public record ResultadoLeccion(string LeccionId, int Aciertos, int Total, int Vidas);

    // Reglas de progreso; mismas constantes que script.js.
    public class Progreso
    {
        public const int XpPorAcierto = 10;
        public const int XpPorVida = 2;
        public const int XpBonoCompletar = 20;
        public const double UmbralAprobacion = 0.6;

        public int Xp { get; private set; }
        public HashSet<string> Completadas { get; } = new();

        public int Nivel => Xp / 100 + 1;

        public int RegistrarLeccion(ResultadoLeccion r)
        {
            if (r.Total <= 0) throw new ArgumentException("El total debe ser mayor que cero.");

            int ganado = r.Aciertos * XpPorAcierto + r.Vidas * XpPorVida;
            double proporcion = (double)r.Aciertos / r.Total;

            if (proporcion >= UmbralAprobacion && Completadas.Add(r.LeccionId))
                ganado += XpBonoCompletar;

            Xp += ganado;
            return ganado;
        }

        // Una lección está libre si es la primera o si la anterior ya está completada.
        public static bool Desbloqueada(IReadOnlyList<string> orden, int indice, ISet<string> completadas) =>
            indice == 0 || completadas.Contains(orden[indice - 1]);
    }
}
