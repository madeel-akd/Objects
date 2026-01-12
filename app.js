// 1. Display Student Info
// Given an array of student objects, display each student’s name and marks in a table
/// using DOM.
// const table = document.querySelector(".table");

// const students = [
//   { name: "Adeel Khan", marks: 1000 },
//   { name: "Muzammil", marks: 1010 },
//   { name: "Ahmed Jan", marks: 1008 },
//   { name: "Muasavir", marks: 1030 }
// ];

// table.innerHTML = `
//   <tr>
//     <th>Name</th>
//     <th>Marks</th>
//   </tr>
// `;

// for (let i = 0; i < students.length; i++) {
//   table.innerHTML += `
//     <tr>
//       <td>${students[i].name}</td>
//       <td>${students[i].marks}</td>
//     </tr>
//   `;
// }







// 2. Find Top Scorer
// From a list of student objects with names and scores, find and display the top scorer.

const students = [
  { name: "Adeel", score: 85 },
  { name: "Muzammil", score: 92 },
  { name: "Ahmed", score: 88 },
  { name: "Ali", score: 90 }
];

let topScorer = students[0];

for (let i = 1; i < students.length; i++) {
  if (students[i].score > topScorer.score) {
    topScorer = students[i];
  }
}

document.querySelector("#result").innerText =
  `Top Scorer: ${topScorer.name} with ${topScorer.score} marks`;


// 3. Filter Products by Price Range
// Create a function that takes a min and max price and filters an array of product objects
// accordingly.
// 4. Count Word Frequencies
// Given a paragraph from a textarea, count the frequency of each word and display it as a
// list.
// 5. Group Users by Role
// Given an array of user objects ({name, role}), group and display users under role
// headings.
// 6. Sort Products by Price
// Display a list of products sorted by price (ascending/descending toggle via button).
// 7. Dynamic Form Inputs to Object
// Create a form with name, email, and age. On submit, convert the input into an object
// and show the result.
// 8. Render Nested Object Data
// Given a nested object like a user with address, display all info in a structured format in
// the DOM.
// 9. Calculate Cart Total
// Given an array of cart items ({name, price, quantity}), display a full cart with
// totals using DOM.
// 10. Checkbox Filter
// Display a list of items. Use checkboxes to filter them (e.g., categories like "Fruits",
// "Vegetables").

// ️ DOM Interaction + Objects + Events
// 11. Live Search List
// From an array of names or products, filter the list as the user types into an input field.
// 12. To-Do App with Object Tasks
// Each to-do item is an object ({title, completed}). Render list, allow marking as
// complete, and remove on click.
// 13. Form to Object Array
// Let users submit a form multiple times. Store each entry as an object in an array and
// display all entries in real time.
// 14. Edit Object in List
// Display a list of users with "Edit" buttons. On click, allow editing and update the object
// and UI.
// 15. Dynamic Table Generator
// Given an array of objects, generate a table with headers based on object keys and rows
// based on values.