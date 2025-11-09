 function afterTryCatch(){
    try {
      let obj = undefined;
      console.log(obj.bb);
      console.log('Trying to learn Javascript Course\'and Wed Developing');

    } catch (error){ 
        let objc = "undefined";
      console.log(objc);   
    console.log (" I caught the error  "+ error.message);    
    }finally{
        console.log("This is still running ");
    }
}
afterTryCatch();  

//  -------------------------------------------

function performCal(){
    if(!obj.hasOwnProperty('b')){
        throw new Error('Object missing property');
    }
    return 6;
}

function performHigher(){
    let obj = {};
    let value = 0 ;
    try{
        value = performCal(obj);
    }catch (error){
        console.log (error.message);
    }
}
performHigher();