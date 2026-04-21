var a = 10;
let b = 20;
const c = 30;

function scope() {
  var x = 100;
  let y = 200;
  const z = 300;

  if (true) {
    var x = 111;    
    let y = 222;     
    const z = 333;    

    console.log("Inside block:", x, y, z);
  }

  console.log("Inside function:", x, y, z);
}

scope();

// Hoisting example
console.log(hoistedVar); 
var hoistedVar = 5;
