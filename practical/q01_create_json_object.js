// Q1. Create a JSON object containing student information.
// Output:
// {
//   "name": "Aarav Sharma",
//   "age": 21,
//   "department": "IT"
// }

const selectName =
  typeof module === "undefined" ? window.selectName : require("./names");

const student = {
  name: selectName(),
  age: 21,
  department: "IT",
};

console.log(JSON.stringify(student, null, 2));
