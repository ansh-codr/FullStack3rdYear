const items = [
  { id: 1, done: false },
  { id: 2, done: false }
];

const updatedItems = items.map((item) => {
  if (item.id === 2) {
    return { ...item, done: true };
  }
  return item;
});

const newItems = [...items, { id: 3, done: false }];

console.log(updatedItems);
console.log(newItems);
