// variables declared with const cannot be reassigned
// const variables are block scoped
// default undefined
// const is non hoisted
const a = 'zara';

// a = 'ireland ke zara'; // TypeError: Assignment to constant variable.
{
  const a = 'blocked zara'; // no error as this in a different block
  console.log('a in block:', a);
}
console.log('a outside block:', a);

{
  const b = 'dusri blocked zara';
  console.log('b in block:', b);
}
// console.log('b outside block:', b); // ReferenceError: b is not defined

// const c; // SyntaxError: Missing initializer in const declaration

const d = {};
console.log('const d', d);
d.madam = 'zara'; // works because a const object cannot be changed but properties of a const object can be changed
console.log('const d with updated property', d);
// const d = { maadam: 'zara' }; // SyntaxError: Identifier 'd' has already been declared

const e = Object.freeze({
  madam: 'zara'
});

console.log('e - Object.freeze', e);
e.madam = 'firangi zara'; // does not change but no error
console.log('e - Object.freeze edit', e);
e.firangiMadam = 'firangi zara'; // does not get added but no error
console.log('e - Object.freeze new property', e);

const f = ['m', 'a', 'd', 'a', 'm'];
console.log('f', f)
f.push('z', 'a', 'r', 'a')
console.log('f pushed', f)

Object.freeze(f)
f.push('is from ireland');
// console.log('f pushed after freeze', f); // TypeError: Cannot add property 9, object is not extensible