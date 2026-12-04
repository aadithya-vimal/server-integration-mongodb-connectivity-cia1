// Q5. Create an XML document containing the given student details.
// Output:
// <?xml version="1.0" encoding="UTF-8"?>
// <student>
//   <name>Arjun Nair</name>
//   <age>21</age>
//   <department>CSE</department>
// </student>

const selectName =
  typeof module === "undefined" ? window.selectName : require("./names");

const studentXml = `<?xml version="1.0" encoding="UTF-8"?>
<student>
  <name>${selectName()}</name>
  <age>21</age>
  <department>CSE</department>
</student>`;

console.log(studentXml);
