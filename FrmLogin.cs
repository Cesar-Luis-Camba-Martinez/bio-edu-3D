
using System;
using System.Drawing;
using System.Windows.Forms;

namespace SistemaLogin
{
    public class FrmLogin : Form
    {
        private Label lblTitulo;
        private Label lblUsuario;
        private Label lblContrasena;

        private TextBox txtUsuario;
        private TextBox txtContrasena;

        private Button btnIngresar;
        private Button btnSalir;

        private CheckBox chkMostrar;

        public FrmLogin()
        {
            InicializarFormulario();
            InicializarComponentes();
        }

        private void InicializarFormulario()
        {
            Text = "Sistema de inicio de sesión";
            Size = new Size(430, 380);
            StartPosition = FormStartPosition.CenterScreen;
            FormBorderStyle = FormBorderStyle.FixedSingle;
            MaximizeBox = false;
            BackColor = Color.White;
        }

        private void InicializarComponentes()
        {
            lblTitulo = new Label
            {
                Text = "INICIAR SESIÓN",
                Location = new Point(100, 35),
                Size = new Size(230, 40),
                Font = new Font("Segoe UI", 18, FontStyle.Bold),
                TextAlign = ContentAlignment.MiddleCenter
            };

            lblUsuario = new Label
            {
                Text = "Usuario:",
                Location = new Point(55, 110),
                AutoSize = true,
                Font = new Font("Segoe UI", 10)
            };

            txtUsuario = new TextBox
            {
                Location = new Point(55, 135),
                Size = new Size(300, 30),
                Font = new Font("Segoe UI", 11)
            };

            lblContrasena = new Label
            {
                Text = "Contraseña:",
                Location = new Point(55, 185),
                AutoSize = true,
                Font = new Font("Segoe UI", 10)
            };

            txtContrasena = new TextBox
            {
                Location = new Point(55, 210),
                Size = new Size(300, 30),
                Font = new Font("Segoe UI", 11),
                UseSystemPasswordChar = true
            };

            chkMostrar = new CheckBox
            {
                Text = "Mostrar contraseña",
                Location = new Point(55, 250),
                AutoSize = true,
                Font = new Font("Segoe UI", 9)
            };

            btnIngresar = new Button
            {
                Text = "Ingresar",
                Location = new Point(55, 290),
                Size = new Size(140, 35),
                BackColor = Color.FromArgb(35, 105, 180),
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 10, FontStyle.Bold)
            };

            btnSalir = new Button
            {
                Text = "Salir",
                Location = new Point(215, 290),
                Size = new Size(140, 35),
                BackColor = Color.FromArgb(190, 55, 55),
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 10, FontStyle.Bold)
            };

            btnIngresar.Click += BtnIngresar_Click;
            btnSalir.Click += BtnSalir_Click;
            chkMostrar.CheckedChanged += ChkMostrar_CheckedChanged;

            AcceptButton = btnIngresar;
            CancelButton = btnSalir;

            Controls.AddRange(new Control[]
            {
                lblTitulo,
                lblUsuario,
                txtUsuario,
                lblContrasena,
                txtContrasena,
                chkMostrar,
                btnIngresar,
                btnSalir
            });
        }

        private void ChkMostrar_CheckedChanged(
            object sender, EventArgs e)
        {
            txtContrasena.UseSystemPasswordChar =
                !chkMostrar.Checked;
        }

        private void BtnIngresar_Click(
            object sender, EventArgs e)
        {
            string usuario = txtUsuario.Text.Trim();
            string contrasena = txtContrasena.Text;

            if (string.IsNullOrWhiteSpace(usuario) ||
                string.IsNullOrWhiteSpace(contrasena))
            {
                MessageBox.Show(
                    "Complete todos los campos.",
                    "Validación",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Warning
                );

                return;
            }

            try
            {
                bool autenticado =
                    ConexionBD.ValidarCredenciales(
                        usuario,
                        contrasena
                    );

                if (autenticado)
                {
                    MessageBox.Show(
                        "Acceso autorizado.",
                        "Inicio de sesión",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Information
                    );

                    FrmPrincipal principal = new FrmPrincipal();

                    principal.FormClosed += (s, args) => this.Close();

                    principal.Show();

                    this.Hide();
                }
                else
                {
                    MessageBox.Show(
                        "Usuario o contraseña incorrectos.",
                        "Acceso denegado",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Error
                    );

                    txtContrasena.Clear();
                    txtContrasena.Focus();
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "No se pudo realizar la autenticación.\n\n" +
                    ex.Message,
                    "Error de conexión",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
            }
        }

        private void BtnSalir_Click(
            object sender, EventArgs e)
        {
            Application.Exit();
        }
    }
}
