// Q3. Convert a JSON string into a JavaScript object and display the name.
// Output:
// Student name: Vihaan Kumar

const selectName =
  typeof module === "undefined" ? window.selectName : require("./names");

const studentJson = JSON.stringify({ name: selectName(), age: 21 });
const student = JSON.parse(studentJson);

console.log("Student name:", student.name);
