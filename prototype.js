let originalCar = {
 make : " Honda",
 model : "Fit",
 year : " 2003"
};
let newCar = Object.create(originalCar);
console.log(newCar.make);

console.log(Object.getPrototypeOf(newCar));

let myPrototype = Object.getPrototypeOf(newCar);
console.log(myPrototype.make);

originalCar.door = 4 ;
console.log(newCar.door);

console.log(originalCar.hasOwnProperty("door"));
console.log(newCar.hasOwnProperty("door"));

