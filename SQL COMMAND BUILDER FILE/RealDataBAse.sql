CREATE Database UniverDB

Use UniverDB

Create Table StudentInfo(
StId Int PRIMARY KEY Not Null,
FullName Varchar(50) Not Null,
Age int Not Null,
Mobile int unique not null,
)

Insert Into StudentInfo (StId, FullName, Age, Mobile) Values (1,'Ali Ahmed', 20, '0612345678')
Insert Into StudentInfo (StId, FullName, Age, Mobile) Values (2,'Amina Hassan', 21, '0623456789')
Insert Into StudentInfo (StId, FullName, Age, Mobile) Values (3,'Omar Farah', 19, '0634567890')



Select *From StudentInfo