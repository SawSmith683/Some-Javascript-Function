class Car{
    constructor(make, year , model){
    this.make = make;
    this.year = year;
    this. model = model;
}
print(){
    console.log(`${this.make} (${this.year}) ${this.model}`);
}
}
let myCar = new Car ("Honda", 2003, "Honda Fit");

myCar.print();

class sportCar extends Car {
 revEngine(){
     console.log("Boom ! Let's go with " +  this.model );
 }
}
let mysportCar = new sportCar(" Toyota",2008, "Revo");
mysportCar.print();
mysportCar.revEngine();