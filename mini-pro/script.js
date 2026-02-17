function changeColor() {

    let card = document.querySelector(".card");

    if (card.style.backgroundColor === "white") {
        card.style.backgroundColor = "lightblue";
    } else {
        card.style.backgroundColor = "white";
    }
}

function showInfo() {

    alert("Student from Computer Science Department");

}
