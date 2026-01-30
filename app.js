function q1() {
    var positiveNmuber = +prompt("Enter a Positive number?");

    document.write("Number: " + positiveNmuber + "<br>")
    document.write("Round off value: " + Math.round(positiveNmuber) + "<br>")
    document.write("Floor value: " + Math.floor(positiveNmuber) + "<br>")
    document.write("Ceil value: " + Math.ceil(positiveNmuber))
}

function q2() {
    var negativeNmuber = +prompt("Enter a Negative floating point?");

    document.write("Number: " + negativeNmuber + "<br>")
    document.write("Round off value: " + Math.round(negativeNmuber) + "<br>")
    document.write("Floor value: " + Math.floor(negativeNmuber) + "<br>")
    document.write("Ceil value: " + Math.ceil(negativeNmuber))
}

function q3() {
    var absolutNumber = +prompt("Enter a Number for absolut value?")

    document.write("The absolute value of: " + absolutNumber + " is :" + Math.abs(absolutNumber))
}

function q4() {
    var random = Math.random()
    var dice = (random * 6) +1;

    alert("Random dice value: " + Math.floor(dice));
}

function q5() {
    var random = Math.random();
    var ab = (random * 2) + 1;
    var coin = Math.floor(ab);

    if (coin === 2){
        alert("Random coin value: Heads");    
    } else {
        alert("Random coin value: Tails"); 
    }
}

function q6() {
    var random = Math.random();
    var range = (random * 100) + 1;

    alert("Random Number Between 1 and 100: " + Math.floor(range))
}

function q7() {
    var userWeight = prompt("Enter your weight in kilograms");
    var weight = parseFloat(userWeight)

    alert("your weight is " + weight + " kg")
}

function q8() {
    var secretNumber = Math.floor(Math.random() * 6) + 1;
    var userGuess = parseInt(prompt("Guess the secret number (1 to 6):"));

    if (userGuess === secretNumber) {
        alert("🎉 Congratulations! You guessed the correct number!");
    } else {
       alert("❌ Wrong guess! The secret number was " + secretNumber);
    }
}