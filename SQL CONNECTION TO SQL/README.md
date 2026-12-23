# CRUDCA242: Student Records CRUD App

A C# Windows Forms application that reads, inserts, updates and deletes student records in a SQL Server database.

## Features

- **Read:** shows all records from the `Arday` table in a DataGridView.
- **Insert:** adds a new student using ID, FullName, Age and Mobile.
- **Update:** changes the FullName, Age and Mobile of the student with the given ID.
- **Delete:** removes a student by ID after a Yes/No confirmation, then clears the text boxes.

## Database

Open `DataBase.sql` in SQL Server Management Studio and run it. It creates the `UniverDB` database and the `Arday` table.

If your SQL Server is not called `TH\SQLEXPRESS`, change the name in `Form1.cs`.

## How to Use

| Action | Steps |
|---|---|
| Read | Click **Read**. |
| Insert | Fill in all four boxes, then click **Insert**. |
| Update | Type the ID and the new details, then click **Update**. |
| Delete | Type the ID, click **Delete**, then choose **Yes**. |

After inserting, updating or deleting, click **Read** to refresh the table.

## Screenshots

### Reading Data
![Reading data](Screenshoots/Reading%20Data.png)

### Inserting Data
![Inserting data](Screenshoots/Inserting%20Data.png)

### Updating Data
![Updating data](Screenshoots/Updating%20Data.png)

### After Updating
![After updating](Screenshoots/After%20Updated%20Data.png)

### Deleting Data
![Deleting data](Screenshoots/Deleting%20Data.png)

### After Deleting
![After deleting](Screenshoots/After%20Data%20Deleted.png)