// Q8. Fetch all users and display a name for each using forEach().
// Example output:
// Aarav Sharma
// Diya Patel
// Vihaan Kumar
// Ananya Reddy
// Arjun Nair
// Isha Mehta
// Kabir Singh
// Meera Iyer
// Advik Joshi
// Saanvi Gupta

const selectName =
  typeof module === "undefined" ? window.selectName : require("./names");

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((users) => {
    users.forEach(() => {
      console.log(selectName());
    });
  });
