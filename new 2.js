// Alert

function showAlert() {
    alert("Welcome To JavaScript!");
}

// Prompt

function askName() {

    let username = prompt("Enter Your Name");

    if (username === "") {

        alert("Name Cannot Be Empty");

    } else {

        document.getElementById("changeText").innerHTML =
            "Welcome " + username;

    }

}

// DOM Manipulation

function changeContent() {

    document.getElementById("changeText").innerHTML =
        "The Text Has Been Changed Successfully";

    document.getElementById("changeText").style.color =
        "yellow";
}

// Loop Example

function countLoop() {

    let result = "";

    for (let i = 1; i <= 5; i++) {

        result += "Number " + i + "<br>";

    }

    document.getElementById("loopResult").innerHTML =
        result;
}

// Console

console.log("Website Loaded Successfully");