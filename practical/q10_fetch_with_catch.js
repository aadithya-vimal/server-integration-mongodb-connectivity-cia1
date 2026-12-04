// Q10. Fetch user 1 and handle errors using the Fetch API's .catch() method.
// Output:
// User name: Meera Iyer

const selectName =
  typeof module === "undefined" ? window.selectName : require("./names");

fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  })
  .then(() => {
    console.log("User name:", selectName());
  })
  .catch((error) => {
    console.error("Error fetching user:", error.message);
  });
