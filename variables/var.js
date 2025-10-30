// variables declared with let are global scoped or function scoped
// variables and their data can be accesed outside the block the block they were declared in
// default undefined

var a = 'zara';
console.log('a -', a); // zara

{
  a = 'zara madam';
  console.log('a inside block -', a); // zara madam
}
console.log('a outside block -', a); // zara madam

var b;
console.log('b un initialized -', b); // unfrgined

// function scoped var

var c = 'functionless madam';

function varTest() {
  var d = 'functionfull madam'; // function scoped var - only accessible from within this function
  console.log('c in function block -', c);
  console.log('d in function block -', d);
}

console.log('c outside function block -', c);
// console.log('d outside function block -', d); // ReferenceError: d is not defined

var e = 'block ke bahar vali madam';

{
  var f = 'bloc ke andar vali madam'; // scoped var - only accessible from within this function
  console.log('e in block -', e);
  console.log('f in block -', f);
}

console.log('e outside block -', e);
console.log('f outside block -', f);

var g = 'lexical madam';
console.log('g before block -', g);

var g = 'redeclared lexical madam';
console.log('g redeclared before block -', g);

{
  var g = 'andar vali lexical madam'; // does not throw error
  console.log('g inside block -', g);
}
console.log('g outside block -', g);


var h = 'foo madam';
console.log('h before block -', h);

{
  var h = h + 'is smart'; // this is not reference Error - because javascript is weird
  console.log('h inside block -', h);
}
console.log('h outside block -', h);

let i;
console.log('i before block -', i);

{
  // let i = i + 'is smart'; // this is reference Error - because javascript is weird
  console.log('i inside block -', i);
}
console.log('i outside block -', i);

for (var j of [2, 3, 4, 5]);
console.log('j after for', j);

// hoisting
{
  console.log('hoisted h 1 -', k); // undefined
  k = 'hoisted madam';
  console.log('hoisted h 2 -', k); // value
  var k; // javascript is weird
}

// redeclarations - variable
var l = 'normal madam';
console.log('l 1 -', l);
var l = 'redeclared madam';
console.log('l 2 -', l);
l = 'redeclared x2 madam'
console.log('l 3 -', l);

// redeclarations - variable & functions

console.log('zaraMadam 1', zaraMadam);
// console.log('zaraMadam 1', zaraMadam());

var zaraMadam = 'is reading an article';
console.log('zaraMadam 2', zaraMadam);
// console.log('zaraMadam 2', zaraMadam());

function zaraMadam() {
  return 'is reading an article inside a redeclared function';
}
console.log('zaraMadam', zaraMadam);
// console.log('zaraMadam', zaraMadam());

// block scope has different behavior
// {
//   console.log('zaraMadam 1', zaraMadam);
//   // console.log('zaraMadam 1', zaraMadam());
  
//   var zaraMadam = 'is reading an article';
//   console.log('zaraMadam 2', zaraMadam);
//   // console.log('zaraMadam 2', zaraMadam());
  
//   function zaraMadam() {
//     return 'is reading an article inside a redeclared function';
//   }
//   console.log('zaraMadam', zaraMadam);
//   // console.log('zaraMadam', zaraMadam());
// }

// redeclarations - variable inside functions
function variableHoisting(name) {
  console.log('name 1', name);
  var name = 'zaraMadam';
  console.log('name 1', name);
}
var m = 'zara';
console.log('m 1', m);
variableHoisting(m);
console.log('m 2', m);

// assigning same values to different variables

var n, o = n = 'madam';
console.log('n, o', n, o);