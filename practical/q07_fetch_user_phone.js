// Q7. Fetch user 3 and display the user's phone number.
// Output:
// Phone number: 1-463-123-4447

fetch("https://jsonplaceholder.typicode.com/users/3")
  .then((response) => response.json())
  .then((user) => {
    console.log("Phone number:", user.phone);
  });
