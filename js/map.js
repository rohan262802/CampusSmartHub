const places = document.querySelectorAll(".place");
const output = document.getElementById("output");

places.forEach(place => {

    place.addEventListener("click", () => {

        const name = place.dataset.name;

        output.innerHTML = "You clicked on: " + name;

    });

});
