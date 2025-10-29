// variables declared with let are block scoped
// variables and their data can only be accessible within the block scope
// variables with same name in nested blocks override within the same block
// default undefined

// ----- declarations -----
let y;
console.log('y', y); // undefined
let x = 6;
console.log('x', x); // 6
let p, q = 90; // only last variable is assigned
console.log('p, q', p, q); // undefined 90
let r = 20, s = 40;
console.log('r, s', r, s);

// ----- something -----
let a = 0;
console.log('1', a);

a = 'madam';
console.log('2', a);

a = {
  name: "madam"
};
console.log('3', a);

{
  let a = 4
  console.log('inside', a);

  {
    let a = "something nested inside";
    console.log("nested", a)
  }
}

console.log('5 - out', a);

a = 6
console.log('6', a);

// ----- something -----

{
  let b = "blocked madam"
  console.log('inside block b', b);
}

// console.log('outside block b', b); // ReferenceError: b is not defined

// ----- something -----
let c = 10
if (c == 10) {
  let c = 20
  console.log('inside block c', c); // 20
}
console.log('inside block c', c); // 10

var madam = 'zara';
console.log('this madam', this.madam); // undefined 
console.log(this); // undefined 
