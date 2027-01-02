
using System;
using System.Drawing;
using System.Windows.Forms;

namespace SistemaLogin
{
    public class FrmPrincipal : Form
    {
        private Label lblBienvenida;
        private Label lblDescripcion;
        private Button btnCerrarSesion;
        private Button btnSalir;

        public FrmPrincipal()
        {
            InicializarFormulario();
            InicializarComponentes();
        }

        private void InicializarFormulario()
        {
            Text = "Panel principal";
            Size = new Size(750, 500);
            StartPosition = FormStartPosition.CenterScreen;
            BackColor = Color.WhiteSmoke;
        }

        private void InicializarComponentes()
        {
            lblBienvenida = new Label
            {
                Text = "BIENVENIDO AL SISTEMA",
                Location = new Point(150, 100),
                Size = new Size(450, 50),
                Font = new Font(
                    "Segoe UI",
                    22,
                    FontStyle.Bold
                ),
                TextAlign = ContentAlignment.MiddleCenter
            };

            lblDescripcion = new Label
            {
                Text = "Has iniciado sesión correctamente.",
                Location = new Point(150, 175),
                Size = new Size(450, 35),
                Font = new Font("Segoe UI", 12),
                TextAlign = ContentAlignment.MiddleCenter
            };

            btnCerrarSesion = new Button
            {
                Text = "Cerrar sesión",
                Location = new Point(200, 280),
                Size = new Size(150, 45),
                BackColor = Color.FromArgb(35, 105, 180),
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 10, FontStyle.Bold)
            };

            btnSalir = new Button
            {
                Text = "Salir del sistema",
                Location = new Point(400, 280),
                Size = new Size(150, 45),
                BackColor = Color.FromArgb(190, 55, 55),
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Font = new Font("Segoe UI", 10, FontStyle.Bold)
            };

            btnCerrarSesion.Click += BtnCerrarSesion_Click;
            btnSalir.Click += BtnSalir_Click;

            Controls.AddRange(new Control[]
            {
                lblBienvenida,
                lblDescripcion,
                btnCerrarSesion,
                btnSalir
            });
        }

        private void BtnCerrarSesion_Click(
            object sender, EventArgs e)
        {
            Close();
        }

        private void BtnSalir_Click(
            object sender, EventArgs e)
        {
            Application.Exit();
        }
    }
}
