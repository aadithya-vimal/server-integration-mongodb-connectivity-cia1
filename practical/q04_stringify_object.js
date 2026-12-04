// Q4. Create a JavaScript object, convert it to JSON, and display the result.
// Output:
// {"name":"Ananya Reddy","age":21,"city":"Bengaluru"}

const selectName =
  typeof module === "undefined" ? window.selectName : require("./names");

const student = {
  name: selectName(),
  age: 21,
  city: "Bengaluru",
};

const studentJson = JSON.stringify(student);
console.log(studentJson);
