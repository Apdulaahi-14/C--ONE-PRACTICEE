CREATE Database School

Use School


Create Table StudentInfo(
StId Int IDENTITY PRIMARY KEY Not Null,
FullName Varchar(50) Not Null,
Age int Not Null,
Mobile int unique not null,
)

Insert Into StudentInfo (FullName, Age, Mobile) Values ('Ali Ahmed', 20, '0612345678')
Insert Into StudentInfo (FullName, Age, Mobile) Values ('Amina Hassan', 21, '0623456789')
Insert Into StudentInfo (FullName, Age, Mobile) Values ('Omar Farah', 19, '0634567890')



Select *From StudentInfo