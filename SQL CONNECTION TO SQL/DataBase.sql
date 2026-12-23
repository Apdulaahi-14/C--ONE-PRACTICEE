IF DB_ID('UniverDB') IS NULL
    CREATE DATABASE UniverDB;
GO

USE UniverDB;
GO

-- Creates the table only if it does not exist yet
IF OBJECT_ID('Arday', 'U') IS NULL
BEGIN
    CREATE TABLE Arday (
        ID       INT PRIMARY KEY NOT NULL,
        FullName NVARCHAR(100) NOT NULL,
        Age      INT NOT NULL,
        Mobile   VARCHAR(15) UNIQUE NOT NULL
    );

    INSERT INTO Arday (ID, FullName, Age, Mobile)
    VALUES (1, 'Xasan Mohamed', 20, '0615566778'),
           (2, 'Xusenn Aadam', 59, '0615555555'),
           (3, 'Abdirahmaan Husein', 19, '0614444444');
END
GO

SELECT * FROM Arday;
