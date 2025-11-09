let a,b,c,d,e;
let name = ['jockey', 'mommy','angular', 'jonathan','sudo'];
[a,b,c,d, ...others] = name;
console.log(a);
console.log(b);
console.log(others);
console.log(d);
console.log(c);


let year, brand, model;
({year, brand, model} = {
    brand : "Hondafit",
    year : "2003",
    model : "Honda Fit",
});
console.log(year);
console.log(brand);
console.log(model);
