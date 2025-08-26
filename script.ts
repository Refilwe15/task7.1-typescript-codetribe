// Part 1: Arrays
const fruits: string[] = ["apple", "banana", "mango", "orange", "grape"];

function logFruitsInUppercase(fruitArray: string[]): void {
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

function describeCourse(c: { title: string; duration: number; isActive: boolean }): string {
  return `Course: ${c.title}, Duration: ${c.duration} weeks, Active: ${c.isActive}`;
}

console.log(describeCourse(course));

// Part 3: Interfaces & Arrays of Objects
interface Book {
  title: string;
  author: string;
  year: number;
}

const books: Book[] = [
  { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 },
  { title: "1984", author: "George Orwell", year: 1949 },
  { title: "Clean Code", author: "Robert C. Martin", year: 2008 },
];

function printBookTitles(bookArray: Book[]): void {
  for (let book of bookArray) {
    console.log(book.title);
  }
}

printBookTitles(books);

// Part 4: Functions Practice
function addNumbers(a: number, b: number): number {
  return a + b;
}

function greet(name: string): string {
  return `Hello, ${name}!`;
}

console.log(addNumbers(5, 10));
console.log(greet("Refilwe"));


// Part 5: DOM Access & Type Casting
const input = document.getElementById("nameInput") as HTMLInputElement;
const button = document.getElementById("greetBtn") as HTMLButtonElement;
const output = document.getElementById("output") as HTMLParagraphElement;

button.addEventListener("click", () => {
  const name = input.value;
  output.textContent = `Hello, ${name}!`;
});
