let a = "someone to love";
console.log(a.toUpperCase());

let number = " 1, 2 , 3 ,4 ,5";
let mynum = number.split(",");
console.log(mynum);
let myslice = a.slice(8,14);
console.log(myslice);
let mysubstr = a.substr(5, 10);
console.log(mysubstr);
let b = a.startsWith('someone');
console.log(b);
let c = a.endsWith('love');
console.log(c);
let d = a.includes("to");
console.log(d);
let e = "Ha!".repeat(3);
console.log(e);

let mytrim = "     TRim  ";
console.log(mytrim.length);
console.log(mytrim.trim().length);
