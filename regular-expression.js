let pattern = /abc/;
let value  = ' abc is start of alphabet';
console.log(pattern.test(value)); 

console.log(value.replace(pattern, "xyz"));
console.log(value.match(pattern));
var match =  value.match(pattern);
console.log(match.index);