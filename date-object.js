var today = new Date();
var myDate = new Date('March 11 , 1998');
var Sum = today - myDate ;
console.log(Sum);
console.log(((Sum /360) / 24) / 365 );
console.log (myDate.getDate());