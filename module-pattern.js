var counter =(function (){

      var count = 0;

      function print(message) {
          console.log(message + "---" + count);
                }

      return {
          get: function(){return count;},
          set: function (value){count = value;},
          increment : function(){
              count +=1;
              print("After Increment: ");
          },
          reset : function (){
              print("Before reset: ");
              count = 0;
              print ("After reset: ");
          }
      }

  })();
        counter.increment();
        counter.increment();
        counter.increment();
        counter.set(7);
        console.log(counter.get);
        counter.reset();