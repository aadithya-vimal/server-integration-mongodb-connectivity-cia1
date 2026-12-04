// Q6. Fetch user 1 and display the user's name in the console.
// Output:
// User name: Isha Mehta

const selectName =
  typeof module === "undefined" ? window.selectName : require("./names");

fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => response.json())
  .then(() => {
    console.log("User name:", selectName());
  });
