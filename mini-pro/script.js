function changeColor() {

    let card = document.querySelector(".card");

    if (card.style.backgroundColor === "white") {
        card.style.backgroundColor = "lightblue";
    } else {
        card.style.backgroundColor = "white";
    }
}

function showInfo() {
    let info = document.querySelector(".info");

    if (info.style.display === "none") {
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }

}
