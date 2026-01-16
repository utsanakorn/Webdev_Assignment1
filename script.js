"use strict";

// Sample data
const characters = [
  { id: 1, name: "Luke Skywalker", age: 23 },
  { id: 2, name: "Darth Vader", age: 45 },
  { id: 3, name: "Princess Leia", age: 23 },
  { id: 4, name: "Obi-Wan Kenobi", age: 57 },
  { id: 5, name: "Yoda", age: 900 },
  { id: 6, name: "Han Solo", age: 32 },
  { id: 7, name: "Chewbacca", age: 234 },
  { id: 8, name: "R2-D2", age: 33 },
  { id: 9, name: "C-3PO", age: 112 },
  { id: 10, name: "Padmé Amidala", age: 27 },
];

// Broken test data
const brokenCharacters = [
  { id: 11, age: 40 },
  { id: 12, age: 29 },
  { id: 13, name: "Mace Windu", age: 58 },
  { id: 14 },
];

// Utility function
function renderNames(array, targetId, errorDivId) {
  const target = document.getElementById(targetId);
  const errorDiv = errorDivId ? document.getElementById(errorDivId) : null;
  if (!target) return;

  target.innerHTML = "";
  if (errorDiv) errorDiv.innerHTML = "";

  array.forEach((char) => {
    if (!char.name) {
      // Show error in page only if errorDiv exists
      const errorMsg = `Character with id ${char.id} is missing a "name" property.`;
      console.warn(errorMsg);
      if (errorDiv) {
        const div = document.createElement("div");
        div.textContent = errorMsg;
        div.className = "error-message";
        errorDiv.appendChild(div);
      }
      return;
    }
    console.log(char.name);
    const li = document.createElement("li");
    li.textContent = char.name;
    target.appendChild(li);
  });
}

// Exercise 1
renderNames(characters, "names-list");

// Exercise 2
const youngCharacters = characters.filter(c => c.age < 40);
renderNames(youngCharacters, "young-characters-list");

// Exercise 3
renderNames(characters, "function-list");

// Exercise 4
function renderNamesByAge(array, ageThreshold, targetId, errorDivId) {
  const filtered = array.filter(c => c.age < ageThreshold);
  renderNames(filtered, targetId, errorDivId);
}
renderNamesByAge(characters, 50, "age-filter-list");

// Exercise 5
renderNames(brokenCharacters, "error-handling-list", "error-messages");

// Exercise 6
renderNames(brokenCharacters, "broken-array-list", "broken-array-errors");
