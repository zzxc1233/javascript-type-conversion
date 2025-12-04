let accountBalance = 400;
let depositAmountFromUser = "10";//หรือแก้ไขตรงนี้ โดยการเอา "" ออก ให้ JS เห็นค่าของ depositAmountFromUser เป็น Number

accountBalance = accountBalance + Number(depositAmountFromUser);

let accountBalanceMessage = "Your account balance is " + accountBalance;

console.log(accountBalanceMessage);
