// Q2. Display the student's name and city from the given JSON data.
// Output:
// Name: Diya Patel
// City: Bangalore

const selectName =
  typeof module === "undefined" ? window.selectName : require("./names");

const student = {
  name: selectName(),
  age: 21,
  city: "Bangalore",
};

console.log("Name:", student.name);
console.log("City:", student.city);
