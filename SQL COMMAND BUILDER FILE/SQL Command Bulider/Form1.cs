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
using static System.Windows.Forms.VisualStyles.VisualStyleElement;

namespace SQL_Command_Bulider
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        private void label1_Click(object sender, EventArgs e)
        {

        }
        SqlConnection con = new SqlConnection(@"Data Source=TH\SQLEXPRESS;Initial Catalog=UniverDB;Integrated Security=True;Encrypt=True;TrustServerCertificate=True;");
   
        private void button1_Click(object sender, EventArgs e)
        {
            SqlDataAdapter da;
            SqlCommandBuilder cb;
            DataTable dt = new DataTable();


            da = new SqlDataAdapter("SELECT * FROM StudentInfo", con);

            cb = new SqlCommandBuilder(da);

            dt.Clear();
            da.Fill(dt);

            dataGridView1.DataSource = dt;
        }
        
        private void button3_Click(object sender, EventArgs e)
        {
            try
            {
                DataTable dt = new DataTable();

                SqlDataAdapter da = new SqlDataAdapter("SELECT * FROM StudentInfo", con);
                SqlCommandBuilder cb = new SqlCommandBuilder(da);

                da.Fill(dt);                       // load the table structure

                DataRow row = dt.NewRow();

                row[0] = txtStudentId.Text;
                row[1] = txtFullName.Text;
                row[2] = txtStudentAge.Text;
                row[3] = txtMobile.Text;

                dt.Rows.Add(row);

                da.Update(dt);                     // send INSERT to the database

                dataGridView1.DataSource = dt;

                MessageBox.Show("Inserted Successfully");
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }
        }

        private void txtMobile_TextChanged(object sender, EventArgs e)
        {

        }

        private void button2_Click(object sender, EventArgs e)
        {
            // try: run the code; if an error happens, jump to catch
            try
            {
                // Create an empty table in memory to hold the data
                DataTable dt = new DataTable();

                // The adapter connects to the database and runs the SELECT query
                SqlDataAdapter da = new SqlDataAdapter("SELECT * FROM StudentInfo", con);

                // The builder automatically creates the INSERT, UPDATE and DELETE commands
                SqlCommandBuilder cb = new SqlCommandBuilder(da);

                // Load the primary key too, so we can search for a row by its Id
                da.MissingSchemaAction = MissingSchemaAction.AddWithKey;

                // Fill the DataTable with data from StudentInfo
                da.Fill(dt);

                // Find the row whose primary key (Student Id) matches the textbox
                DataRow row = dt.Rows.Find(int.Parse(txtStudentId.Text));

                // Check if the student was found
                if (row != null)
                {
                    // Change the Full Name (second column)
                    row[1] = txtFullName.Text;

                    // Change the Age (third column)
                    row[2] = txtStudentAge.Text;

                    // Change the Mobile (fourth column)
                    row[3] = txtMobile.Text;

                    // Send the change to the database (the builder runs the UPDATE command)
                    da.Update(dt);

                    // Show the updated table in the DataGridView
                    dataGridView1.DataSource = dt;

                    // Tell the user that the update worked
                    MessageBox.Show("Updated Successfully");
                }
                // If no row has this Id
                else
                {
                    // Tell the user that the student does not exist
                    MessageBox.Show("Student Not Found");
                }
            }
            // catch: runs only if an error happened inside try
            catch (Exception ex)
            {
                // Show the error message so you know what went wrong
                MessageBox.Show(ex.Message);
            }
        }

        private void lblDelete_Click(object sender, EventArgs e)
        {
            // Create an empty table in memory
            DataTable dt = new DataTable();

            // Adapter runs the SELECT query on the database
            SqlDataAdapter da = new SqlDataAdapter("SELECT * FROM StudentInfo", con);

            // Builder creates the INSERT, UPDATE and DELETE commands automatically
            SqlCommandBuilder cb = new SqlCommandBuilder(da);

            // Load the primary key so we can search by Id
            da.MissingSchemaAction = MissingSchemaAction.AddWithKey;

            // Fill the table with data from the database
            da.Fill(dt);

            // Find the student whose StId matches the textbox
            DataRow row = dt.Rows.Find(txtStudentId.Text);

            // If the student exists
            if (row != null)
            {
                // Mark the row as deleted
                row.Delete();

                // Send the DELETE to the database
                da.Update(dt);

                // Show the updated table
                dataGridView1.DataSource = dt;

                // Tell the user
                MessageBox.Show("Deleted Successfully");
            }
            else
            {
                // The Id was not found
                MessageBox.Show("Student Not Found");
            }
        }
    }
    }
