let names = "smith";
console.log( `Hi ${names}`);

function getReason(){ return 1;}
let Reason = `Give me  ${ (getReason () == 1) ? " a few Reason" : "Reason to try this" } for me`;
console.log(Reason);