let input = document.getElementById("textinput");
let wordCount = document.getElementById("wordcount");
let charCount = document.getElementById("charcount");

input.addEventListener("input", function() {
    let text = input.value;
    charCount.textContent = text.length;
    let words = text.trim().split(/\s+/);
    if(text.trim() === "") {
        wordCount.textContent = 0;
    } else {
        wordCount.textContent = words.length;
    }
});
