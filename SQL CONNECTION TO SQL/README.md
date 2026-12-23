# CRUDCA242: Student Records CRUD App

A C# Windows Forms application that reads, inserts, updates and deletes student records in a SQL Server database.

## Features

- **Read:** shows all records from the `Arday` table in a DataGridView.
- **Insert:** adds a new student using ID, FullName, Age and Mobile.
- **Update:** changes the FullName, Age and Mobile of the student with the given ID.
- **Delete:** removes a student by ID after a Yes/No confirmation, then clears the text boxes.

CREATE DATABASE UniverDB;
GO

USE UniverDB;
GO

CREATE TABLE Arday (
    ID       INT PRIMARY KEY,
    FullName NVARCHAR(100),
    Age      INT,
    Mobile   VARCHAR(15)
);
```

Keep the columns in this order, because the insert query does not list column names.


## How to Use

| Action | Steps |
|---|---|
| Read | Click **Read**. |
| Insert | Fill in all four boxes, then click **Inesrt**. |
| Update | Type the ID and the new details, then click **Update**. |
| Delete | Type the ID, click **Delete**, then choose **Yes**. |

After inserting, updating or deleting, click **Read** to refresh the table.

## Screenshots

### Reading Data
![Reading data](screenshots/Reading_Data.png)

### Inserting Data
![Inserting data](screenshots/Inserting_Data.png)

### Updating Data
![Updating data](screenshots/Updating_Data.png)

### After Updating
![After updating](screenshots/After_Updated_Data.png)

### Deleting Data
![Deleting data](screenshots/Deleting_Data.png)

### After Deleting
![After deleting](screenshots/After_Data_Deleted.png)