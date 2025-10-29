
function Hoisting() {
  // Hoisting is when a declaration is moved to the top of the scope 
  // because a there is a reference before the declaration

  console.log('a', a) // hoisting - prints undefined
  console.log('b', b) // hoisting - ReferenceError: Cannot access 'b' before initialization

  var a = 1;
  let b = 2;

  // console.log('a', a) // prints
  // console.log('b', b) // prints

}

function TemporalDeadZone() {
  // The Zone between a varialbe's declaration and initialization

  // console.log('a', a) // hoisting - prints undefined
  // console.log('b', b) // hoisting - ReferenceError: Cannot access 'b' before initialization

  var a;
  let b;

  console.log('a', a) // undefined because they are being accesed in TDZ
  console.log('b', b) // undefined because they are being accesed in TDZ

}

Hoisting();
TemporalDeadZone();