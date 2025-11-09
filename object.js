let car = { 
    made : "Honda",
    model : " Fit",
    year : "2003",
    caption : function Fac (){
        //return 2000;
        console.log("$2000");
    },
    getDescription : function ( ){
        console.log(this.made + " "+ this.year+ " "+ this.model);
    }
}
car.getDescription();
car.caption();

var myCar = {};
    myCar.year = 2003;
    console.log(myCar.year);

var a = {
    name : { first : "Saw"}
};
console.log(a.name.first);

var fruit = {
    myProperty : [
        {fruit1 : "apple"},
        {fruit2 : "orange"},
        {fruit3 : "banana"},   
    ]
};
console.log(fruit.myProperty.fruit3);