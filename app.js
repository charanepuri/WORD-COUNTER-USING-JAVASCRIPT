let body = document.body;

let inputField = document.querySelector("input");
let wordCountDisplay = document.getElementById("wordCount");
let clearButton = document.querySelector("button");

inputField.addEventListener("input", function() {
    let text = inputField.value.trim();
    let words = text === "" ? 0 : text.split(/\s+/).length;
    wordCountDisplay.textContent = words;
});

clearButton.addEventListener("click", function() {
    inputField.value = "";
    wordCountDisplay.textContent = "0";
});
