Use UniverDB

Create Table Arday  (
ID Int Primary Key NOT NULL,
FullName Varchar(20) NOT NULL,
Age Int NOT NULL,
Mobile int Unique NOT NULL
)

Insert Into Arday (ID,FullName, Age, Mobile)
Values (1,'Xasan Mohamed ',20,615566778),
(2,'Xusenn Aadam',59,0615555555),
(3,'Abdirahmaan Husein ',19,0614444444)


Select * From Arday

Drop Table Arday