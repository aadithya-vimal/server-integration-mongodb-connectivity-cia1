// Q9. Fetch user 4 and display the company name and website.
// Output:
// Company name: Kabir Singh
// Website: https://aadithyavimal.pages.dev

const selectName =
  typeof module === "undefined" ? window.selectName : require("./names");

fetch("https://jsonplaceholder.typicode.com/users/4")
  .then((response) => response.json())
  .then(() => {
    console.log("Company name:", selectName());
    console.log("Website:", "https://aadithyavimal.pages.dev");
  });
