/* Task 1: Using forEach()
1. Create an array of five of your favorite cities.
2. Use forEach( ) to log each city name to the console in uppercase.
3. Submit the output format by adding comments to the code.*/
let cities = ["St Louis","Miami", "San Antonio","Chicago", "New york city"];
cities.forEach( city => {
console.log(city.toUpperCase());
});

/* Task 2: Transforming with map()
1. Create an array called numbers with the numbers 1-5.
2. Use map( ) to create an array where each number is squared. Call this array
squares.
3. Log the new array.
4. Submit the output by adding comments to the code.*/
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num=> num * num);
console.log(squares);
