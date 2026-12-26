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

namespace Bank_Managment_System
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }


        SqlConnection con = new SqlConnection(@"Data Source=TH\SQLEXPRESS;Initial Catalog=Bank;Integrated Security=True;Encrypt=True;TrustServerCertificate=True;");

        private void lblSave_Click(object sender, EventArgs e)
        {
            try
            {
                con.Open();

                String query = "Insert into Accounts (FullName, Deposit, DateOfCreateAccount) Values(@FullName,@Deposit,ISNULL(NULLIF(@Date,''),GETDATE()))";
                SqlCommand cmd = new SqlCommand(query, con);

                cmd.Parameters.AddWithValue("@FullName", txtName.Text.Trim());
                cmd.Parameters.AddWithValue("@Deposit", decimal.Parse(txtDeposit.Text));
                cmd.Parameters.AddWithValue("@Date", txtDateCreated.Text.Trim());

                cmd.ExecuteNonQuery();

                MessageBox.Show("Data Saved Successfully!");
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }
            con.Close();
        }
        private void lblTotalCount_Click(object sender, EventArgs e)
        {
            try
            {
                con.Open();
                string query = "Select Count(*) From Accounts";
                SqlCommand cmd = new SqlCommand(query, con);
                int total = (int)cmd.ExecuteScalar();
                MessageBox.Show("Total people: " + total);
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }
            con.Close();
        }

        private void lblUpdate_Click(object sender, EventArgs e)
        {
            try
            {
                con.Open();
                String query = "Update Accounts set FullName=@fullName,Deposit=@Deposit,DataCreated=@DataCreated  Where @Id=AccountId";

                SqlCommand cmd = new SqlCommand(query, con);
                cmd.Parameters.AddWithValue("@id", txtID.Text);
                cmd.Parameters.AddWithValue("@fullName", txtName.Text);
                cmd.Parameters.AddWithValue("@Deposit", txtDeposit.Text);
                cmd.Parameters.AddWithValue("@DataCreated", txtDateCreated.Text);
                int rows = cmd.ExecuteNonQuery();
                if (rows > 0)
                {
                    MessageBox.Show("The Data Was Updated:");
                }
                else
                {
                    MessageBox.Show("Data Wasn't Found:");
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }
            con.Close();

        }

        private void lblDelete_Click(object sender, EventArgs e)
        {
            try
            {
                if (MessageBox.Show("Delete this record?", "Confirm", MessageBoxButtons.YesNo) == DialogResult.Yes)
                {
                    SqlCommand cmd = new SqlCommand("DELETE FROM Accounts WHERE AccountId=@id", con);
                    cmd.Parameters.AddWithValue("@id", int.Parse(txtID.Text));

                    con.Open();
                    int rows = cmd.ExecuteNonQuery();

                    if (rows > 0)
                    {
                        MessageBox.Show(rows + " record(s) deleted");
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





        private void lblCount_Click(object sender, EventArgs e)
        {
            try
            {
                con.Open();
                string query = "Select Count(*) From Accounts";
                SqlCommand cmd = new SqlCommand(query, con);
                int total = (int)cmd.ExecuteScalar();
                lblDisplay.Text=total.ToString();
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }
            con.Close();
        }

        private void lblClear_Click(object sender, EventArgs e)
        {
            txtID.Clear();
            txtName.Clear();
            txtDeposit.Clear();
            txtDateCreated.Clear();
        }

        private void lblRead_Click(object sender, EventArgs e)
        {
            try
            {
                
                string Query = "Select * From Accounts";
                
                SqlDataAdapter da = new SqlDataAdapter(Query, con);
                
                DataSet ds = new DataSet();
                

                da.Fill(ds);
                //Display Data Using Grid..
                dataGridView1.DataSource = ds.Tables[0];
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }

        }

        private void button1_Click(object sender, EventArgs e)
        {
            try
            {
                //Sql Connection
                //String Query
                string Query = "Select * From Accounts";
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
            con.Close();
        }
    }
    }
