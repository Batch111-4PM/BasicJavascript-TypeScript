
let area = new Map();

area.set("KPHB", "Kukatpally Housing Board");
area.set(500032, "Gachibowli");
area.set("A", "Apple");
area.set("C", "Cricket");
area.set(56, "Fifty Six");
area.set(500032, "wipro circle");
area.set(67, "Hello");
area.set("Miyapur", "Cricket");


console.log(area.get(67))

area.delete("C");
console.log(area);

area.clear();

console.log(area);