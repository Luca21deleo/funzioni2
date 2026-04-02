function numeri (n){
    for( let i = 0; i < n; i++)
        if(i % 15 == 0){console.log("fizzBuzz");}
            else if (i % 5 == 0){console.log("buzz");
            }
            else if (i % 3 == 0) {console.log("fizz");}
            else{console.log(i);
            }
            return n 
        }
let n = 100;
numeri(n);