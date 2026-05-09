const accountId = 1234567890 
let accountEmail = "rajendra@gmail.com"
var accountPassword = "12345" 
accountCity = "Pune"
let accountState;

accountEmail = "raj@gmail.com"
accountPassword = "123456"
accountCity = "Mumbai"
// accountId = 2
console.log(accountId);

/*
prefer not to use var 
beacuse of issue in block scope and function scope
*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])