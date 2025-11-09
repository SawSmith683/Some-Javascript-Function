let fetchPromise = new Promise ((resolve,reject) =>{
    resolve ("olleH");
    // reject("Ih")
})
fetchPromise.then((datas)=>{
    console.log("Hello",datas)
}).catch((errorr)=>{
    console.log("Hi",errorr)
})

const myPromise = new Promise( (resolve,reject) =>{
    resolve("Hello");
})
myPromise.then((data)=>{
    console.log("Happy",data);
}).catch((error)=>{
    console.log("Hi", error)
})

async function func (){
    console.log("Moon")
}
func()

const getFruits = async(name) =>{
    const fruits = {
        1 : "apple",
        2: "banana",
        3 : "pineapple"
    }
    //  await delay(1000);
     return fruits[name];
}
 const makeSmothiee = async () =>{
    const a = await getFruits(1);
    const b = await getFruits(2);
    return [a,b];
 }
 makeSmothiee().then(console.log);