let hi = () => {console.log(" Smith");}
hi();
//console.log("Smith");
let Ban = (name) =>{console.log(`Hello ${name}`);}
Ban("Mr.Smith");

let sum = (a , b) => {return a + b };
console.log(sum(3,7));

let names = [" David", "Johnthan", "Ceassar", "Alexander"];
names.map((name) => {console.log(`Howdy ${name}!`)});

let namese = [" David", "Johnthan", "Ceassar", "Alexander"];
let i = 0;
namese.map((name) => {i++; console.log(`Howdy ${name} ${i}!`)});

let namesea = [" David", "Johnthan", "Ceassar", "Alexander"];
var tran = names.map((name) => { return `Howdy ${name}!`});
console.log(tran);
