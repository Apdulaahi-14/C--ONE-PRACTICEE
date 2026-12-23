using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Data.SqlClient;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;
using System.Xml.Linq;

namespace CRUDCA242
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }
        private void panel1_Paint(object sender, PaintEventArgs e)
        {

        }
        private void button1_Click(object sender, EventArgs e)
        {

        }

        SqlConnection con = new SqlConnection(@"Data Source=TH\SQLEXPRESS;Initial Catalog=UniverDB;Integrated Security=True;Encrypt=True;TrustServerCertificate=True;");
        private void btnRead_Click(object sender, EventArgs e)
        {

            try
            {
                //Sql Connection
                //String Query
                string Query = "Select * From Arday";
                //load data Into SqlAdaptor
                SqlDataAdapter da = new SqlDataAdapter(Query, con);
                //Data Or Data Table
                DataSet ds = new DataSet();
                //Fill DataSet

                da.Fill(ds);
                //Display Data Using Grid..
                dataGridView1.DataSource = ds.Tables[0];
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }

        }


        private void btnInsert_Click(object sender, EventArgs e)
        {
            try
            {
                int id, age;
                if (!int.TryParse(txtId.Text, out id) || !int.TryParse(txtAge.Text, out age)
                    || txtFullName.Text.Trim() == "" || txtMobile.Text.Trim() == "")
                {
                    MessageBox.Show("Fill in all boxes correctly");
                    return;
                }
                con.Open();
                String sql = "Insert into Arday Values(@ID,@Name,@Age,@mobile )";
                SqlCommand cmd = new SqlCommand(sql, con);
                cmd.Parameters.AddWithValue("@ID", txtId.Text);
                cmd.Parameters.AddWithValue("@Name", txtFullName.Text);
                cmd.Parameters.AddWithValue("@Age", txtAge.Text);
                cmd.Parameters.AddWithValue("@mobile", txtMobile.Text);
                cmd.ExecuteNonQuery();
                MessageBox.Show("The Data Was Inserted");

            }
            catch(Exception ex)
            {
                MessageBox.Show(ex.Message);
            }
            con.Close();
        }

        private void bntUpdate_Click(object sender, EventArgs e)
        {
            try
            {
                int id, age;
                if (!int.TryParse(txtId.Text, out id) || !int.TryParse(txtAge.Text, out age)
                    || txtFullName.Text.Trim() == "" || txtMobile.Text.Trim() == "")
                {
                    MessageBox.Show("Fill in all boxes correctly");
                    return;
                }
                con.Open();
                
                string query = "Update Arday  set FullName=@fullName,Mobile=@mobile,Age=@age  WHERE ID=@id";
                SqlCommand cmd = new SqlCommand(query, con);
                cmd.Parameters.AddWithValue("@id", txtId.Text);
                cmd.Parameters.AddWithValue("@fullName", txtFullName.Text);
                cmd.Parameters.AddWithValue("@mobile", txtMobile.Text);
                cmd.Parameters.AddWithValue("@age", txtAge.Text);
                int rows = cmd.ExecuteNonQuery();
                if (rows > 0)
                {
                    MessageBox.Show("The Data Was Updated");
                }
                else
                {
                    MessageBox.Show("ID not found");
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }
            con.Close();
        }

        private void btnDelete_Click(object sender, EventArgs e)
        {
            try
            {
                if (MessageBox.Show("Delete this record?", "Confirm", MessageBoxButtons.YesNo) == DialogResult.Yes)
                {
                    SqlCommand cmd = new SqlCommand("DELETE FROM Arday WHERE ID=@id", con);
                    cmd.Parameters.AddWithValue("@id", txtId.Text);

                    con.Open();
                    int rows = cmd.ExecuteNonQuery();
                    con.Close();

                    if (rows > 0)
                    {
                        MessageBox.Show("Deleted Successfully");
                        txtId.Clear();
                        txtFullName.Clear();
                        txtAge.Clear();
                        txtMobile.Clear();
                    }
                    else
                    {
                        MessageBox.Show("ID not found");
                    }
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }
            con.Close();

        }
    }
}
