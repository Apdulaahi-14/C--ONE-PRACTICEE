Create Database Bank

USe Bank


Create Table Accounts(
AccountId int Primary Key IdenTity(1,1) Not NUll,
FullName Varchar(100) Not Null,
Deposit int Check(Deposit>0),
DateOfCreateAccount Date Default GETDATE() 



);




Select * From Accounts
