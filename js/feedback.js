const emojis = document.querySelectorAll(".emoji");

let data = {
    angry: 0,
    okay: 0,
    good: 0,
    great: 0
};

// Load old data
if(localStorage.getItem("feedbackData")){
    data = JSON.parse(localStorage.getItem("feedbackData"));
}

// Update numbers
function updateUI(){
    document.getElementById("angryCount").innerText = data.angry;
    document.getElementById("okayCount").innerText = data.okay;
    document.getElementById("goodCount").innerText = data.good;
    document.getElementById("greatCount").innerText = data.great;
}

updateUI();

// Click logic
emojis.forEach(emoji => {

    emoji.addEventListener("click", () => {

        const value = emoji.dataset.value;

        data[value]++;

        localStorage.setItem("feedbackData", JSON.stringify(data));

        updateUI();

    });

});

