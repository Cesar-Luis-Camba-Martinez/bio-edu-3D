using System;
using System.Security.Cryptography;
using MySql.Data.MySqlClient;

namespace SistemaLogin
{
    public static class ConexionBD
    {
        private static readonly string cadenaConexion =
            "Server=localhost;" +
            "Port=3306;" +
            "Database=sistema_login;" +
            "Uid=root;" +
            "Pwd=TU_CONTRASEÑA;";

        private const int Iteraciones = 210000;

        public static MySqlConnection ObtenerConexion()
        {
            return new MySqlConnection(cadenaConexion);
        }

        public static bool ProbarConexion()
        {
            using (MySqlConnection conexion = ObtenerConexion())
            {
                conexion.Open();
                return conexion.State ==
                       System.Data.ConnectionState.Open;
            }
        }

        public static bool ValidarCredenciales(
            string usuario,
            string contrasena)
        {
            const string consulta =
                @"SELECT contrasena_hash
                  FROM usuarios
                  WHERE usuario = @usuario
                  LIMIT 1;";

            using (MySqlConnection conexion = ObtenerConexion())
            {
                conexion.Open();

                using (MySqlCommand comando =
                       new MySqlCommand(consulta, conexion))
                {
                    comando.Parameters.AddWithValue(
                        "@usuario", usuario);

                    object resultado = comando.ExecuteScalar();

                    if (resultado == null ||
                        resultado == DBNull.Value)
                    {
                        return false;
                    }

                    string hashAlmacenado = resultado.ToString();

                    return VerificarContrasena(
                        contrasena,
                        hashAlmacenado
                    );
                }
            }
        }

        public static string CrearHashContrasena(
            string contrasena)
        {
            byte[] salt = RandomNumberGenerator.GetBytes(16);

            byte[] hash = Rfc2898DeriveBytes.Pbkdf2(
                contrasena,
                salt,
                Iteraciones,
                HashAlgorithmName.SHA256,
                32
            );

            return Iteraciones + "." +
                   Convert.ToBase64String(salt) + "." +
                   Convert.ToBase64String(hash);
        }

        private static bool VerificarContrasena(
            string contrasena,
            string hashAlmacenado)
        {
            try
            {
                string[] partes = hashAlmacenado.Split('.');

                if (partes.Length != 3)
                    return false;

                int iteraciones = int.Parse(partes[0]);

                if (iteraciones < 100000 ||
                    iteraciones > 1000000)
                    return false;

                byte[] salt =
                    Convert.FromBase64String(partes[1]);

                byte[] hashOriginal =
                    Convert.FromBase64String(partes[2]);

                byte[] hashIngresado =
                    Rfc2898DeriveBytes.Pbkdf2(
                        contrasena,
                        salt,
                        iteraciones,
                        HashAlgorithmName.SHA256,
                        hashOriginal.Length
                    );

                return CryptographicOperations.FixedTimeEquals(
                    hashOriginal,
                    hashIngresado
                );
            }
            catch (FormatException)
            {
                return false;
            }
            catch (ArgumentException)
            {
                return false;
            }
        }
    }
}
