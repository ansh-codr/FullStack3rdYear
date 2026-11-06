import { createCounter, add } from "./counter.js";

const counter = createCounter();
counter.increment();

console.log(counter.getCount());
console.log(add(2)(3));
