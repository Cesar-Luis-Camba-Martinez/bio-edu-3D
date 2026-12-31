using System;
using System.Collections.Generic;
using System.Globalization;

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
        public const int XpPorPractica = 5;
        public const int PerdidaFuerzaPorDia = 15;
        public const int MetaDiariaXp = 30;
        public const int DiasParaProtector = 7;
        public const int MaxProtectores = 2;

        public int Xp { get; private set; }
        public int Practicas { get; private set; }
        public int Protectores { get; private set; }
        public HashSet<string> Completadas { get; } = new();
        public Dictionary<string, string> UltimaPractica { get; } = new();
        public Dictionary<string, int> XpPorDia { get; } = new();

        public int Nivel => Xp / 100 + 1;

        // Si se pasa el día (yyyy-MM-dd), también se acumula el XP de ese día y la fuerza de la lección.
        public int RegistrarLeccion(ResultadoLeccion r, string? hoy = null)
        {
            if (r.Total <= 0) throw new ArgumentException("El total debe ser mayor que cero.");

            int ganado = r.Aciertos * XpPorAcierto + r.Vidas * XpPorVida;
            double proporcion = (double)r.Aciertos / r.Total;

            if (proporcion >= UmbralAprobacion)
            {
                if (Completadas.Add(r.LeccionId)) ganado += XpBonoCompletar;
                if (hoy != null) UltimaPractica[r.LeccionId] = hoy;
            }

            Xp += ganado;
            if (hoy != null) SumarXpDia(hoy, ganado);
            return ganado;
        }

        // Práctica de fortalecimiento: solo para lecciones ya completadas. No da bono de completar.
        public int RegistrarPractica(ResultadoLeccion r, string hoy)
        {
            if (r.Total <= 0) throw new ArgumentException("El total debe ser mayor que cero.");
            if (!Completadas.Contains(r.LeccionId))
                throw new InvalidOperationException("Solo se practican lecciones completadas.");

            int ganado = r.Aciertos * XpPorPractica + r.Vidas * XpPorVida;
            Xp += ganado;
            SumarXpDia(hoy, ganado);

            if ((double)r.Aciertos / r.Total >= UmbralAprobacion)
            {
                UltimaPractica[r.LeccionId] = hoy;
                Practicas++;
            }
            return ganado;
        }

        public int FortalezaDe(string leccionId, string hoy) =>
            Fortaleza(UltimaPractica.TryGetValue(leccionId, out var f) ? f : null, hoy);

        // La fuerza empieza en 100 y baja PerdidaFuerzaPorDia cada día desde la última práctica.
        public static int Fortaleza(string? ultimaPractica, string hoy)
        {
            if (string.IsNullOrEmpty(ultimaPractica)) return 0;
            int dias = Math.Max(0, DiasEntre(ultimaPractica!, hoy));
            return Math.Max(0, 100 - PerdidaFuerzaPorDia * dias);
        }

        public static int DiasEntre(string desde, string hasta)
        {
            var a = DateTime.ParseExact(desde, "yyyy-MM-dd", CultureInfo.InvariantCulture);
            var b = DateTime.ParseExact(hasta, "yyyy-MM-dd", CultureInfo.InvariantCulture);
            return (int)(b - a).TotalDays;
        }

        public bool MetaCumplida(string dia) =>
            XpPorDia.TryGetValue(dia, out var xp) && xp >= MetaDiariaXp;

        // Un protector cubre exactamente un día perdido. Sin protector, la racha se corta a partir de dos días sin practicar.
        public bool RachaSigueViva(int diasDesdeUltimoDia) =>
            diasDesdeUltimoDia <= 1 || (diasDesdeUltimoDia == 2 && Protectores > 0);

        public bool UsarProtector()
        {
            if (Protectores == 0) return false;
            Protectores--;
            return true;
        }

        public void GanarProtectorSiCorresponde(int racha)
        {
            if (racha > 0 && racha % DiasParaProtector == 0 && Protectores < MaxProtectores) Protectores++;
        }

        private void SumarXpDia(string dia, int xp) =>
            XpPorDia[dia] = (XpPorDia.TryGetValue(dia, out var previo) ? previo : 0) + xp;

        // Una lección está libre si es la primera o si la anterior ya está completada.
        public static bool Desbloqueada(IReadOnlyList<string> orden, int indice, ISet<string> completadas) =>
            indice == 0 || completadas.Contains(orden[indice - 1]);
    }
}
