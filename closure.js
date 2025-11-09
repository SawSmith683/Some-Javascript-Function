function sayHello (name){
    return function (){
        console.log("Hi" + name);
    }
} 
let name = sayHello(" John");
name();

const global = "Global"
let func = ()=>{
    const interval = "interval"
    console.log(global,interval)
}
func();

const outer = () =>{
        const Greet = "hello"
    function Goodbye (){
        console.log(Greet)
    }
    Goodbye( )
}
outer()

