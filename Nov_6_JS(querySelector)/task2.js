const user = { id: 1, name: "Ava", role: "admin", age: 30 };
const { name, ...others } = user;

console.log(name);
console.log(others);

const nums = [1, 2, 3, 4];
const [first, ...rest] = nums;

console.log(first);
console.log(rest);
