let city = prompt("Please enter your city:");
let temperature = 75;
console.log("Hello! Welcome to My Smart Weather Assistant.");
console.log("The current temperature in " + city + " is " + temperature + " degrees Fahrenheit.");
if (temperature >= 80) {
    console.log("It's a hot day! Stay hydrated and wear light clothing.");
} else if (temperature >= 60) {
    console.log("It's a pleasant day! Enjoy the weather.");
} else {
    console.log("It's a bit chilly! Consider wearing a jacket.");
}