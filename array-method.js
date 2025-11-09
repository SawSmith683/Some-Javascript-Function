let name = ["Ko Ba", " Tun Thu", "Thu Ta", "Ta Yaw"];
let girlName = ["Thida", "May Thawda", "Myat Thitsa", " Jain Paw"];

let age = ["22", "24", "13", "23"];
let girlAge = ["23", "19", "21", "18"];

let combine = age.concat(girlAge);
console.log(combine);
console.log (age.join("+"));
console.log(age.shift());
console.log(age);
age.unshift(1,2,3);
console.log(age);
console.log(name.reverse());
console.log(girlName.sort());
console.log(name.indexOf("Ko Ba"));
console.log(girlAge.lastIndexOf("23"));

let filtered = combine.filter((x) => { if( x <= 23) return x; });
console.log(filtered);

name.forEach((name) => console.log(`Hi Howdy ${name}`));
console.log (filtered.every((num) => num > 21));
console.log (filtered.some((num) => num < 21));
