"use strict";
// Part 1: Arrays
const fruits = ["apple", "banana", "mango", "orange", "grape"];
function logFruitsInUppercase(fruitArray) {
    for (let fruit of fruitArray) {
        console.log(fruit.toUpperCase());
    }
}
logFruitsInUppercase(fruits);
// Part 2: Objects
const course = {
    title: "TypeScript Basics",
    duration: 6,
    isActive: true,
};
function describeCourse(c) {
    return `Course: ${c.title}, Duration: ${c.duration} weeks, Active: ${c.isActive}`;
}
console.log(describeCourse(course));
const books = [
    { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 },
    { title: "1984", author: "George Orwell", year: 1949 },
    { title: "Clean Code", author: "Robert C. Martin", year: 2008 },
];
function printBookTitles(bookArray) {
    for (let book of bookArray) {
        console.log(book.title);
    }
}
printBookTitles(books);
// Part 4: Functions Practice
function addNumbers(a, b) {
    return a + b;
}
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(addNumbers(5, 10));
console.log(greet("Refilwe"));
// Part 5: DOM Access & Type Casting
const input = document.getElementById("nameInput");
const button = document.getElementById("greetBtn");
const output = document.getElementById("output");
button.addEventListener("click", () => {
    const name = input.value;
    output.textContent = `Hello, ${name}!`;
});
